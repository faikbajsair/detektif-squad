import fs from "fs";
import path from "path";
import { getCaseById } from "@/data/cases";
import { getSupabaseServerClient } from "@/lib/supabase";
import {
  syncGameLogToSheets,
  syncLeaderboardToSheets,
} from "@/lib/sheetsSync";
import {
  ChallengeModifier,
  EvidenceMode,
  PlayMode,
  Player,
  RoomState,
} from "@/types/game";

type Listener = (state: RoomState) => void;

interface RoomStoreGlobal {
  rooms: Map<string, RoomState>;
  listeners: Map<string, Set<Listener>>;
}

const globalForRooms = globalThis as unknown as {
  __detektifRoomStore?: RoomStoreGlobal;
};

const LOCAL_DB_PATH = path.join(process.cwd(), ".detektif-local-rooms.json");

function loadLocalRooms(): Map<string, RoomState> {
  try {
    if (fs.existsSync(LOCAL_DB_PATH)) {
      const raw = JSON.parse(fs.readFileSync(LOCAL_DB_PATH, "utf8")) as Record<
        string,
        RoomState
      >;
      return new Map(Object.entries(raw));
    }
  } catch {
    // Ignore corrupt cache
  }
  return new Map<string, RoomState>();
}

function persistLocalRooms(rooms: Map<string, RoomState>): void {
  try {
    const obj = Object.fromEntries(rooms.entries());
    fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(obj), "utf8");
  } catch {
    // Ignore disk write issues in read-only edge runtimes
  }
}

const store: RoomStoreGlobal = globalForRooms.__detektifRoomStore ?? {
  rooms: loadLocalRooms(),
  listeners: new Map<string, Set<Listener>>(),
};

globalForRooms.__detektifRoomStore = store;

function randomCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 5; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

function generateId(prefix: string): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}

function notifyLocal(code: string, state: RoomState) {
  const subs = store.listeners.get(code);
  if (!subs) return;
  for (const fn of subs) {
    try {
      fn(state);
    } catch {
      // Ignore closed listeners
    }
  }
}

export function subscribeRoom(code: string, listener: Listener): () => void {
  const upper = code.toUpperCase();
  let subs = store.listeners.get(upper);
  if (!subs) {
    subs = new Set();
    store.listeners.set(upper, subs);
  }
  subs.add(listener);
  return () => {
    subs?.delete(listener);
  };
}

async function saveRoom(room: RoomState): Promise<void> {
  room.updatedAt = Date.now();
  const sb = getSupabaseServerClient();
  if (sb) {
    const { error } = await sb.from("game_rooms").upsert({
      code: room.code,
      case_id: room.caseId,
      status: room.status,
      state: room,
      updated_at: room.updatedAt,
      created_at: room.createdAt,
    });
    if (error) {
      throw new Error(`Gagal menyimpan room ke database: ${error.message}`);
    }
  } else {
    store.rooms.set(room.code, room);
    persistLocalRooms(store.rooms);
    notifyLocal(room.code, room);
  }
}

export async function getRoom(code: string): Promise<RoomState | undefined> {
  const upper = code.toUpperCase();
  const sb = getSupabaseServerClient();
  if (sb) {
    const { data, error } = await sb
      .from("game_rooms")
      .select("state")
      .eq("code", upper)
      .maybeSingle();
    if (error || !data) return undefined;
    return data.state as RoomState;
  }
  if (!store.rooms.has(upper)) {
    const reloaded = loadLocalRooms();
    const found = reloaded.get(upper);
    if (found) store.rooms.set(upper, found);
  }
  return store.rooms.get(upper);
}

async function generateUniqueRoomCode(): Promise<string> {
  for (let i = 0; i < 10; i++) {
    const candidate = randomCode();
    const existing = await getRoom(candidate);
    if (!existing) return candidate;
  }
  return `${randomCode()}${Math.floor(Math.random() * 9)}`;
}

export async function createRoom(params: {
  caseId: string;
  hostName: string;
  hostUserId?: string | null;
  playMode: PlayMode;
  evidenceMode: EvidenceMode;
  modifiers: ChallengeModifier[];
}): Promise<{ room: RoomState; playerId: string }> {
  const casePack = getCaseById(params.caseId);
  if (!casePack || !casePack.available) {
    throw new Error("Judul kasus tidak ditemukan atau belum tersedia.");
  }

  const code = await generateUniqueRoomCode();
  const hostId = generateId("p");
  const firstRoleId = casePack.roles[0]?.id ?? "role-forensic";
  const now = Date.now();

  const host: Player = {
    id: hostId,
    name: params.hostName.trim().slice(0, 24) || "Detektif Host",
    isHost: true,
    roleId: firstRoleId,
    disclaimerAccepted: false,
    joinedAt: now,
  };

  const timeLimitSeconds = params.modifiers.includes("time_attack")
    ? casePack.estimatedMinutes * 60
    : null;

  const room: RoomState = {
    code,
    caseId: casePack.id,
    hostId,
    hostUserId: params.hostUserId ?? null,
    playMode: params.playMode,
    evidenceMode: params.evidenceMode,
    modifiers: params.modifiers,
    timeLimitSeconds,
    status: "lobby",
    players: [host],
    currentPhase: 1,
    solvedObjectiveIds: [],
    votes: {},
    pinnedClues: [],
    sharedNotes: "",
    chatMessages: [
      {
        id: generateId("msg"),
        senderId: "system",
        senderName: "Markas Detektif",
        text: `Room ${code} dibuat oleh ${host.name}. Bagikan kode room ke tim Anda!`,
        createdAt: now,
        isSystem: true,
      },
    ],
    revealedHints: {},
    wrongAttempts: 0,
    lastFeedback: null,
    createdAt: now,
    startedAt: null,
    pausedAt: null,
    totalPausedMs: 0,
    finishedAt: null,
    updatedAt: now,
  };

  await saveRoom(room);
  syncGameLogToSheets({
    eventType: "ROOM_CREATED",
    room,
    caseTitle: casePack.title,
    detail: `Room baru dibuat (${room.playMode}/${room.evidenceMode})`,
  }).catch(() => {});
  return { room, playerId: hostId };
}

export async function joinRoom(
  code: string,
  playerName: string
): Promise<{ room: RoomState; playerId: string }> {
  const room = await getRoom(code);
  if (!room) {
    throw new Error("Kode room tidak ditemukan. Periksa kembali kode Anda.");
  }

  const casePack = getCaseById(room.caseId);
  if (!casePack) {
    throw new Error("Data kasus tidak valid.");
  }

  if (room.players.length >= casePack.maxPlayers) {
    throw new Error(
      `Room sudah penuh (maksimal ${casePack.maxPlayers} pemain).`
    );
  }

  const playerId = generateId("p");
  const roleIndex = room.players.length % Math.max(1, casePack.roles.length);
  const roleId = casePack.roles[roleIndex]?.id ?? "role-forensic";
  const now = Date.now();

  const player: Player = {
    id: playerId,
    name:
      playerName.trim().slice(0, 24) || `Detektif ${room.players.length + 1}`,
    isHost: false,
    roleId,
    disclaimerAccepted: room.status === "playing" || room.status === "solved",
    joinedAt: now,
  };

  room.players.push(player);
  room.chatMessages.push({
    id: generateId("msg"),
    senderId: "system",
    senderName: "Markas Detektif",
    text: `${player.name} bergabung ke dalam tim.`,
    createdAt: now,
    isSystem: true,
  });

  await saveRoom(room);
  syncGameLogToSheets({
    eventType: "PLAYER_JOINED",
    room,
    caseTitle: casePack.title,
    detail: `${player.name} bergabung (total ${room.players.length} pemain)`,
  }).catch(() => {});
  return { room, playerId };
}

export type RoomActionPayload =
  | {
      type: "update_settings";
      playerId: string;
      playMode?: PlayMode;
      evidenceMode?: EvidenceMode;
      modifiers?: ChallengeModifier[];
    }
  | { type: "open_disclaimer"; playerId: string }
  | { type: "accept_disclaimer"; playerId: string }
  | { type: "start_investigation"; playerId: string }
  | {
      type: "pin_clue";
      playerId: string;
      evidenceId: string;
      evidenceTitle: string;
      excerpt: string;
    }
  | { type: "unpin_clue"; playerId: string; clueId: string }
  | { type: "update_notes"; playerId: string; notes: string }
  | { type: "send_chat"; playerId: string; text: string }
  | {
      type: "cast_vote";
      playerId: string;
      suspectIds: string[];
      reasonIds: string[];
    }
  | {
      type: "submit_objective";
      playerId: string;
      suspectIds: string[];
      reasonIds: string[];
    }
  | { type: "reveal_hint"; playerId: string; objectiveId: string }
  | { type: "toggle_pause"; playerId: string }
  | { type: "cancel_room"; playerId: string }
  | { type: "dev_skip_phase"; playerId: string };

export async function applyRoomAction(
  code: string,
  payload: RoomActionPayload
): Promise<RoomState> {
  const room = await getRoom(code);
  if (!room) {
    throw new Error("Room tidak ditemukan.");
  }

  const casePack = getCaseById(room.caseId);
  if (!casePack) {
    throw new Error("Data kasus tidak ditemukan.");
  }

  const actor = room.players.find((p) => p.id === payload.playerId);
  if (!actor) {
    throw new Error("Pemain tidak terdaftar di room ini.");
  }

  const now = Date.now();

  switch (payload.type) {
    case "update_settings": {
      if (!actor.isHost || room.status !== "lobby") break;
      if (payload.playMode) room.playMode = payload.playMode;
      if (payload.evidenceMode) room.evidenceMode = payload.evidenceMode;
      if (payload.modifiers) {
        room.modifiers = payload.modifiers;
        room.timeLimitSeconds = payload.modifiers.includes("time_attack")
          ? casePack.estimatedMinutes * 60
          : null;
      }
      break;
    }

    case "open_disclaimer": {
      if (!actor.isHost) break;
      if (casePack.attribution) {
        room.status = "disclaimer";
      } else {
        room.status = "playing";
        room.startedAt = now;
      }
      break;
    }

    case "accept_disclaimer": {
      actor.disclaimerAccepted = true;
      const allAccepted = room.players.every((p) => p.disclaimerAccepted);
      if (allAccepted && room.status === "disclaimer") {
        room.status = "playing";
        room.startedAt = now;
        room.chatMessages.push({
          id: generateId("msg"),
          senderId: "system",
          senderName: "Detektif Mitchell",
          text: "Investigasi Fase 1 dimulai! Periksa seluruh berkas dan temukan siapa yang berbohong.",
          createdAt: now,
          isSystem: true,
        });
      }
      break;
    }

    case "start_investigation": {
      if (!actor.isHost) break;
      room.players.forEach((p) => {
        p.disclaimerAccepted = true;
      });
      room.status = "playing";
      room.startedAt = room.startedAt ?? now;
      room.chatMessages.push({
        id: generateId("msg"),
        senderId: "system",
        senderName: "Detektif Mitchell",
        text: "Investigasi Fase 1 dimulai! Periksa seluruh berkas dan temukan siapa yang berbohong.",
        createdAt: now,
        isSystem: true,
      });
      break;
    }

    case "pin_clue": {
      const cleaned = payload.excerpt.trim().slice(0, 260);
      if (!cleaned) break;
      const exists = room.pinnedClues.some(
        (c) => c.evidenceId === payload.evidenceId && c.excerpt === cleaned
      );
      if (!exists) {
        room.pinnedClues.unshift({
          id: generateId("pin"),
          evidenceId: payload.evidenceId,
          evidenceTitle: payload.evidenceTitle,
          excerpt: cleaned,
          pinnedBy: actor.name,
          createdAt: now,
        });
        room.chatMessages.push({
          id: generateId("msg"),
          senderId: "system",
          senderName: "Papan Bukti",
          text: `${actor.name} menyematkan petunjuk baru dari "${payload.evidenceTitle}".`,
          createdAt: now,
          isSystem: true,
        });
      }
      break;
    }

    case "unpin_clue": {
      room.pinnedClues = room.pinnedClues.filter((c) => c.id !== payload.clueId);
      break;
    }

    case "update_notes": {
      room.sharedNotes = payload.notes.slice(0, 4000);
      break;
    }

    case "send_chat": {
      const text = payload.text.trim().slice(0, 500);
      if (!text) break;
      room.chatMessages.push({
        id: generateId("msg"),
        senderId: actor.id,
        senderName: actor.name,
        text,
        createdAt: now,
      });
      if (room.chatMessages.length > 120) {
        room.chatMessages = room.chatMessages.slice(-120);
      }
      break;
    }

    case "cast_vote": {
      room.votes[actor.id] = {
        playerId: actor.id,
        playerName: actor.name,
        suspectIds: payload.suspectIds,
        reasonIds: payload.reasonIds,
        updatedAt: now,
      };
      break;
    }

    case "submit_objective": {
      const objective = casePack.objectives.find(
        (o) => o.phase === room.currentPhase
      );
      if (!objective) break;

      let isCorrect = false;

      if (objective.type === "multi_suspect" && objective.correctSuspectIds) {
        const expected = [...objective.correctSuspectIds].sort();
        const submitted = [...new Set(payload.suspectIds)].sort();
        const suspectsMatch =
          expected.length === submitted.length &&
          expected.every((id, idx) => id === submitted[idx]);

        if (objective.validReasonIds && objective.validReasonIds.length > 0) {
          const required = objective.requiredReasonCount ?? 2;
          const uniqueReasons = [...new Set(payload.reasonIds)];
          const validCount = uniqueReasons.filter((r) =>
            objective.validReasonIds?.includes(r)
          ).length;
          const allValid = uniqueReasons.every((r) =>
            objective.validReasonIds?.includes(r)
          );
          isCorrect =
            suspectsMatch &&
            uniqueReasons.length === required &&
            validCount === required &&
            allValid;
        } else {
          isCorrect = suspectsMatch;
        }
      } else if (
        objective.type === "killer_and_reasons" &&
        objective.correctKillerId &&
        objective.validReasonIds
      ) {
        const killerMatch =
          payload.suspectIds.length === 1 &&
          payload.suspectIds[0] === objective.correctKillerId;
        const required = objective.requiredReasonCount ?? 2;
        const uniqueReasons = [...new Set(payload.reasonIds)];
        const validCount = uniqueReasons.filter((r) =>
          objective.validReasonIds?.includes(r)
        ).length;
        const allValid = uniqueReasons.every((r) =>
          objective.validReasonIds?.includes(r)
        );
        isCorrect =
          killerMatch &&
          uniqueReasons.length === required &&
          validCount === required &&
          allValid;
      }

      if (isCorrect) {
        if (!room.solvedObjectiveIds.includes(objective.id)) {
          room.solvedObjectiveIds.push(objective.id);
        }
        room.votes = {};
        const nextPhase = room.currentPhase + 1;
        const hasNextObjective = casePack.objectives.some(
          (o) => o.phase === nextPhase
        );

        room.lastFeedback = {
          type: "success",
          message: `${objective.successHeadline}: ${objective.successMessage}`,
          timestamp: now,
        };

        if (hasNextObjective) {
          room.currentPhase = nextPhase;
          room.chatMessages.push({
            id: generateId("msg"),
            senderId: "system",
            senderName: "BREAKING UPDATE",
            text: `${objective.successHeadline} — Berkas Fase ${nextPhase} sekarang telah terbuka!`,
            createdAt: now,
            isSystem: true,
          });
          syncGameLogToSheets({
            eventType: `PHASE_${nextPhase}_UNLOCKED`,
            room,
            caseTitle: casePack.title,
            detail: `Tim berhasil menembus ${objective.title}`,
          }).catch(() => {});
        } else {
          room.status = "solved";
          room.finishedAt = now;
          room.chatMessages.push({
            id: generateId("msg"),
            senderId: "system",
            senderName: "KASUS SELESAI",
            text: `Selamat! Tim berhasil memecahkan ${casePack.title}!`,
            createdAt: now,
            isSystem: true,
          });
          syncGameLogToSheets({
            eventType: "CASE_SOLVED",
            room,
            caseTitle: casePack.title,
            detail: `Kasus terpecahkan (Salah: ${room.wrongAttempts})`,
          }).catch(() => {});
          syncLeaderboardToSheets(
            room,
            casePack.title,
            casePack.estimatedMinutes
          ).catch(() => {});
        }
      } else {
        room.wrongAttempts += 1;
        room.lastFeedback = {
          type: "error",
          message:
            objective.type === "multi_suspect"
              ? "Jawaban belum tepat! Pastikan Anda memilih SEMUA tersangka yang berbohong (cek ulang denah, segel ruangan, dan log keycard)."
              : "Tuduhan atau bukti pendukung belum tepat! Waspadai jebakan (red herring) dan periksa kembali siapa yang mengetahui detail rahasia polisi.",
          timestamp: now,
        };
      }
      break;
    }

    case "reveal_hint": {
      if (room.modifiers.includes("no_hint")) {
        room.lastFeedback = {
          type: "info",
          message:
            "Mode Hardcore Tanpa Hint aktif—tidak dapat membuka petunjuk!",
          timestamp: now,
        };
        break;
      }
      const objective = casePack.objectives.find(
        (o) => o.id === payload.objectiveId
      );
      if (!objective) break;
      const currentLevel = room.revealedHints[objective.id] ?? 0;
      if (currentLevel < objective.hints.length) {
        room.revealedHints[objective.id] = currentLevel + 1;
        room.chatMessages.push({
          id: generateId("msg"),
          senderId: "system",
          senderName: "Markas Detektif",
          text: `${actor.name} membuka Petunjuk Level ${currentLevel + 1} untuk ${objective.title}.`,
          createdAt: now,
          isSystem: true,
        });
      }
      break;
    }

    case "toggle_pause": {
      if (!actor.isHost) break;
      if (room.status === "playing") {
        room.status = "paused";
        room.pausedAt = now;
        room.chatMessages.push({
          id: generateId("msg"),
          senderId: "system",
          senderName: "Markas Detektif",
          text: `Investigasi dijeda sementara oleh ${actor.name}. Timer dihentikan.`,
          createdAt: now,
          isSystem: true,
        });
      } else if (room.status === "paused") {
        if (room.pausedAt) {
          room.totalPausedMs = (room.totalPausedMs ?? 0) + (now - room.pausedAt);
        }
        room.pausedAt = null;
        room.status = "playing";
        room.chatMessages.push({
          id: generateId("msg"),
          senderId: "system",
          senderName: "Markas Detektif",
          text: `Investigasi dilanjutkan kembali oleh ${actor.name}.`,
          createdAt: now,
          isSystem: true,
        });
      }
      break;
    }

    case "cancel_room": {
      if (!actor.isHost) break;
      room.status = "cancelled";
      room.finishedAt = now;
      syncGameLogToSheets({
        eventType: "ROOM_CANCELLED",
        room,
        caseTitle: casePack.title,
        detail: `Sesi diakhiri/dibatalkan oleh ${actor.name}`,
      }).catch(() => {});
      break;
    }

    case "dev_skip_phase": {
      // HANYA aktif saat development lokal (otomatis nonaktif di production!)
      if (process.env.NODE_ENV === "production") break;
      const nextPhase = room.currentPhase + 1;
      const hasNext = casePack.objectives.some((o) => o.phase === nextPhase);
      if (hasNext) {
        room.currentPhase = nextPhase;
        room.votes = {};
        room.lastFeedback = {
          type: "info",
          message: `[DEV MODE] Lompat cepat ke Fase ${nextPhase}.`,
          timestamp: now,
        };
      } else {
        room.status = "solved";
        room.finishedAt = now;
      }
      break;
    }
  }

  await saveRoom(room);
  return room;
}
