"use client";

import { CasePack, Player } from "@/types/game";
import { ShieldCheck, ExternalLink, CheckCircle2, Play } from "lucide-react";

interface DisclaimerScreenProps {
  casePack: CasePack;
  players: Player[];
  currentPlayer: Player;
  onAccept: () => void;
  onForceStart: () => void;
  loading?: boolean;
}

export function DisclaimerScreen({
  casePack,
  players,
  currentPlayer,
  onAccept,
  onForceStart,
  loading,
}: DisclaimerScreenProps) {
  const attr = casePack.attribution;
  const acceptedCount = players.filter((p) => p.disclaimerAccepted).length;

  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col justify-center px-4 py-8">
      <div className="rounded-2xl border border-amber-500/30 bg-[#131620] p-5 shadow-2xl">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-amber-400">
              Disclaimer & Apresiasi Hak Cipta
            </p>
            <h1 className="text-lg font-extrabold text-white">
              {casePack.title}
            </h1>
          </div>
        </div>

        {attr && (
          <div className="space-y-3 rounded-xl border border-zinc-800 bg-zinc-950/80 p-4 text-sm leading-relaxed text-zinc-200">
            <p>{attr.messageId}</p>
            <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-3 text-xs">
              <div className="text-zinc-400">Karya Asli & Pemegang Hak Cipta:</div>
              <div className="mt-0.5 font-bold text-amber-300">
                {attr.originalTitle} — {attr.copyrightHolder}
              </div>
              <a
                href={attr.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-flex items-center gap-1 font-semibold text-sky-400 underline underline-offset-2 hover:text-sky-300"
              >
                Kunjungi {attr.websiteLabel}
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        )}

        <div className="mt-4 rounded-xl border border-zinc-800 bg-zinc-900/60 p-3">
          <div className="mb-2 flex items-center justify-between text-xs text-zinc-400">
            <span>Persetujuan Tim</span>
            <span className="font-bold text-amber-300">
              {acceptedCount}/{players.length} Siap
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {players.map((p) => (
              <span
                key={p.id}
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
                  p.disclaimerAccepted
                    ? "bg-emerald-500/20 text-emerald-300"
                    : "bg-zinc-800 text-zinc-400"
                }`}
              >
                {p.disclaimerAccepted && <CheckCircle2 className="h-3 w-3" />}
                {p.name}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-5 space-y-2.5">
          {!currentPlayer.disclaimerAccepted ? (
            <button
              type="button"
              disabled={loading}
              onClick={onAccept}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-3.5 text-sm font-extrabold text-zinc-950 shadow-lg shadow-amber-500/20 transition active:scale-[0.98] disabled:opacity-50"
            >
              <CheckCircle2 className="h-4 w-4" />
              Saya Mengerti & Siap Investigasi
            </button>
          ) : (
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 py-3 text-center text-xs font-semibold text-emerald-300">
              Menunggu anggota tim lainnya menekan siap...
            </div>
          )}

          {currentPlayer.isHost && acceptedCount < players.length && (
            <button
              type="button"
              disabled={loading}
              onClick={onForceStart}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-zinc-300 transition active:scale-[0.98]"
            >
              <Play className="h-3.5 w-3.5" />
              Host: Langsung Mulai Investigasi
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
