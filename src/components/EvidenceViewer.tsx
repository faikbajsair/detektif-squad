"use client";

import { useState } from "react";
import { EvidenceItem } from "@/types/game";
import { InteractiveMap } from "./InteractiveMap";
import { Pin, Search, Check } from "lucide-react";

interface EvidenceViewerProps {
  evidence: EvidenceItem;
  onPinClue: (evidenceId: string, evidenceTitle: string, excerpt: string) => void;
}

export function EvidenceViewer({ evidence, onPinClue }: EvidenceViewerProps) {
  const [logFilter, setLogFilter] = useState<string>("ALL");
  const [pinnedLocal, setPinnedLocal] = useState<Record<string, boolean>>({});

  const handlePin = (key: string, excerpt: string) => {
    onPinClue(evidence.id, evidence.title, excerpt);
    setPinnedLocal((prev) => ({ ...prev, [key]: true }));
  };

  const uniqueLogNames = evidence.accessLogs
    ? Array.from(new Set(evidence.accessLogs.map((r) => r.name)))
    : [];

  const filteredLogs = evidence.accessLogs
    ? logFilter === "ALL"
      ? evidence.accessLogs
      : evidence.accessLogs.filter((r) => r.name === logFilter)
    : [];

  return (
    <div className="space-y-4">
      {/* Header Metadata */}
      {evidence.metadata && evidence.metadata.length > 0 && (
        <div className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-3 text-xs space-y-1.5">
          {evidence.metadata.map((m, idx) => (
            <div key={idx} className="flex justify-between gap-3">
              <span className="shrink-0 text-zinc-400">{m.label}:</span>
              <span className="text-right font-semibold text-zinc-100">
                {m.value}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Paragraphs (Incident Report, Director Email, Forensic Report) */}
      {evidence.paragraphs && (
        <div className="space-y-2.5">
          {evidence.paragraphs.map((p, idx) => {
            const key = `p-${idx}`;
            return (
              <div
                key={idx}
                className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-3.5 text-sm leading-relaxed text-zinc-200"
              >
                <p>{p}</p>
                <div className="mt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={() => handlePin(key, p.slice(0, 220))}
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition active:scale-95 ${
                      pinnedLocal[key]
                        ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                        : "border-zinc-700 bg-zinc-950 text-zinc-300 hover:border-amber-500/40 hover:text-amber-300"
                    }`}
                  >
                    {pinnedLocal[key] ? (
                      <>
                        <Check className="h-3 w-3" /> Disematkan
                      </>
                    ) : (
                      <>
                        <Pin className="h-3 w-3" /> Sematkan ke Papan Tim
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Interview Transcript */}
      {evidence.interview && (
        <div className="space-y-2.5">
          {evidence.interview.map((line) => {
            const isDetective = line.speaker.toLowerCase().includes("detektif");
            const key = `iv-${line.id}`;
            return (
              <div
                key={line.id}
                className={`rounded-xl border p-3 text-sm ${
                  isDetective
                    ? "border-zinc-800/80 bg-zinc-950/60 text-zinc-400"
                    : "border-zinc-700/80 bg-zinc-900/90 text-zinc-100"
                }`}
              >
                <div className="mb-1 flex items-center justify-between gap-2">
                  <span
                    className={`text-[11px] font-bold uppercase tracking-wider ${
                      isDetective ? "text-sky-400" : "text-amber-300"
                    }`}
                  >
                    {line.speaker}
                  </span>
                  {!isDetective && (
                    <button
                      type="button"
                      onClick={() =>
                        handlePin(key, `${line.speaker}: "${line.text}"`)
                      }
                      className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10px] font-semibold ${
                        pinnedLocal[key]
                          ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                          : "border-zinc-700 bg-zinc-950 text-zinc-400 hover:text-amber-300"
                      }`}
                    >
                      {pinnedLocal[key] ? (
                        <>
                          <Check className="h-2.5 w-2.5" /> Terpin
                        </>
                      ) : (
                        <>
                          <Pin className="h-2.5 w-2.5" /> Pin Kutipan
                        </>
                      )}
                    </button>
                  )}
                </div>
                <p className="leading-relaxed">{line.text}</p>
              </div>
            );
          })}
        </div>
      )}

      {/* Interactive Map + Access Logs */}
      {evidence.mapRooms && (
        <InteractiveMap
          rooms={evidence.mapRooms}
          onPinClue={(excerpt) => handlePin(`map-${excerpt.slice(0, 12)}`, excerpt)}
        />
      )}

      {evidence.accessLogs && (
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
              <Search className="h-3.5 w-3.5" /> Log Akses Keycard
            </h4>
            <div className="flex flex-wrap gap-1">
              <button
                type="button"
                onClick={() => setLogFilter("ALL")}
                className={`rounded-md px-2 py-1 text-[10px] font-bold ${
                  logFilter === "ALL"
                    ? "bg-amber-500 text-zinc-950"
                    : "bg-zinc-800 text-zinc-300"
                }`}
              >
                Semua
              </button>
              {uniqueLogNames.map((name) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => setLogFilter(name)}
                  className={`rounded-md px-2 py-1 text-[10px] font-bold ${
                    logFilter === name
                      ? "bg-amber-500 text-zinc-950"
                      : "bg-zinc-800 text-zinc-300"
                  }`}
                >
                  {name.split(" ")[0]}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
            <table className="w-full text-left text-[11px]">
              <thead className="bg-zinc-900 text-zinc-400">
                <tr>
                  <th className="px-2.5 py-2">Masuk</th>
                  <th className="px-2.5 py-2">Pintu</th>
                  <th className="px-2.5 py-2">Nama</th>
                  <th className="px-2.5 py-2">Keluar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/80">
                {filteredLogs.map((row, idx) => {
                  const isCrucial = row.entranceTime >= "19:35";
                  return (
                    <tr
                      key={idx}
                      className={isCrucial ? "bg-amber-500/5 text-zinc-100" : "text-zinc-400"}
                    >
                      <td className="px-2.5 py-2 font-mono font-bold text-amber-300">
                        {row.entranceTime}
                      </td>
                      <td className="px-2.5 py-2">{row.room}</td>
                      <td className="px-2.5 py-2 font-semibold">{row.name}</td>
                      <td className="px-2.5 py-2 font-mono">{row.exitTime}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Diary (Pure Mystery — Sandi angka dipecahkan manual atau lewat Hint!) */}
      {evidence.cipherNote && (
        <div className="space-y-3">
          <div className="rounded-xl border border-amber-900/50 bg-[#1a1612] p-4 font-serif text-sm leading-relaxed text-amber-100/90 shadow-inner">
            <div className="mb-2 text-right font-sans text-xs text-amber-400/80">
              {evidence.cipherNote.date}
            </div>
            <p className="mb-2 font-bold italic">{evidence.cipherNote.salutation}</p>
            <div className="space-y-2">
              {evidence.cipherNote.lines.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
            <p className="mt-3 text-right font-bold italic">
              — {evidence.cipherNote.signature}
            </p>
          </div>

          <div className="rounded-xl border border-amber-500/25 bg-amber-500/5 p-3 text-xs leading-relaxed text-amber-200/90">
            <strong>Tantangan Sandi:</strong> Pecahkan sendiri deretan angka di
            dalam buku harian di atas (Anda bisa menggunakan{" "}
            <em>Alat Dekoder Manual</em> di tab <strong>Catatan</strong>). Jika
            buntu, arti sandinya tersedia di menu{" "}
            <strong>Petunjuk (Hint)</strong> pada tab <strong>Tuduhan</strong>.
          </div>
        </div>
      )}

      {/* Filming Schedule */}
      {evidence.schedule && (
        <div className="space-y-2">
          {evidence.schedule.map((row, idx) => (
            <div
              key={idx}
              className={`rounded-xl border p-3 text-xs ${
                row.cancelled
                  ? "border-red-900/50 bg-red-950/20 text-zinc-400 line-through"
                  : "border-zinc-800 bg-zinc-900/80 text-zinc-200"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold text-amber-300">
                  {row.time}
                </span>
                <span className="rounded bg-zinc-800 px-2 py-0.5 font-semibold text-zinc-200">
                  {row.location}
                </span>
              </div>
              <div className="mt-1 text-sm font-bold">{row.scene}</div>
              <div className="mt-0.5 text-zinc-400">{row.castCrew}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
