"use client";

import { useState } from "react";
import { KeyRound, Sparkles } from "lucide-react";

interface CipherDecoderProps {
  presets?: { code: string; hintLabel: string }[];
}

function decodeA1Z26(input: string): string {
  return input
    .trim()
    .split(/[\s,-]+/)
    .filter(Boolean)
    .map((token) => {
      const n = Number(token);
      if (!Number.isInteger(n) || n < 1 || n > 26) return "?";
      return String.fromCharCode(64 + n);
    })
    .join("");
}

export function CipherDecoder({ presets }: CipherDecoderProps) {
  const [input, setInput] = useState(presets?.[0]?.code ?? "16 15 9 19 15 14");
  const [showTable, setShowTable] = useState(false);

  const decoded = input.trim() ? decodeA1Z26(input) : "";

  return (
    <div className="rounded-xl border border-amber-500/30 bg-zinc-950/90 p-3.5 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <KeyRound className="h-4 w-4 text-amber-400" />
          <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300">
            Alat Dekoder Sandi Angka (A1Z26)
          </h4>
        </div>
        <button
          type="button"
          onClick={() => setShowTable((v) => !v)}
          className="text-[11px] font-medium text-amber-400 underline underline-offset-2"
        >
          {showTable ? "Tutup Tabel" : "Lihat Tabel A=1"}
        </button>
      </div>

      {presets && presets.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {presets.map((p) => (
            <button
              key={p.code}
              type="button"
              onClick={() => setInput(p.code)}
              className="rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-[11px] text-zinc-200 hover:border-amber-500/50 active:scale-95"
            >
              Isi: <span className="font-mono text-amber-300">{p.code}</span>
            </button>
          ))}
        </div>
      )}

      <div>
        <label className="mb-1 block text-[11px] text-zinc-400">
          Masukkan deretan angka (pisahkan spasi):
        </label>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Contoh: 16 15 9 19 15 14"
          className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 font-mono text-sm text-zinc-100 outline-none focus:border-amber-400"
        />
      </div>

      <div className="flex items-center justify-between rounded-lg border border-emerald-500/30 bg-emerald-950/30 px-3 py-2.5">
        <span className="inline-flex items-center gap-1.5 text-xs text-emerald-300">
          <Sparkles className="h-3.5 w-3.5" /> Hasil Terjemahan:
        </span>
        <span className="font-mono text-base font-extrabold tracking-widest text-emerald-200">
          {decoded || "—"}
        </span>
      </div>

      {showTable && (
        <div className="grid grid-cols-6 gap-1 rounded-lg border border-zinc-800 bg-zinc-900/70 p-2 font-mono text-[10px]">
          {Array.from({ length: 26 }, (_, i) => (
            <div
              key={i}
              className="flex items-center justify-between rounded bg-zinc-950 px-1.5 py-1 text-zinc-300"
            >
              <span className="font-bold text-amber-400">
                {String.fromCharCode(65 + i)}
              </span>
              <span>{i + 1}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
