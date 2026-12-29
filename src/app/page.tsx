"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ALL_CASES } from "@/data/cases";
import { AuthModal, ClientUser } from "@/components/AuthModal";
import {
  CasePack,
  ChallengeModifier,
  DifficultyTier,
  EvidenceMode,
  PlayMode,
} from "@/types/game";
import {
  Search,
  Users,
  Clock,
  Shield,
  Sparkles,
  Wifi,
  Coffee,
  Layers,
  Eye,
  Timer,
  Flame,
  Lock,
  ArrowRight,
  X,
  LogIn,
  LogOut,
  Trophy,
} from "lucide-react";

const DIFFICULTY_BADGE: Record<DifficultyTier, string> = {
  easy: "border-emerald-500/40 bg-emerald-500/15 text-emerald-300",
  medium: "border-sky-500/40 bg-sky-500/15 text-sky-300",
  hard: "border-orange-500/40 bg-orange-500/15 text-orange-300",
  expert: "border-rose-500/40 bg-rose-500/15 text-rose-300",
};

export default function HomePage() {
  const router = useRouter();
  const [filterDiff, setFilterDiff] = useState<DifficultyTier | "all">("all");
  const [selectedCase, setSelectedCase] = useState<CasePack | null>(null);
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [user, setUser] = useState<ClientUser | null>(null);

  // Create room state
  const [hostName, setHostName] = useState("");

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((data) => {
        if (data.user) {
          setUser(data.user);
          setHostName((prev) => prev || data.user.displayName);
          setJoinName((prev) => prev || data.user.displayName);
        }
      })
      .catch(() => {});
  }, []);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
  };
  const [playMode, setPlayMode] = useState<PlayMode>("in_person");
  const [evidenceMode, setEvidenceMode] = useState<EvidenceMode>("asymmetric");
  const [modifiers, setModifiers] = useState<ChallengeModifier[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Join room state
  const [joinCode, setJoinCode] = useState("");
  const [joinName, setJoinName] = useState("");

  const filteredCases =
    filterDiff === "all"
      ? ALL_CASES
      : ALL_CASES.filter((c) => c.difficulty === filterDiff);

  const toggleModifier = (mod: ChallengeModifier) => {
    setModifiers((prev) =>
      prev.includes(mod) ? prev.filter((m) => m !== mod) : [...prev, mod]
    );
  };

  const handleCreateRoom = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCase) return;
    setSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/rooms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          caseId: selectedCase.id,
          hostName: hostName.trim() || "Detektif Host",
          playMode,
          evidenceMode,
          modifiers,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal membuat room.");

      sessionStorage.setItem(`detektif_pid_${data.room.code}`, data.playerId);
      router.push(`/room/${data.room.code}`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Terjadi kesalahan.");
      setSubmitting(false);
    }
  };

  const handleJoinRoom = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCode = joinCode.trim().toUpperCase();
    if (!cleanCode) {
      setErrorMsg("Masukkan kode room terlebih dahulu.");
      return;
    }
    setSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await fetch(`/api/rooms/${cleanCode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          playerName: joinName.trim() || "Detektif Tamu",
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal bergabung.");

      sessionStorage.setItem(`detektif_pid_${data.room.code}`, data.playerId);
      router.push(`/room/${data.room.code}`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Room tidak ditemukan.");
      setSubmitting(false);
    }
  };

  return (
    <main className="noir-grid min-h-dvh pb-16">
      <div className="mx-auto max-w-md px-4 pt-6">
        {/* Top Brand Bar */}
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400 ring-1 ring-amber-500/40">
              <Search className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-black tracking-wider text-white">
                DETEKTIF SQUAD
              </div>
              <div className="text-[11px] text-zinc-400">
                Mobile Web Mystery Platform
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <Link
              href="/leaderboard"
              title="Papan Peringkat"
              className="inline-flex items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 p-2 text-amber-400 transition active:scale-95"
            >
              <Trophy className="h-4 w-4" />
            </Link>

            {user ? (
              <button
                type="button"
                onClick={handleLogout}
                title={`Keluar (${user.email})`}
                className="inline-flex items-center gap-1 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-2 text-[11px] font-bold text-emerald-300"
              >
                <span className="max-w-[70px] truncate">{user.displayName}</span>
                <LogOut className="h-3 w-3" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowAuthModal(true)}
                className="inline-flex items-center gap-1 rounded-xl border border-zinc-700 bg-zinc-900 px-2.5 py-2 text-[11px] font-bold text-zinc-200 transition active:scale-95"
              >
                <LogIn className="h-3.5 w-3.5 text-amber-400" />
                Masuk
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                setErrorMsg(null);
                setShowJoinModal(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-500/40 bg-amber-500/15 px-3 py-2 text-xs font-bold text-amber-300 transition active:scale-95"
            >
              <Users className="h-3.5 w-3.5" />
              Gabung
            </button>
          </div>
        </header>

        {/* Hero Banner */}
        <section className="mt-5 rounded-2xl border border-zinc-800 bg-gradient-to-br from-[#161a26] to-[#0e1017] p-4 shadow-xl">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-300">
            <Sparkles className="h-3 w-3" /> Main Berkelompok via HP
          </div>
          <h1 className="mt-2.5 text-xl font-extrabold leading-snug text-white">
            Pecahkan Misteri Bersama Tim Anda — Tatap Muka atau Online
          </h1>
          <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
            Pilih kasus, buat room, bagikan kode QR, dan kombinasikan bukti dari
            HP masing-masing. Mendukung mode <strong className="text-zinc-200">Asymmetric Bagi Peran</strong> &{" "}
            <strong className="text-zinc-200">Shared Board</strong>.
          </p>
        </section>

        {/* Difficulty Filter Tabs */}
        <div className="mt-5 flex items-center gap-1.5 overflow-x-auto pb-1">
          {(
            [
              { id: "all", label: "Semua Kasus" },
              { id: "easy", label: "Easy" },
              { id: "medium", label: "Medium" },
              { id: "hard", label: "Hard" },
              { id: "expert", label: "Expert" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterDiff(tab.id)}
              className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-bold transition ${
                filterDiff === tab.id
                  ? "bg-amber-500 text-zinc-950"
                  : "border border-zinc-800 bg-zinc-900/80 text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Multi-Title Case Catalog */}
        <section className="mt-4 space-y-3.5">
          {filteredCases.map((c) => (
            <div
              key={c.id}
              className={`relative overflow-hidden rounded-2xl border transition ${
                c.available
                  ? "border-amber-500/30 bg-[#131620] shadow-lg"
                  : "border-zinc-800/80 bg-[#10121a] opacity-75"
              }`}
            >
              <div
                className={`relative overflow-hidden bg-gradient-to-r ${c.coverGradient} border-b border-white/5 ${
                  c.coverImage ? "min-h-[152px] flex flex-col justify-end p-4" : "px-4 py-3"
                }`}
              >
                {c.coverImage && (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={c.coverImage}
                      alt={c.title}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover object-center opacity-75 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#131620] via-[#131620]/60 to-black/30" />
                  </>
                )}
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded bg-black/50 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-zinc-200 backdrop-blur-sm">
                      {c.briefing.caseNumber} • {c.genre}
                    </span>
                    <span
                      className={`rounded-full border px-2 py-0.5 text-[10px] font-bold backdrop-blur-sm ${
                        DIFFICULTY_BADGE[c.difficulty]
                      }`}
                    >
                      {c.difficultyLabel}
                    </span>
                  </div>
                  <h2 className="mt-2 text-base font-extrabold text-white drop-shadow">
                    {c.title}
                  </h2>
                </div>
              </div>

              <div className="p-4">
                <p className="text-xs leading-relaxed text-zinc-300">
                  {c.tagline}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-3 text-[11px] text-zinc-400">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-amber-400" />
                    ± {c.estimatedMinutes} menit
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Users className="h-3.5 w-3.5 text-sky-400" />
                    {c.minPlayers}–{c.maxPlayers} Pemain
                  </span>
                  {c.requiresLogin ? (
                    <span className="inline-flex items-center gap-1 rounded-md border border-amber-500/30 bg-amber-500/10 px-1.5 py-0.5 text-[10px] font-bold text-amber-300">
                      <Lock className="h-3 w-3" /> Wajib Login
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-bold text-emerald-300">
                      GRATIS • Tanpa Login
                    </span>
                  )}
                  {c.attribution && (
                    <span className="inline-flex items-center gap-1">
                      <Shield className="h-3.5 w-3.5 text-emerald-400" />
                      Karya: {c.attribution.websiteLabel}
                    </span>
                  )}
                </div>

                {c.available ? (
                  <button
                    type="button"
                    onClick={() => {
                      setErrorMsg(null);
                      if (c.requiresLogin && !user) {
                        setShowAuthModal(true);
                        return;
                      }
                      setSelectedCase(c);
                    }}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-3 text-sm font-extrabold text-zinc-950 shadow-md shadow-amber-500/20 transition active:scale-[0.98]"
                  >
                    {c.requiresLogin && !user
                      ? "Masuk untuk Memainkan Kasus Ini"
                      : "Buat Room & Mainkan"}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <div className="mt-4 flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950/70 px-3 py-2.5 text-xs text-zinc-400">
                    <span className="inline-flex items-center gap-1.5 font-semibold">
                      <Lock className="h-3.5 w-3.5" /> Segera Hadir
                    </span>
                    <span className="text-[10px] text-zinc-500">
                      {c.comingSoonNote}
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </section>
      </div>

      {/* CREATE ROOM MODAL */}
      {selectedCase && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-3 backdrop-blur-sm sm:items-center">
          <div className="max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-2xl border border-zinc-800 bg-[#131620] p-5 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-amber-400">
                  Konfigurasi Room
                </p>
                <h3 className="text-base font-extrabold text-white">
                  {selectedCase.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCase(null)}
                className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreateRoom} className="mt-4 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-zinc-300">
                  Nama Panggilan Anda (Host)
                </label>
                <input
                  type="text"
                  required
                  maxLength={24}
                  value={hostName}
                  onChange={(e) => setHostName(e.target.value)}
                  placeholder="Contoh: Detektif Faik"
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-amber-400"
                />
              </div>

              {/* Play Mode Selection */}
              <div>
                <label className="mb-1.5 block text-xs font-bold text-zinc-300">
                  1. Pola Main Kelompok
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPlayMode("in_person")}
                    className={`rounded-xl border p-3 text-left transition ${
                      playMode === "in_person"
                        ? "border-amber-400 bg-amber-500/15"
                        : "border-zinc-800 bg-zinc-950/70"
                    }`}
                  >
                    <Coffee className="h-4 w-4 text-amber-400" />
                    <div className="mt-1.5 text-xs font-bold text-white">
                      Tatap Muka
                    </div>
                    <div className="mt-0.5 text-[10px] text-zinc-400">
                      Kumpul langsung, diskusi lisan
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPlayMode("online")}
                    className={`rounded-xl border p-3 text-left transition ${
                      playMode === "online"
                        ? "border-sky-400 bg-sky-500/15"
                        : "border-zinc-800 bg-zinc-950/70"
                    }`}
                  >
                    <Wifi className="h-4 w-4 text-sky-400" />
                    <div className="mt-1.5 text-xs font-bold text-white">
                      Online Jarak Jauh
                    </div>
                    <div className="mt-0.5 text-[10px] text-zinc-400">
                      Aktifkan Live Team Chat
                    </div>
                  </button>
                </div>
              </div>

              {/* Evidence Mode Selection */}
              <div>
                <label className="mb-1.5 block text-xs font-bold text-zinc-300">
                  2. Mode Distribusi Bukti
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setEvidenceMode("asymmetric")}
                    className={`rounded-xl border p-3 text-left transition ${
                      evidenceMode === "asymmetric"
                        ? "border-amber-400 bg-amber-500/15"
                        : "border-zinc-800 bg-zinc-950/70"
                    }`}
                  >
                    <Layers className="h-4 w-4 text-amber-400" />
                    <div className="mt-1.5 text-xs font-bold text-white">
                      Asymmetric (Rekomendasi)
                    </div>
                    <div className="mt-0.5 text-[10px] text-zinc-400">
                      Tiap HP pegang bukti sesuai peran!
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setEvidenceMode("shared")}
                    className={`rounded-xl border p-3 text-left transition ${
                      evidenceMode === "shared"
                        ? "border-emerald-400 bg-emerald-500/15"
                        : "border-zinc-800 bg-zinc-950/70"
                    }`}
                  >
                    <Eye className="h-4 w-4 text-emerald-400" />
                    <div className="mt-1.5 text-xs font-bold text-white">
                      Shared Board
                    </div>
                    <div className="mt-0.5 text-[10px] text-zinc-400">
                      Semua pemain lihat semua bukti
                    </div>
                  </button>
                </div>
              </div>

              {/* Challenge Modifiers */}
              <div>
                <label className="mb-1.5 block text-xs font-bold text-zinc-300">
                  3. Tantangan Tambahan (Opsional)
                </label>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => toggleModifier("time_attack")}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                      modifiers.includes("time_attack")
                        ? "border-orange-400 bg-orange-500/20 text-orange-200"
                        : "border-zinc-800 bg-zinc-950 text-zinc-400"
                    }`}
                  >
                    <Timer className="h-3.5 w-3.5" />
                    Time Attack ({selectedCase.estimatedMinutes}m)
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleModifier("no_hint")}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                      modifiers.includes("no_hint")
                        ? "border-rose-400 bg-rose-500/20 text-rose-200"
                        : "border-zinc-800 bg-zinc-950 text-zinc-400"
                    }`}
                  >
                    <Flame className="h-3.5 w-3.5" />
                    Hardcore (Tanpa Hint)
                  </button>
                </div>
              </div>

              {errorMsg && (
                <div className="rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-300">
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-3.5 text-sm font-extrabold text-zinc-950 shadow-lg shadow-amber-500/20 active:scale-[0.98] disabled:opacity-50"
              >
                {submitting ? "Membuat Room..." : "Buat Room & Dapatkan Kode"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* JOIN ROOM MODAL */}
      {showJoinModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-3 backdrop-blur-sm sm:items-center">
          <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-[#131620] p-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-white">
                Gabung ke Room Tim
              </h3>
              <button
                type="button"
                onClick={() => setShowJoinModal(false)}
                className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleJoinRoom} className="mt-4 space-y-3.5">
              <div>
                <label className="mb-1 block text-xs font-bold text-zinc-300">
                  Kode Room (5 Karakter)
                </label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={joinCode}
                  onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                  placeholder="Misal: K7X9P"
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-center font-mono text-lg font-black uppercase tracking-widest text-amber-300 outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-zinc-300">
                  Nama Panggilan Anda
                </label>
                <input
                  type="text"
                  required
                  maxLength={24}
                  value={joinName}
                  onChange={(e) => setJoinName(e.target.value)}
                  placeholder="Contoh: Detektif Rina"
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-amber-400"
                />
              </div>

              {errorMsg && (
                <div className="rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-300">
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-3 text-sm font-extrabold text-zinc-950 active:scale-[0.98] disabled:opacity-50"
              >
                {submitting ? "Menghubungkan..." : "Masuk ke Room"}
              </button>
            </form>
          </div>
        </div>
      )}
      {/* AUTH MODAL */}
      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          onSuccess={(u) => {
            setUser(u);
            setHostName(u.displayName);
            setJoinName(u.displayName);
          }}
        />
      )}
    </main>
  );
}
