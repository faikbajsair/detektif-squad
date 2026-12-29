import crypto from "crypto";
import { getSupabaseServerClient } from "@/lib/supabase";
import { getCaseById } from "@/data/cases";
import { RoomState } from "@/types/game";

export interface LeaderboardEntry {
  completedAt: string;
  roomCode: string;
  caseId: string;
  caseTitle: string;
  teamMembers: string;
  playerCount: number;
  mode: string;
  score: number;
  rank: string;
  durationSec: number;
  stats: string;
}

function getGasConfig(): { url: string; secret: string } | null {
  const url = process.env.GOOGLE_APPS_SCRIPT_URL;
  const secret = process.env.GAS_WEBHOOK_SECRET;
  if (!url || !secret) return null;
  return { url, secret };
}

function signGasPayload(
  payload: Record<string, unknown>,
  secret: string
): { timestamp: number; signature: string } {
  const timestamp = Date.now();
  const rawPayload = JSON.stringify(payload);
  const signature = crypto
    .createHmac("sha256", secret)
    .update(`${timestamp}.${rawPayload}`)
    .digest("hex");
  return { timestamp, signature };
}

async function postToGas<T = { ok: boolean }>(
  action: string,
  payload: Record<string, unknown>
): Promise<T | null> {
  const cfg = getGasConfig();
  if (!cfg) return null;

  try {
    const { timestamp, signature } = signGasPayload(payload, cfg.secret);
    const res = await fetch(cfg.url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action, timestamp, signature, payload }),
      redirect: "follow",
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export function calculateTeamScore(room: RoomState, estimatedMinutes: number) {
  const pausedMs = room.totalPausedMs ?? 0;
  const durationSec =
    room.startedAt && room.finishedAt
      ? Math.max(1, Math.round((room.finishedAt - room.startedAt - pausedMs) / 1000))
      : 0;
  const totalHints = Object.values(room.revealedHints).reduce(
    (a, b) => a + b,
    0
  );

  let score = 1000;
  score -= room.wrongAttempts * 100;
  score -= totalHints * 75;
  if (durationSec > estimatedMinutes * 60) score -= 100;
  if (room.evidenceMode === "asymmetric") score += 100;
  if (room.modifiers.includes("no_hint")) score += 100;
  score = Math.max(100, Math.min(1200, score));

  const rank =
    score >= 950 ? "S" : score >= 800 ? "A" : score >= 600 ? "B" : "C";

  return { score, rank, durationSec, totalHints };
}

export async function syncUserRegistrationToSheets(user: {
  id: string;
  displayName: string;
  email: string;
  phone: string;
  passwordHash: string;
  createdAt: number;
}): Promise<void> {
  await postToGas("register_user", user);
}

export async function syncUserLoginToSheets(email: string): Promise<void> {
  await postToGas("login_log", { email });
}

export async function syncGameLogToSheets(params: {
  eventType: string;
  room: RoomState;
  caseTitle: string;
  detail: string;
}): Promise<void> {
  const host = params.room.players.find((p) => p.isHost);
  await postToGas("log_game", {
    timestamp: Date.now(),
    eventType: params.eventType,
    roomCode: params.room.code,
    caseId: params.room.caseId,
    caseTitle: params.caseTitle,
    hostName: host?.name ?? "Host",
    hostUserId: params.room.hostUserId ?? "GUEST",
    players: params.room.players.map((p) => p.name).join(", "),
    mode: `${params.room.playMode}/${params.room.evidenceMode}`,
    detail: params.detail,
  });
}

export async function syncLeaderboardToSheets(
  room: RoomState,
  caseTitle: string,
  estimatedMinutes: number
): Promise<void> {
  const { score, rank, durationSec, totalHints } = calculateTeamScore(
    room,
    estimatedMinutes
  );

  await postToGas("record_leaderboard", {
    completedAt: room.finishedAt ?? Date.now(),
    roomCode: room.code,
    caseId: room.caseId,
    caseTitle,
    teamMembers: room.players.map((p) => p.name).join(", "),
    playerCount: room.players.length,
    mode:
      room.evidenceMode === "asymmetric" ? "Asymmetric" : "Shared Board",
    score,
    rank,
    durationSec,
    hintsUsed: totalHints,
    wrongAttempts: room.wrongAttempts,
  });
}

export async function fetchLeaderboard(): Promise<{
  source: "google_sheets" | "supabase" | "demo";
  entries: LeaderboardEntry[];
}> {
  // 1. Prioritas utama: Google Sheets Master via Apps Script
  const gasRes = await postToGas<{ ok: boolean; entries?: LeaderboardEntry[] }>(
    "get_leaderboard",
    {}
  );
  if (gasRes?.ok && Array.isArray(gasRes.entries)) {
    return { source: "google_sheets", entries: gasRes.entries };
  }

  // 2. Fallback: baca room berstatus 'solved' dari Supabase
  const sb = getSupabaseServerClient();
  if (sb) {
    const { data } = await sb
      .from("game_rooms")
      .select("state")
      .eq("status", "solved")
      .order("updated_at", { ascending: false })
      .limit(30);

    if (data && data.length > 0) {
      const entries: LeaderboardEntry[] = data.map((row) => {
        const room = row.state as RoomState;
        const c = getCaseById(room.caseId);
        const calc = calculateTeamScore(room, c?.estimatedMinutes ?? 25);
        return {
          completedAt: new Date(
            room.finishedAt ?? room.updatedAt
          ).toISOString(),
          roomCode: room.code,
          caseId: room.caseId,
          caseTitle: c?.title ?? room.caseId,
          teamMembers: room.players.map((p) => p.name).join(", "),
          playerCount: room.players.length,
          mode:
            room.evidenceMode === "asymmetric" ? "Asymmetric" : "Shared Board",
          score: calc.score,
          rank: calc.rank,
          durationSec: calc.durationSec,
          stats: `Hint: ${calc.totalHints} | Salah: ${room.wrongAttempts}`,
        };
      });
      entries.sort((a, b) =>
        b.score !== a.score ? b.score - a.score : a.durationSec - b.durationSec
      );
      return { source: "supabase", entries };
    }
  }

  return { source: "demo", entries: [] };
}
