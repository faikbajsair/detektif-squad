"use client";

import { useEffect, useState, useCallback, use } from "react";
import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";
import { CasePack, EvidenceItem, RoomState } from "@/types/game";
import { getSupabaseBrowserClient } from "@/lib/supabase";
import {
  playErrorSfx,
  playPhaseUnlockSfx,
  playVictorySfx,
  setSfxMuted,
} from "@/lib/sfx";
import { DisclaimerScreen } from "@/components/DisclaimerScreen";
import { EvidenceViewer } from "@/components/EvidenceViewer";
import { CipherDecoder } from "@/components/CipherDecoder";
import { DebriefView } from "@/components/DebriefView";
import {
  FileText,
  FolderOpen,
  Scale,
  NotebookPen,
  MessageSquare,
  Users,
  Copy,
  Check,
  Play,
  Lightbulb,
  Pin,
  Trash2,
  Send,
  Clock,
  ChevronLeft,
  Lock,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  Wifi,
  Coffee,
  Layers,
  Eye,
  Pause,
  FastForward,
  Power,
  Home,
  Volume2,
  VolumeX,
} from "lucide-react";

type TabId = "case" | "evidence" | "accuse" | "notes" | "chat";

export default function RoomPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = use(params);
  const roomCode = code.toUpperCase();

  const [room, setRoom] = useState<RoomState | null>(null);
  const [casePack, setCasePack] = useState<CasePack | null>(null);
  const [playerId, setPlayerId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  // Quick join state (when opening invite link/QR)
  const [guestName, setGuestName] = useState("");
  const [joining, setJoining] = useState(false);
  const [joinErr, setJoinErr] = useState<string | null>(null);

  // Gameplay UI state
  const [activeTab, setActiveTab] = useState<TabId>("case");
  const [selectedEvidence, setSelectedEvidence] = useState<EvidenceItem | null>(
    null
  );
  const [copiedCode, setCopiedCode] = useState(false);
  const [actionBusy, setActionBusy] = useState(false);
  const [confirmCancel, setConfirmCancel] = useState(false);
  const [muted, setMuted] = useState(false);
  const [phaseBanner, setPhaseBanner] = useState<string | null>(null);

  // Voting local selection
  const [pickedSuspects, setPickedSuspects] = useState<string[]>([]);
  const [pickedReasons, setPickedReasons] = useState<string[]>([]);

  // Notes & chat inputs
  const [localNotes, setLocalNotes] = useState("");
  const [notesDirty, setNotesDirty] = useState(false);
  const [chatInput, setChatInput] = useState("");

  // Live timer
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    const saved = sessionStorage.getItem(`detektif_pid_${roomCode}`);
    if (saved) setPlayerId(saved);
  }, [roomCode]);

  useEffect(() => {
    const timer = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Connect to Supabase Realtime WebSocket (Production Free Tier) OR SSE fallback (Local Dev)
  useEffect(() => {
    let es: EventSource | null = null;
    let cancelled = false;
    let lastKnownPhase = 1;
    let lastKnownStatus: RoomState["status"] = "lobby";

    const sb = getSupabaseBrowserClient();

    const refreshFromServer = async () => {
      const res = await fetch(`/api/rooms/${roomCode}`);
      if (!res.ok) return null;
      const data = await res.json();
      if (!cancelled && data.room) {
        lastKnownPhase = data.room.currentPhase;
        lastKnownStatus = data.room.status;
        setRoom(data.room);
        if (data.casePack) setCasePack(data.casePack);
      }
      return data;
    };

    const init = async () => {
      try {
        const data = await refreshFromServer();
        if (!data) {
          if (!cancelled) {
            setNotFound(true);
            setLoading(false);
          }
          return;
        }
        if (!cancelled) {
          setLocalNotes(data.room.sharedNotes ?? "");
          setLoading(false);
        }

        if (sb) {
          // Langganan langsung ke Supabase Realtime WebSocket (0 beban Vercel Functions!)
          const channel = sb
            .channel(`room:${roomCode}`)
            .on(
              "postgres_changes",
              {
                event: "UPDATE",
                schema: "public",
                table: "game_rooms",
                filter: `code=eq.${roomCode}`,
              },
              (payload) => {
                const updated = (payload.new as { state?: RoomState })?.state;
                if (!updated || cancelled) return;
                const phaseOrSolveChanged =
                  updated.currentPhase !== lastKnownPhase ||
                  (updated.status === "solved" && lastKnownStatus !== "solved");
                lastKnownPhase = updated.currentPhase;
                lastKnownStatus = updated.status;
                setRoom(updated);
                // Jika fase baru / kasus selesai terbuka, ambil berkas ter-sanitasi terbaru dari server
                if (phaseOrSolveChanged) {
                  refreshFromServer().catch(() => {});
                }
              }
            )
            .subscribe();

          return () => {
            sb.removeChannel(channel);
          };
        } else {
          // Fallback lokal menggunakan SSE saat Supabase belum diisi
          es = new EventSource(`/api/rooms/${roomCode}/stream`);
          es.onmessage = (event) => {
            try {
              const parsed = JSON.parse(event.data) as {
                room?: RoomState;
                casePack?: CasePack;
              };
              if (parsed.room) setRoom(parsed.room);
              if (parsed.casePack) setCasePack(parsed.casePack);
            } catch {
              // Ignore malformed events
            }
          };
        }
      } catch {
        if (!cancelled) {
          setNotFound(true);
          setLoading(false);
        }
      }
    };

    let cleanupChannel: (() => void) | undefined;
    init().then((fn) => {
      if (typeof fn === "function") cleanupChannel = fn;
    });

    return () => {
      cancelled = true;
      cleanupChannel?.();
      es?.close();
    };
  }, [roomCode]);

  // Sync incoming shared notes if user isn't actively editing
  useEffect(() => {
    if (room && !notesDirty) {
      setLocalNotes(room.sharedNotes);
    }
  }, [room, notesDirty]);

  // Play SFX & dramatic phase-unlock banner on phase / feedback transitions
  useEffect(() => {
    if (!room?.lastFeedback) return;
    if (room.status === "solved") {
      playVictorySfx();
    } else if (room.lastFeedback.type === "success") {
      playPhaseUnlockSfx();
      setPhaseBanner(room.lastFeedback.message);
      const t = setTimeout(() => setPhaseBanner(null), 3200);
      return () => clearTimeout(t);
    } else if (room.lastFeedback.type === "error") {
      playErrorSfx();
    }
  }, [room?.lastFeedback?.timestamp, room?.lastFeedback?.type, room?.status, room?.lastFeedback?.message]);

  // Reset local vote selection when phase changes
  useEffect(() => {
    setPickedSuspects([]);
    setPickedReasons([]);
    setSelectedEvidence(null);
  }, [room?.currentPhase]);

  const sendAction = useCallback(
    async (payload: Record<string, unknown>) => {
      if (!playerId) return;
      setActionBusy(true);
      try {
        const res = await fetch(`/api/rooms/${roomCode}/action`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...payload, playerId }),
        });
        if (res.ok) {
          const data = await res.json();
          setRoom(data.room);
          if (data.casePack) setCasePack(data.casePack);
        }
      } finally {
        setActionBusy(false);
      }
    },
    [playerId, roomCode]
  );

  const handleQuickJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    setJoining(true);
    setJoinErr(null);
    try {
      const res = await fetch(`/api/rooms/${roomCode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          playerName: guestName.trim() || "Detektif Tamu",
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal bergabung.");
      sessionStorage.setItem(`detektif_pid_${roomCode}`, data.playerId);
      setPlayerId(data.playerId);
      setRoom(data.room);
      if (data.casePack) setCasePack(data.casePack);
    } catch (err) {
      setJoinErr(err instanceof Error ? err.message : "Gagal bergabung.");
    } finally {
      setJoining(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-dvh items-center justify-center text-sm text-zinc-400">
        Menghubungkan ke markas detektif...
      </div>
    );
  }

  if (notFound || !room) {
    return (
      <div className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center px-4 text-center">
        <AlertCircle className="h-10 w-10 text-rose-400" />
        <h1 className="mt-3 text-lg font-extrabold text-white">
          Room {roomCode} Tidak Ditemukan
        </h1>
        <p className="mt-1 text-xs text-zinc-400">
          Kode room mungkin sudah kedaluwarsa atau salah ketik.
        </p>
        <Link
          href="/"
          className="mt-5 rounded-xl bg-amber-500 px-5 py-2.5 text-xs font-extrabold text-zinc-950"
        >
          Kembali ke Beranda
        </Link>
      </div>
    );
  }

  if (!casePack) return null;

  const currentPlayer = room.players.find((p) => p.id === playerId) ?? null;

  // If friend opened invite URL directly, prompt quick name entry
  if (!currentPlayer) {
    return (
      <div className="mx-auto flex min-h-dvh max-w-md flex-col justify-center px-4">
        <div className="rounded-2xl border border-amber-500/30 bg-[#131620] p-5 shadow-2xl">
          <p className="text-[11px] font-bold uppercase tracking-widest text-amber-400">
            Undangan Room • {room.code}
          </p>
          <h1 className="mt-1 text-lg font-extrabold text-white">
            {casePack.title}
          </h1>
          <p className="mt-1 text-xs text-zinc-400">
            {room.players.length} pemain sudah di dalam room. Masukkan nama Anda
            untuk bergabung ke tim investigasi.
          </p>
          <form onSubmit={handleQuickJoin} className="mt-4 space-y-3">
            <input
              type="text"
              required
              maxLength={24}
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="Nama Panggilan Detektif Anda"
              className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-3 text-sm text-white outline-none focus:border-amber-400"
            />
            {joinErr && (
              <p className="text-xs text-rose-400">{joinErr}</p>
            )}
            <button
              type="submit"
              disabled={joining}
              className="w-full rounded-xl bg-amber-500 py-3 text-sm font-extrabold text-zinc-950 active:scale-[0.98] disabled:opacity-50"
            >
              {joining ? "Bergabung..." : "Gabung ke Tim Sekarang"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ================= 1. LOBBY STATE =================
  if (room.status === "lobby") {
    const shareUrl =
      typeof window !== "undefined" ? window.location.href : `Room ${room.code}`;

    const copyInvite = async () => {
      try {
        await navigator.clipboard.writeText(
          `Gabung tim detektif saya di ${casePack.title}!\nKode Room: ${room.code}\nLink: ${shareUrl}`
        );
        setCopiedCode(true);
        setTimeout(() => setCopiedCode(false), 2000);
      } catch {
        // Ignore clipboard errors
      }
    };

    return (
      <div className="noir-grid mx-auto min-h-dvh max-w-md px-4 py-6 pb-12">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-400 hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" /> Katalog
          </Link>
          <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-300">
            Lobby Persiapan
          </span>
        </div>

        {/* Room Code & QR Card */}
        <div className="mt-4 rounded-2xl border border-amber-500/30 bg-[#131620] p-5 text-center shadow-xl">
          <p className="text-[11px] font-bold uppercase tracking-widest text-zinc-400">
            Kode Room Tim
          </p>
          <div className="mt-1 font-mono text-4xl font-black tracking-[0.25em] text-amber-400">
            {room.code}
          </div>

          <div className="mx-auto my-4 inline-block rounded-2xl bg-white p-3 shadow-lg">
            <QRCodeSVG value={shareUrl} size={140} />
          </div>

          <button
            type="button"
            onClick={copyInvite}
            className="mx-auto flex items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2 text-xs font-bold text-zinc-200 active:scale-95"
          >
            {copiedCode ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" /> Link & Kode
                Disalin!
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-amber-400" /> Salin Link & Kode
                Undangan
              </>
            )}
          </button>
        </div>

        {/* Active Room Settings (Host can toggle) */}
        <div className="mt-4 rounded-2xl border border-zinc-800 bg-[#131620] p-4 space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-zinc-400">
            Pengaturan Permainan
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              type="button"
              disabled={!currentPlayer.isHost}
              onClick={() =>
                sendAction({
                  type: "update_settings",
                  playMode: room.playMode === "in_person" ? "online" : "in_person",
                })
              }
              className="flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-950/80 p-2.5 text-left disabled:opacity-90"
            >
              {room.playMode === "online" ? (
                <Wifi className="h-4 w-4 shrink-0 text-sky-400" />
              ) : (
                <Coffee className="h-4 w-4 shrink-0 text-amber-400" />
              )}
              <div>
                <div className="font-bold text-white">
                  {room.playMode === "online" ? "Online Chat" : "Tatap Muka"}
                </div>
                <div className="text-[10px] text-zinc-400">
                  {currentPlayer.isHost ? "Ketuk untuk ubah" : "Pola Main"}
                </div>
              </div>
            </button>

            <button
              type="button"
              disabled={!currentPlayer.isHost}
              onClick={() =>
                sendAction({
                  type: "update_settings",
                  evidenceMode:
                    room.evidenceMode === "asymmetric" ? "shared" : "asymmetric",
                })
              }
              className="flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-950/80 p-2.5 text-left disabled:opacity-90"
            >
              {room.evidenceMode === "asymmetric" ? (
                <Layers className="h-4 w-4 shrink-0 text-amber-400" />
              ) : (
                <Eye className="h-4 w-4 shrink-0 text-emerald-400" />
              )}
              <div>
                <div className="font-bold text-white">
                  {room.evidenceMode === "asymmetric"
                    ? "Asymmetric"
                    : "Shared Board"}
                </div>
                <div className="text-[10px] text-zinc-400">
                  {currentPlayer.isHost ? "Ketuk untuk ubah" : "Mode Bukti"}
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Joined Players & Assigned Roles */}
        <div className="mt-4 rounded-2xl border border-zinc-800 bg-[#131620] p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-300">
              <Users className="h-3.5 w-3.5 text-amber-400" /> Anggota Tim (
              {room.players.length}/{casePack.maxPlayers})
            </span>
            {room.evidenceMode === "asymmetric" && (
              <span className="text-[10px] text-amber-300">
                Peran dibagi otomatis
              </span>
            )}
          </div>

          <div className="space-y-2">
            {room.players.map((p) => {
              const role = casePack.roles.find((r) => r.id === p.roleId);
              return (
                <div
                  key={p.id}
                  className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950/70 px-3 py-2.5"
                >
                  <div>
                    <div className="flex items-center gap-1.5 text-sm font-bold text-white">
                      {p.name}
                      {p.isHost && (
                        <span className="rounded bg-amber-500/20 px-1.5 py-0.5 text-[9px] font-bold uppercase text-amber-300">
                          Host
                        </span>
                      )}
                      {p.id === currentPlayer.id && (
                        <span className="text-[10px] text-zinc-400">(Anda)</span>
                      )}
                    </div>
                    {room.evidenceMode === "asymmetric" && role && (
                      <div className="mt-0.5 text-[11px] text-zinc-400">
                        Peran: <span className="text-amber-300">{role.name}</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {room.evidenceMode === "asymmetric" && room.players.length === 1 && (
            <p className="mt-3 rounded-lg border border-sky-500/20 bg-sky-500/10 p-2.5 text-[11px] text-sky-200">
              Tip: Bermain solo? Tenang—jika hanya 1 pemain di room, semua bukti
              otomatis tetap terbuka untuk Anda. Ajak 2–3 teman untuk merasakan
              serunya pembagian peran Asymmetric!
            </p>
          )}
        </div>

        {/* Start Button */}
        <div className="mt-5">
          {currentPlayer.isHost ? (
            <button
              type="button"
              disabled={actionBusy}
              onClick={() => sendAction({ type: "open_disclaimer" })}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-3.5 text-sm font-extrabold text-zinc-950 shadow-lg shadow-amber-500/25 active:scale-[0.98] disabled:opacity-50"
            >
              <Play className="h-4 w-4" />
              Mulai Kasus ({casePack.title})
            </button>
          ) : (
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/80 py-3.5 text-center text-xs font-semibold text-zinc-400">
              Menunggu Host memulai investigasi...
            </div>
          )}
        </div>
      </div>
    );
  }

  // ================= 2. DISCLAIMER STATE =================
  if (room.status === "disclaimer") {
    return (
      <DisclaimerScreen
        casePack={casePack}
        players={room.players}
        currentPlayer={currentPlayer}
        loading={actionBusy}
        onAccept={() => sendAction({ type: "accept_disclaimer" })}
        onForceStart={() => sendAction({ type: "start_investigation" })}
      />
    );
  }

  // ================= 3. SOLVED & CANCELLED STATES =================
  if (room.status === "solved") {
    return <DebriefView casePack={casePack} room={room} />;
  }

  if (room.status === "cancelled") {
    return (
      <div className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center px-4 text-center">
        <div className="w-full rounded-2xl border border-zinc-800 bg-[#131620] p-6 shadow-2xl">
          <Power className="mx-auto h-10 w-10 text-zinc-400" />
          <h1 className="mt-3 text-lg font-extrabold text-white">
            Sesi Investigasi Diakhiri
          </h1>
          <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
            Host menutup room <strong>#{room.code}</strong> ({casePack.title}).
            Skor sesi ini tidak dicatat ke papan peringkat.
          </p>
          <Link
            href="/"
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-3 text-sm font-extrabold text-zinc-950"
          >
            <Home className="h-4 w-4" />
            Kembali ke Katalog Kasus
          </Link>
        </div>
      </div>
    );
  }

  // ================= 4. PLAYING / PAUSED STATE =================
  const currentObjective =
    casePack.objectives.find((o) => o.phase === room.currentPhase) ??
    casePack.objectives[0];
  const unlockedEvidence = casePack.evidence.filter(
    (e) => e.phase <= room.currentPhase
  );
  const isAsymmetricActive =
    room.evidenceMode === "asymmetric" && room.players.length > 1;
  const myRole = casePack.roles.find((r) => r.id === currentPlayer.roleId);
  const isPaused = room.status === "paused";
  const isDev = process.env.NODE_ENV !== "production";

  const activeReferenceMs = isPaused && room.pausedAt ? room.pausedAt : nowMs;
  const elapsedSec = room.startedAt
    ? Math.max(
        0,
        Math.floor(
          (activeReferenceMs - room.startedAt - (room.totalPausedMs ?? 0)) /
            1000
        )
      )
    : 0;
  const displaySec = room.timeLimitSeconds
    ? Math.max(0, room.timeLimitSeconds - elapsedSec)
    : elapsedSec;
  const timerStr = `${String(Math.floor(displaySec / 60)).padStart(2, "0")}:${String(
    displaySec % 60
  ).padStart(2, "0")}`;

  const revealedHintLevel = room.revealedHints[currentObjective.id] ?? 0;

  const toggleSuspectVote = (suspectId: string) => {
    let next: string[];
    if (currentObjective.type === "killer_and_reasons") {
      next = [suspectId];
    } else {
      next = pickedSuspects.includes(suspectId)
        ? pickedSuspects.filter((id) => id !== suspectId)
        : [...pickedSuspects, suspectId];
    }
    setPickedSuspects(next);
    sendAction({
      type: "cast_vote",
      suspectIds: next,
      reasonIds: pickedReasons,
    });
  };

  const toggleReasonVote = (reasonId: string) => {
    const maxReasons = currentObjective.requiredReasonCount ?? 2;
    let next: string[];
    if (pickedReasons.includes(reasonId)) {
      next = pickedReasons.filter((id) => id !== reasonId);
    } else if (pickedReasons.length < maxReasons) {
      next = [...pickedReasons, reasonId];
    } else {
      next = [...pickedReasons.slice(1), reasonId];
    }
    setPickedReasons(next);
    sendAction({
      type: "cast_vote",
      suspectIds: pickedSuspects,
      reasonIds: next,
    });
  };

  const allVotes = Object.values(room.votes);

  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col bg-[#0a0b10] pb-20">
      {/* Sticky Top HUD */}
      <header className="sticky top-0 z-30 border-b border-zinc-800/90 bg-[#0d1018]/95 px-4 py-2.5 backdrop-blur-md">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <Link
                href="/"
                title="Kembali ke Katalog"
                className="inline-flex items-center gap-0.5 rounded bg-zinc-800 px-1.5 py-0.5 text-[10px] font-bold text-zinc-300 hover:text-white"
              >
                <ChevronLeft className="h-3 w-3" /> Katalog
              </Link>
              <span className="rounded bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-black uppercase text-amber-300">
                FASE {room.currentPhase}/{casePack.objectives.length}
              </span>
              <span className="font-mono text-[10px] text-zinc-500">
                #{room.code}
              </span>
            </div>
            <div className="mt-0.5 text-xs font-bold text-white truncate max-w-[190px]">
              {casePack.title}
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <div
              className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 font-mono text-xs font-bold ${
                isPaused
                  ? "border-amber-500/50 bg-amber-500/20 text-amber-300"
                  : room.timeLimitSeconds && displaySec < 180
                    ? "border-red-500/50 bg-red-500/20 text-red-300 animate-pulse"
                    : "border-zinc-700 bg-zinc-900 text-zinc-200"
              }`}
            >
              <Clock className="h-3.5 w-3.5 text-amber-400" />
              {timerStr}
            </div>

            <button
              type="button"
              onClick={() => {
                const next = !muted;
                setMuted(next);
                setSfxMuted(next);
              }}
              title={muted ? "Aktifkan Efek Suara" : "Bisukan Efek Suara"}
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-900 text-zinc-300 hover:border-amber-400 active:scale-95"
            >
              {muted ? (
                <VolumeX className="h-3.5 w-3.5 text-zinc-500" />
              ) : (
                <Volume2 className="h-3.5 w-3.5 text-amber-400" />
              )}
            </button>

            {currentPlayer.isHost && (
              <>
                <button
                  type="button"
                  disabled={actionBusy}
                  onClick={() => sendAction({ type: "toggle_pause" })}
                  title={isPaused ? "Lanjutkan Timer" : "Jeda Sementara"}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-900 text-amber-300 hover:border-amber-400 active:scale-95"
                >
                  {isPaused ? (
                    <Play className="h-3.5 w-3.5" />
                  ) : (
                    <Pause className="h-3.5 w-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  disabled={actionBusy}
                  onClick={() => setConfirmCancel((v) => !v)}
                  title="Akhiri / Batalkan Sesi"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-900 text-rose-400 hover:border-rose-500 active:scale-95"
                >
                  <Power className="h-3.5 w-3.5" />
                </button>
              </>
            )}
          </div>
        </div>

        {/* Konfirmasi Akhiri Sesi (Host) */}
        {confirmCancel && currentPlayer.isHost && (
          <div className="mt-2 flex items-center justify-between gap-2 rounded-lg border border-rose-500/40 bg-rose-950/50 px-2.5 py-2 text-[11px]">
            <span className="text-rose-200 font-semibold">
              Akhiri sesi tanpa simpan skor?
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setConfirmCancel(false)}
                className="rounded bg-zinc-800 px-2 py-1 font-bold text-zinc-300"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => sendAction({ type: "cancel_room" })}
                className="rounded bg-rose-600 px-2 py-1 font-bold text-white"
              >
                Ya, Tutup
              </button>
            </div>
          </div>
        )}

        {/* Dev Quick Skip Bar — HANYA muncul di localhost development */}
        {isDev && (
          <div className="mt-2 flex items-center justify-between rounded-lg border border-sky-500/30 bg-sky-950/40 px-2.5 py-1 text-[10px]">
            <span className="font-mono text-sky-300">
              DEV TEST MODE (Otomatis hilang saat Live)
            </span>
            <button
              type="button"
              disabled={actionBusy}
              onClick={() => sendAction({ type: "dev_skip_phase" })}
              className="inline-flex items-center gap-1 rounded bg-sky-500 px-2 py-0.5 font-bold text-zinc-950 active:scale-95"
            >
              <FastForward className="h-3 w-3" />
              {room.currentPhase < casePack.objectives.length
                ? `Lompat Fase ${room.currentPhase + 1}`
                : "Lompat ke Debrief"}
            </button>
          </div>
        )}

        {isAsymmetricActive && myRole && (
          <div className="mt-2 flex items-center justify-between rounded-lg border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-[11px]">
            <span className="font-semibold text-amber-200">
              Peran Anda: <strong>{myRole.shortTitle}</strong>
            </span>
            <span className="text-[10px] text-amber-300/80">
              Bagikan temuan ke tim!
            </span>
          </div>
        )}
      </header>

      {/* Dramatic Breaking Update Overlay when a new Phase unlocks */}
      {phaseBanner && (
        <div
          onClick={() => setPhaseBanner(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-5 backdrop-blur-sm animate-in fade-in"
        >
          <div className="w-full max-w-sm rounded-2xl border-2 border-amber-400 bg-gradient-to-b from-amber-950/90 to-zinc-950 p-6 text-center shadow-[0_0_40px_rgba(245,158,11,0.35)]">
            <span className="inline-block -rotate-2 rounded border-2 border-emerald-400 bg-emerald-500/20 px-3 py-1 text-[11px] font-black uppercase tracking-widest text-emerald-300">
              BREAKING EVIDENCE UNLOCKED
            </span>
            <h3 className="mt-3 text-lg font-black text-white">
              FASE {room.currentPhase} TERBUKA!
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-amber-100/90">
              {phaseBanner}
            </p>
            <p className="mt-4 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
              Ketuk di mana saja untuk lanjut
            </p>
          </div>
        </div>
      )}

      {/* Paused Overlay — menyembunyikan bukti agar adil saat dijeda */}
      {isPaused && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md">
          <div className="w-full max-w-sm rounded-2xl border border-amber-500/40 bg-[#131620] p-6 text-center shadow-2xl">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/20 text-amber-400">
              <Pause className="h-6 w-6" />
            </div>
            <h2 className="mt-3 text-lg font-extrabold text-white">
              Investigasi Dijeda
            </h2>
            <p className="mt-1 text-xs text-zinc-400">
              Timer berhenti di <strong className="font-mono text-amber-300">{timerStr}</strong>. Berkas bukti disembunyikan sementara hingga sesi dilanjutkan.
            </p>
            <div className="mt-5 space-y-2">
              {currentPlayer.isHost ? (
                <button
                  type="button"
                  disabled={actionBusy}
                  onClick={() => sendAction({ type: "toggle_pause" })}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 py-3 text-sm font-extrabold text-zinc-950"
                >
                  <Play className="h-4 w-4" /> Lanjutkan Investigasi
                </button>
              ) : (
                <div className="rounded-xl border border-zinc-800 bg-zinc-900 py-3 text-xs text-zinc-400">
                  Menunggu Host melanjutkan investigasi...
                </div>
              )}
              <Link
                href="/"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 py-2.5 text-xs font-bold text-zinc-300"
              >
                <Home className="h-3.5 w-3.5" /> Kembali ke Katalog
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Feedback Banner (Phase unlock or wrong answer) */}
      {room.lastFeedback && (
        <div
          className={`mx-4 mt-3 flex items-start gap-2 rounded-xl border p-3 text-xs ${
            room.lastFeedback.type === "success"
              ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-200"
              : room.lastFeedback.type === "error"
                ? "border-rose-500/40 bg-rose-500/15 text-rose-200"
                : "border-sky-500/40 bg-sky-500/15 text-sky-200"
          }`}
        >
          {room.lastFeedback.type === "success" ? (
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
          ) : (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          )}
          <p className="leading-relaxed">{room.lastFeedback.message}</p>
        </div>
      )}

      {/* MAIN TAB CONTENT */}
      <div className="flex-1 px-4 pt-4">
        {/* TAB 1: KASUS & PAPAN PIN */}
        {activeTab === "case" && (
          <div className="space-y-4">
            <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-[#131620]">
              {casePack.coverImage && (
                <div className="relative h-36 w-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={casePack.coverImage}
                    alt={casePack.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#131620] via-[#131620]/40 to-transparent" />
                </div>
              )}
              <div className="p-4">
                <div className="text-[10px] font-bold uppercase tracking-widest text-amber-400">
                  {casePack.briefing.caseNumber}
                </div>
                <h2 className="mt-1 text-base font-extrabold text-white">
                  {casePack.briefing.headline}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                  {casePack.briefing.intro}
                </p>

                <div className="mt-3 grid grid-cols-2 gap-2 rounded-xl border border-zinc-800 bg-zinc-950/70 p-2.5 text-[11px]">
                  <div>
                    <span className="text-zinc-500">Korban:</span>
                    <div className="font-bold text-white">
                      {casePack.briefing.victimName}
                    </div>
                  </div>
                  <div>
                    <span className="text-zinc-500">Waktu Kejadian:</span>
                    <div className="font-bold text-amber-300">
                      {casePack.briefing.timeOfIncident}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Suspects */}
            <div>
              <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-zinc-400">
                Daftar Tersangka ({casePack.suspects.length})
              </h3>
              <div className="space-y-2">
                {casePack.suspects.map((s) => (
                  <div
                    key={s.id}
                    className="flex items-start gap-3 rounded-xl border border-zinc-800 bg-[#131620] p-3"
                  >
                    {s.avatarUrl ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={s.avatarUrl}
                        alt={s.name}
                        className="h-14 w-14 shrink-0 rounded-xl border border-amber-500/30 object-cover shadow-md"
                      />
                    ) : (
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xs font-black ${s.avatarColor}`}
                      >
                        {s.initials}
                      </div>
                    )}
                    <div>
                      <div className="text-sm font-bold text-white">
                        {s.name}
                      </div>
                      <div className="text-[11px] font-semibold text-amber-400">
                        {s.role}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                        {s.shortBio}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Shared Pinned Evidence Board */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <h3 className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
                  <Pin className="h-3.5 w-3.5" /> Papan Petunjuk Tim (
                  {room.pinnedClues.length})
                </h3>
              </div>

              {room.pinnedClues.length === 0 ? (
                <div className="rounded-xl border border-dashed border-zinc-800 bg-zinc-950/50 p-4 text-center text-xs text-zinc-500">
                  Belum ada petunjuk yang disematkan. Buka tab{" "}
                  <strong className="text-zinc-300">Bukti</strong> lalu tekan{" "}
                  <em>Pin</em> pada kalimat mencurigakan agar seluruh tim bisa
                  melihatnya!
                </div>
              ) : (
                <div className="space-y-2">
                  {room.pinnedClues.map((clue) => (
                    <div
                      key={clue.id}
                      className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-3 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-amber-300">
                          {clue.evidenceTitle}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            sendAction({ type: "unpin_clue", clueId: clue.id })
                          }
                          className="text-zinc-500 hover:text-rose-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="mt-1 leading-relaxed text-zinc-200">
                        {clue.excerpt}
                      </p>
                      <div className="mt-1.5 text-[10px] text-zinc-500">
                        Disematkan oleh {clue.pinnedBy}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: BUKTI */}
        {activeTab === "evidence" && (
          <div>
            {selectedEvidence ? (
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => setSelectedEvidence(null)}
                  className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-bold text-zinc-300"
                >
                  <ChevronLeft className="h-4 w-4" /> Kembali ke Daftar Bukti
                </button>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400">
                    Berkas Fase {selectedEvidence.phase}
                  </span>
                  <h2 className="text-lg font-extrabold text-white">
                    {selectedEvidence.title}
                  </h2>
                  <p className="text-xs text-zinc-400">
                    {selectedEvidence.subtitle}
                  </p>
                </div>
                <EvidenceViewer
                  evidence={selectedEvidence}
                  onPinClue={(evidenceId, evidenceTitle, excerpt) =>
                    sendAction({
                      type: "pin_clue",
                      evidenceId,
                      evidenceTitle,
                      excerpt,
                    })
                  }
                />
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-extrabold text-white">
                    Berkas Bukti Terbuka ({unlockedEvidence.length})
                  </h2>
                  {isAsymmetricActive && (
                    <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-bold text-amber-300">
                      Mode Asymmetric
                    </span>
                  )}
                </div>

                {unlockedEvidence.map((ev) => {
                  const isMine =
                    !isAsymmetricActive || ev.roleId === currentPlayer.roleId;
                  const holderRole = casePack.roles.find(
                    (r) => r.id === ev.roleId
                  );
                  const holderPlayer = room.players.find(
                    (p) => p.roleId === ev.roleId
                  );

                  return (
                    <button
                      key={ev.id}
                      type="button"
                      disabled={!isMine}
                      onClick={() => setSelectedEvidence(ev)}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl border p-3.5 text-left transition ${
                        isMine
                          ? "border-zinc-800 bg-[#131620] hover:border-amber-500/40 active:scale-[0.99]"
                          : "border-zinc-800/60 bg-zinc-950/60 opacity-65"
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span
                            className={`rounded px-1.5 py-0.5 text-[9px] font-bold uppercase ${
                              ev.phase === 2
                                ? "bg-rose-500/20 text-rose-300"
                                : "bg-zinc-800 text-zinc-300"
                            }`}
                          >
                            Fase {ev.phase}
                          </span>
                          <span className="text-sm font-bold text-white">
                            {ev.title}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-zinc-400">
                          {ev.subtitle}
                        </p>
                        {!isMine && (
                          <p className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-amber-400">
                            <Lock className="h-3 w-3" /> Dipegang oleh{" "}
                            {holderPlayer?.name ?? holderRole?.shortTitle} —
                            Tanyakan langsung!
                          </p>
                        )}
                      </div>
                      {isMine ? (
                        <FolderOpen className="h-5 w-5 shrink-0 text-amber-400" />
                      ) : (
                        <Lock className="h-4 w-4 shrink-0 text-zinc-600" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: TUDUHAN & VOTING KELOMPOK */}
        {activeTab === "accuse" && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-amber-500/30 bg-[#131620] p-4">
              <div className="text-[10px] font-bold uppercase tracking-widest text-amber-400">
                {currentObjective.title}
              </div>
              <h2 className="mt-1 text-base font-extrabold text-white">
                {currentObjective.question}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                {currentObjective.instruction}
              </p>

              {/* Suspect Selection */}
              <div className="mt-4 space-y-2">
                <div className="text-[11px] font-bold uppercase text-zinc-400">
                  {currentObjective.type === "multi_suspect"
                    ? "Pilih Tersangka (bisa lebih dari 1):"
                    : "1. Pilih Pembunuh Utama (1 orang):"}
                </div>
                {casePack.suspects.map((s) => {
                  const selected = pickedSuspects.includes(s.id);
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => toggleSuspectVote(s.id)}
                      className={`flex w-full items-center justify-between rounded-xl border p-3 text-left transition active:scale-[0.99] ${
                        selected
                          ? "border-amber-400 bg-amber-500/15"
                          : "border-zinc-800 bg-zinc-950/70"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        {s.avatarUrl ? (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            src={s.avatarUrl}
                            alt={s.name}
                            className="h-10 w-10 shrink-0 rounded-lg border border-amber-500/30 object-cover"
                          />
                        ) : (
                          <div
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-xs font-black ${s.avatarColor}`}
                          >
                            {s.initials}
                          </div>
                        )}
                        <div>
                          <div className="text-sm font-bold text-white">
                            {s.name}
                          </div>
                          <div className="text-[11px] text-zinc-400">
                            {s.role}
                          </div>
                        </div>
                      </div>
                      {selected && (
                        <CheckCircle2 className="h-5 w-5 text-amber-400" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Reason Cards (Supports both killer_and_reasons & multi_suspect with reasons) */}
              {currentObjective.reasonOptions &&
                currentObjective.reasonOptions.length > 0 && (
                  <div className="mt-4 space-y-2">
                    <div className="text-[11px] font-bold uppercase text-zinc-400">
                      2. Pilih {currentObjective.requiredReasonCount ?? 2} Bukti
                      Pendukung ({pickedReasons.length}/
                      {currentObjective.requiredReasonCount ?? 2}):
                    </div>
                    {currentObjective.reasonOptions.map((r) => {
                      const selected = pickedReasons.includes(r.id);
                      return (
                        <button
                          key={r.id}
                          type="button"
                          onClick={() => toggleReasonVote(r.id)}
                          className={`block w-full rounded-xl border p-3 text-left transition ${
                            selected
                              ? "border-emerald-400 bg-emerald-500/15"
                              : "border-zinc-800 bg-zinc-950/70"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-white">
                              {r.label}
                            </span>
                            {selected && (
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                            )}
                          </div>
                          <p className="mt-1 text-[11px] text-zinc-400">
                            {r.detail}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                )}

              {/* Live Team Votes Summary */}
              {room.players.length > 1 && (
                <div className="mt-4 rounded-xl border border-zinc-800 bg-zinc-950/80 p-3">
                  <div className="text-[11px] font-bold uppercase text-zinc-400">
                    Voting Anggota Tim ({allVotes.length}/{room.players.length})
                  </div>
                  {allVotes.length === 0 ? (
                    <p className="mt-1 text-xs text-zinc-500">
                      Belum ada yang memilih. Ketuk pilihan di atas untuk
                      menampilkan suara Anda ke tim.
                    </p>
                  ) : (
                    <div className="mt-2 space-y-1.5 text-xs">
                      {allVotes.map((v) => {
                        const names = v.suspectIds
                          .map(
                            (id) =>
                              casePack.suspects.find((s) => s.id === id)?.name ??
                              id
                          )
                          .join(", ");
                        return (
                          <div
                            key={v.playerId}
                            className="flex items-center justify-between text-zinc-300"
                          >
                            <span className="font-semibold">{v.playerName}</span>
                            <span className="text-amber-300">
                              {names || "Belum pilih"}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="button"
                disabled={
                  actionBusy ||
                  pickedSuspects.length === 0 ||
                  (Boolean(currentObjective.reasonOptions?.length) &&
                    pickedReasons.length <
                      (currentObjective.requiredReasonCount ?? 2))
                }
                onClick={() =>
                  sendAction({
                    type: "submit_objective",
                    suspectIds: pickedSuspects,
                    reasonIds: pickedReasons,
                  })
                }
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-3.5 text-sm font-extrabold text-zinc-950 shadow-lg shadow-amber-500/20 active:scale-[0.98] disabled:opacity-40"
              >
                <Scale className="h-4 w-4" />
                Kunci & Kirim Jawaban Tim
              </button>
            </div>

            {/* 3-Tier Hint System */}
            <div className="rounded-2xl border border-zinc-800 bg-[#131620] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
                  <Lightbulb className="h-4 w-4" /> Petunjuk Berjenjang (
                  {revealedHintLevel}/{currentObjective.hints.length})
                </span>
                {room.modifiers.includes("no_hint") && (
                  <span className="rounded bg-rose-500/20 px-2 py-0.5 text-[10px] font-bold text-rose-300">
                    Hardcore: Nonaktif
                  </span>
                )}
              </div>

              {currentObjective.hints
                .slice(0, revealedHintLevel)
                .map((h) => (
                  <div
                    key={h.level}
                    className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-3 text-xs"
                  >
                    <div className="font-bold text-amber-300">{h.title}</div>
                    <p className="mt-1 leading-relaxed text-zinc-200">
                      {h.text}
                    </p>
                  </div>
                ))}

              {!room.modifiers.includes("no_hint") &&
                revealedHintLevel < currentObjective.hints.length && (
                  <button
                    type="button"
                    disabled={actionBusy}
                    onClick={() =>
                      sendAction({
                        type: "reveal_hint",
                        objectiveId: currentObjective.id,
                      })
                    }
                    className="w-full rounded-xl border border-amber-500/40 bg-zinc-950 py-2.5 text-xs font-bold text-amber-300 active:scale-[0.98]"
                  >
                    Buka Petunjuk Level {revealedHintLevel + 1} (-75 Skor)
                  </button>
                )}
            </div>
          </div>
        )}

        {/* TAB 4: SHARED NOTES & CIPHER TOOL */}
        {activeTab === "notes" && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-zinc-800 bg-[#131620] p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-extrabold text-white">
                  Catatan Bersama Tim
                </h2>
                {notesDirty && (
                  <button
                    type="button"
                    onClick={() => {
                      sendAction({ type: "update_notes", notes: localNotes });
                      setNotesDirty(false);
                    }}
                    className="rounded-lg bg-amber-500 px-3 py-1 text-xs font-bold text-zinc-950"
                  >
                    Simpan & Sinkronkan
                  </button>
                )}
              </div>
              <textarea
                rows={7}
                value={localNotes}
                onChange={(e) => {
                  setLocalNotes(e.target.value);
                  setNotesDirty(true);
                }}
                onBlur={() => {
                  if (notesDirty) {
                    sendAction({ type: "update_notes", notes: localNotes });
                    setNotesDirty(false);
                  }
                }}
                placeholder="Catat jam masuk-keluar tersangka, kontradiksi alibi, atau teori tim Anda di sini..."
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950 p-3 text-xs leading-relaxed text-zinc-100 outline-none focus:border-amber-400"
              />
            </div>

            <CipherDecoder />
          </div>
        )}

        {/* TAB 5: ONLINE TEAM CHAT / ACTIVITY LOG */}
        {activeTab === "chat" && (
          <div className="flex h-[calc(100dvh-185px)] flex-col rounded-2xl border border-zinc-800 bg-[#131620]">
            <div className="border-b border-zinc-800 px-4 py-2.5 text-xs font-bold text-zinc-300">
              {room.playMode === "online"
                ? "Live Chat Tim Investigasi (Mode Online)"
                : "Log Aktivitas & Diskusi Tim"}
            </div>
            <div className="flex-1 space-y-2.5 overflow-y-auto p-3.5">
              {room.chatMessages.map((m) => (
                <div
                  key={m.id}
                  className={
                    m.isSystem
                      ? "rounded-lg border border-amber-500/20 bg-amber-500/10 px-3 py-2 text-center text-[11px] text-amber-200"
                      : m.senderId === currentPlayer.id
                        ? "ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-amber-500 px-3.5 py-2 text-xs text-zinc-950"
                        : "mr-auto max-w-[85%] rounded-2xl rounded-bl-sm bg-zinc-800 px-3.5 py-2 text-xs text-zinc-100"
                  }
                >
                  {!m.isSystem && (
                    <div
                      className={`mb-0.5 text-[10px] font-bold ${
                        m.senderId === currentPlayer.id
                          ? "text-zinc-800"
                          : "text-amber-300"
                      }`}
                    >
                      {m.senderName}
                    </div>
                  )}
                  <p className="leading-relaxed">{m.text}</p>
                </div>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!chatInput.trim()) return;
                sendAction({ type: "send_chat", text: chatInput });
                setChatInput("");
              }}
              className="flex items-center gap-2 border-t border-zinc-800 p-2.5"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Tulis pesan atau teori ke tim..."
                className="flex-1 rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs text-white outline-none focus:border-amber-400"
              />
              <button
                type="submit"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500 text-zinc-950 active:scale-95"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Bottom Mobile Navigation Bar */}
      <nav className="fixed bottom-0 left-1/2 z-40 w-full max-w-md -translate-x-1/2 border-t border-zinc-800 bg-[#0d1018]/95 px-2 py-2 backdrop-blur-md">
        <div className="grid grid-cols-5 gap-1">
          {(
            [
              { id: "case", label: "Kasus", icon: FileText },
              { id: "evidence", label: "Bukti", icon: FolderOpen },
              { id: "accuse", label: "Tuduhan", icon: Scale },
              { id: "notes", label: "Catatan", icon: NotebookPen },
              {
                id: "chat",
                label: room.playMode === "online" ? "Chat" : "Log",
                icon: MessageSquare,
              },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center justify-center rounded-xl py-1.5 text-[10px] font-bold transition ${
                  active
                    ? "bg-amber-500/15 text-amber-400"
                    : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                <Icon className="mb-0.5 h-4 w-4" />
                {item.label}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
