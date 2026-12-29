"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { LeaderboardEntry } from "@/lib/sheetsSync";
import { Trophy, ChevronLeft, Clock, Users, Award, Sparkles } from "lucide-react";

export default function LeaderboardPage() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [source, setSource] = useState<string>("loading");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/leaderboard")
      .then((r) => r.json())
      .then((data) => {
        setEntries(data.entries ?? []);
        setSource(data.source ?? "demo");
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const formatDuration = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}m ${s}d`;
  };

  return (
    <main className="noir-grid min-h-dvh pb-16">
      <div className="mx-auto max-w-md px-4 pt-6">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-400 hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" /> Kembali ke Katalog
          </Link>
          <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-300">
            Hall of Fame
          </span>
        </div>

        {/* Header */}
        <section className="mt-4 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-amber-950/40 via-[#131620] to-zinc-950 p-5 text-center shadow-xl">
          <div className="mx-auto mb-2.5 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/20 text-amber-400">
            <Trophy className="h-6 w-6" />
          </div>
          <h1 className="text-xl font-extrabold text-white">
            Peringkat Tim Detektif
          </h1>
          <p className="mt-1 text-xs text-zinc-400">
            Skor tertinggi & waktu tercepat dari seluruh tim yang berhasil
            memecahkan kasus.
          </p>
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-950/80 px-3 py-1 text-[10px] font-semibold text-zinc-300">
            <Sparkles className="h-3 w-3 text-amber-400" />
            Sumber Data:{" "}
            {source === "google_sheets"
              ? "Google Sheets Master (Live)"
              : source === "supabase"
                ? "Supabase Cloud"
                : "Menunggu Tim Pertama"}
          </div>
        </section>

        {/* Pangkat Detektif Legend */}
        <section className="mt-4 grid grid-cols-4 gap-1.5 text-center text-[10px]">
          {[
            { rank: "S", label: "Sherlock", style: "border-amber-400/50 bg-amber-500/15 text-amber-300" },
            { rank: "A", label: "Inspektur", style: "border-sky-400/40 bg-sky-500/15 text-sky-300" },
            { rank: "B", label: "Detektif", style: "border-emerald-400/40 bg-emerald-500/15 text-emerald-300" },
            { rank: "C", label: "Magang", style: "border-zinc-700 bg-zinc-900 text-zinc-400" },
          ].map((b) => (
            <div key={b.rank} className={`rounded-xl border p-2 ${b.style}`}>
              <div className="text-sm font-black">{b.rank}</div>
              <div className="font-semibold">{b.label}</div>
            </div>
          ))}
        </section>

        {/* Entries */}
        <section className="mt-4 space-y-2.5">
          {loading ? (
            <div className="rounded-xl border border-zinc-800 bg-[#131620] p-6 text-center text-xs text-zinc-400">
              Memuat papan peringkat...
            </div>
          ) : entries.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-zinc-800 bg-[#131620] p-6 text-center">
              <Award className="mx-auto h-8 w-8 text-zinc-600" />
              <p className="mt-2 text-sm font-bold text-zinc-200">
                Belum Ada Tim di Papan Peringkat
              </p>
              <p className="mt-1 text-xs text-zinc-400">
                Jadilah tim pertama yang memecahkan{" "}
                <strong>Misteri Kematian Palsu</strong> dan raih Rank S!
              </p>
              <Link
                href="/"
                className="mt-4 inline-flex rounded-xl bg-amber-500 px-4 py-2.5 text-xs font-extrabold text-zinc-950"
              >
                Mainkan Kasus #1 Sekarang
              </Link>
            </div>
          ) : (
            entries.map((entry, idx) => (
              <div
                key={`${entry.roomCode}-${idx}`}
                className={`flex items-center justify-between gap-3 rounded-2xl border p-3.5 ${
                  idx === 0
                    ? "border-amber-400/50 bg-amber-500/10"
                    : "border-zinc-800 bg-[#131620]"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-black text-sm ${
                      idx === 0
                        ? "bg-amber-500 text-zinc-950"
                        : idx === 1
                          ? "bg-zinc-300 text-zinc-950"
                          : idx === 2
                            ? "bg-amber-700 text-white"
                            : "bg-zinc-800 text-zinc-300"
                    }`}
                  >
                    #{idx + 1}
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-bold text-white">
                      {entry.teamMembers}
                    </div>
                    <div className="truncate text-[11px] text-amber-300/90">
                      {entry.caseTitle}
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-[10px] text-zinc-400">
                      <span className="inline-flex items-center gap-0.5">
                        <Clock className="h-3 w-3" />
                        {formatDuration(entry.durationSec)}
                      </span>
                      <span className="inline-flex items-center gap-0.5">
                        <Users className="h-3 w-3" />
                        {entry.playerCount} org
                      </span>
                      <span>{entry.mode}</span>
                    </div>
                  </div>
                </div>

                <div className="shrink-0 text-right">
                  <div className="text-lg font-black text-amber-400">
                    {entry.rank}
                  </div>
                  <div className="font-mono text-xs font-bold text-white">
                    {entry.score} pts
                  </div>
                </div>
              </div>
            ))
          )}
        </section>
      </div>
    </main>
  );
}
