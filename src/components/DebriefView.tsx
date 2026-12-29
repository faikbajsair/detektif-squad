"use client";

import { useState } from "react";
import Link from "next/link";
import { CasePack, RoomState } from "@/types/game";
import { Trophy, Clock, Lightbulb, AlertTriangle, Share2, Check, Home } from "lucide-react";

interface DebriefViewProps {
  casePack: CasePack;
  room: RoomState;
}

export function DebriefView({ casePack, room }: DebriefViewProps) {
  const [copied, setCopied] = useState(false);

  const pausedMs = room.totalPausedMs ?? 0;
  const durationSec =
    room.startedAt && room.finishedAt
      ? Math.max(1, Math.round((room.finishedAt - room.startedAt - pausedMs) / 1000))
      : 0;
  const mins = Math.floor(durationSec / 60);
  const secs = durationSec % 60;

  const totalHints = Object.values(room.revealedHints).reduce((a, b) => a + b, 0);

  let score = 1000;
  score -= room.wrongAttempts * 100;
  score -= totalHints * 75;
  if (durationSec > casePack.estimatedMinutes * 60) {
    score -= 100;
  }
  if (room.evidenceMode === "asymmetric") score += 100;
  if (room.modifiers.includes("no_hint")) score += 100;
  score = Math.max(100, Math.min(1200, score));

  const rank =
    score >= 950 ? "S" : score >= 800 ? "A" : score >= 600 ? "B" : "C";
  const rankTitle =
    rank === "S"
      ? "Master Detective"
      : rank === "A"
        ? "Senior Inspector"
        : rank === "B"
          ? "Field Detective"
          : "Rookie Sleuth";

  const handleShare = async () => {
    const teamNames = room.players.map((p) => p.name).join(", ");
    const text = `🕵️‍♂️ KASUS TERPECAHKAN! (${casePack.title})\n🏆 Rank Tim: ${rank} (${rankTitle}) — Skor ${score}\n⏱️ Waktu: ${mins}m ${secs}d | 💡 Hint: ${totalHints} | ❌ Salah: ${room.wrongAttempts}\n👥 Tim Detektif: ${teamNames}\nMode: ${room.evidenceMode === "asymmetric" ? "Asymmetric Bagi Peran" : "Shared Board"}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <div className="mx-auto max-w-md space-y-5 px-4 py-6 pb-16">
      {/* Victory Scorecard */}
      <div className="relative overflow-hidden rounded-2xl border border-amber-500/40 bg-gradient-to-br from-amber-950/60 via-[#131620] to-zinc-950 p-5 text-center shadow-2xl">
        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/20 text-amber-400">
          <Trophy className="h-8 w-8" />
        </div>
        <p className="text-xs font-bold uppercase tracking-widest text-amber-400">
          Kasus Ditutup & Terpecahkan
        </p>
        <h1 className="mt-1 text-xl font-extrabold text-white">
          {casePack.title}
        </h1>

        <div className="my-4 inline-flex items-center gap-4 rounded-2xl border border-amber-400/30 bg-zinc-950/80 px-6 py-3">
          <div className="text-4xl font-black text-amber-400">{rank}</div>
          <div className="text-left">
            <div className="text-sm font-bold text-white">{rankTitle}</div>
            <div className="text-xs text-amber-300">Skor Tim: {score} pts</div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-2.5">
            <Clock className="mx-auto mb-1 h-4 w-4 text-sky-400" />
            <div className="font-bold text-white">
              {mins}m {secs}d
            </div>
            <div className="text-[10px] text-zinc-400">Waktu</div>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-2.5">
            <Lightbulb className="mx-auto mb-1 h-4 w-4 text-amber-400" />
            <div className="font-bold text-white">{totalHints}</div>
            <div className="text-[10px] text-zinc-400">Hint</div>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-2.5">
            <AlertTriangle className="mx-auto mb-1 h-4 w-4 text-rose-400" />
            <div className="font-bold text-white">{room.wrongAttempts}</div>
            <div className="text-[10px] text-zinc-400">Salah Tebak</div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleShare}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-3 text-sm font-extrabold text-zinc-950 transition active:scale-[0.98]"
        >
          {copied ? <Check className="h-4 w-4" /> : <Share2 className="h-4 w-4" />}
          {copied ? "Ringkasan Disalin! Siap Share ke WA/IG" : "Salin Kartu Hasil untuk Share"}
        </button>
      </div>

      {/* Full Case Debrief */}
      <div className="rounded-2xl border border-zinc-800 bg-[#131620] p-4 space-y-3">
        <div className="text-xs font-bold uppercase tracking-wider text-rose-400">
          Pelaku Utama: {casePack.debrief.killerName}
        </div>
        <p className="text-sm leading-relaxed text-zinc-200">
          {casePack.debrief.summary}
        </p>

        <div className="space-y-2.5 pt-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400">
            3 Kunci Deduksi Utama
          </h3>
          {casePack.debrief.keyDeductions.map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-3"
            >
              <div className="text-xs font-bold text-white">{item.title}</div>
              <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                {item.explanation}
              </p>
            </div>
          ))}
        </div>

        <div className="space-y-2 pt-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-sky-400">
            Kronologi Kejadian Sebenarnya
          </h3>
          <div className="space-y-2 border-l-2 border-zinc-700 pl-3">
            {casePack.debrief.timeline.map((t, idx) => (
              <div key={idx} className="text-xs">
                <span className="font-mono font-bold text-amber-300">
                  {t.time}
                </span>
                <p className="mt-0.5 text-zinc-300">{t.event}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Link
        href="/"
        className="flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-sm font-bold text-zinc-200"
      >
        <Home className="h-4 w-4" />
        Kembali ke Katalog Kasus
      </Link>
    </div>
  );
}
