"use client";

import { useState, useRef, useEffect } from "react";
import { EvidenceItem } from "@/types/game";
import { InteractiveMap } from "./InteractiveMap";
import { playPinSfx } from "@/lib/sfx";
import {
  Pin,
  Search,
  Check,
  CheckCheck,
  Play,
  Square,
  Mic,
  MapPin,
  Heart,
  ZoomIn,
  X,
  Wifi,
  BatteryCharging,
  FileWarning,
  ReceiptText,
} from "lucide-react";

interface EvidenceViewerProps {
  evidence: EvidenceItem;
  onPinClue: (evidenceId: string, evidenceTitle: string, excerpt: string) => void;
}

export function EvidenceViewer({ evidence, onPinClue }: EvidenceViewerProps) {
  const [logFilter, setLogFilter] = useState<string>("ALL");
  const [pinnedLocal, setPinnedLocal] = useState<Record<string, boolean>>({});
  const [zoomOpen, setZoomOpen] = useState(false);
  const [playingVn, setPlayingVn] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [evidence.id]);

  const handlePin = (key: string, excerpt: string) => {
    playPinSfx();
    onPinClue(evidence.id, evidence.title, excerpt);
    setPinnedLocal((prev) => ({ ...prev, [key]: true }));
  };

  const toggleVoiceNote = () => {
    const vn = evidence.voiceNote;
    if (!vn) return;

    if (playingVn) {
      audioRef.current?.pause();
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      setPlayingVn(false);
      return;
    }

    if (vn.audioUrl) {
      const audio = new Audio(vn.audioUrl);
      audioRef.current = audio;
      audio.onended = () => setPlayingVn(false);
      audio.onerror = () => setPlayingVn(false);
      audio.play().catch(() => setPlayingVn(false));
      setPlayingVn(true);
      return;
    }

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(vn.transcript);
      utter.lang = "id-ID";
      utter.rate = 0.96;
      utter.onend = () => setPlayingVn(false);
      utter.onerror = () => setPlayingVn(false);
      setPlayingVn(true);
      window.speechSynthesis.speak(utter);
    }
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
      {/* Polaroid Evidence Photo (Optional, Zoomable) */}
      {evidence.imageUrl && (
        <div className="rounded-xl border border-zinc-700 bg-zinc-900 p-2.5 shadow-xl">
          <button
            type="button"
            onClick={() => setZoomOpen(true)}
            className="group relative block w-full overflow-hidden rounded-lg"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={evidence.imageUrl}
              alt={evidence.imageCaption ?? evidence.title}
              className="h-44 w-full object-cover transition duration-300 group-hover:scale-105"
            />
            <span className="absolute left-2.5 top-2.5 -rotate-3 rounded border-2 border-red-500/80 bg-red-950/80 px-2 py-0.5 text-[10px] font-black uppercase tracking-widest text-red-300 shadow">
              EVIDENCE
            </span>
            <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-lg bg-black/70 px-2 py-1 text-[10px] font-bold text-white backdrop-blur-sm">
              <ZoomIn className="h-3 w-3 text-amber-400" /> Perbesar
            </span>
          </button>
          {evidence.imageCaption && (
            <p className="mt-2 px-1 text-center font-mono text-[11px] text-zinc-400">
              {evidence.imageCaption}
            </p>
          )}
        </div>
      )}

      {/* Zoom Lightbox Modal */}
      {zoomOpen && evidence.imageUrl && (
        <div
          onClick={() => setZoomOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            className="absolute right-4 top-4 rounded-full bg-zinc-800 p-2 text-white"
          >
            <X className="h-5 w-5" />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={evidence.imageUrl}
            alt={evidence.title}
            className="max-h-[85dvh] max-w-full rounded-xl border border-zinc-700 object-contain"
          />
        </div>
      )}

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

      {/* Diegetic Realistic Smartphone Frame + WhatsApp Chat UI */}
      {evidence.whatsappChat && (
        <div className="overflow-hidden rounded-[26px] border-[3px] border-zinc-700 bg-[#0b141a] shadow-2xl ring-1 ring-white/10">
          {/* Realistic Smartphone Status Bar */}
          <div className="flex items-center justify-between bg-black/90 px-4 py-1.5 text-[10px] font-semibold text-zinc-300">
            <span className="font-mono">
              {evidence.whatsappChat.messages[0]?.time ?? "20:15"}
            </span>
            <div className="h-3 w-16 rounded-full bg-zinc-900 ring-1 ring-zinc-800" />
            <div className="flex items-center gap-1.5 text-zinc-300">
              <Wifi className="h-3 w-3" />
              <span className="text-[9px]">5G</span>
              <BatteryCharging className="h-3.5 w-3.5 text-emerald-400" />
            </div>
          </div>

          <div className="flex items-center justify-between bg-[#1f2c34] px-3.5 py-2.5">
            <div>
              <div className="text-xs font-bold text-white">
                {evidence.whatsappChat.chatTitle}
              </div>
              {evidence.whatsappChat.subtitle && (
                <div className="text-[10px] text-emerald-300/80">
                  {evidence.whatsappChat.subtitle}
                </div>
              )}
            </div>
            <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[9px] font-bold uppercase text-emerald-300">
              WhatsApp Log
            </span>
          </div>
          <div className="space-y-2.5 p-3">
            {evidence.whatsappChat.messages.map((m) => {
              const key = `wa-${m.id}`;
              return (
                <div
                  key={m.id}
                  className={`max-w-[88%] rounded-2xl px-3 py-2 text-xs shadow ${
                    m.isMine
                      ? "ml-auto rounded-br-sm bg-[#005c4b] text-emerald-50"
                      : "mr-auto rounded-bl-sm bg-[#202c33] text-zinc-100"
                  }`}
                >
                  {!m.isMine && (
                    <div className="mb-0.5 text-[10px] font-bold text-amber-300">
                      {m.sender}
                    </div>
                  )}
                  <p className="leading-relaxed">{m.text}</p>
                  <div className="mt-1.5 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        handlePin(key, `[WA ${m.sender} ${m.time}] "${m.text}"`)
                      }
                      className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[9px] font-bold ${
                        pinnedLocal[key]
                          ? "bg-emerald-400/20 text-emerald-200"
                          : "bg-black/25 text-zinc-300 hover:text-amber-300"
                      }`}
                    >
                      {pinnedLocal[key] ? (
                        <>
                          <Check className="h-2.5 w-2.5" /> Terpin
                        </>
                      ) : (
                        <>
                          <Pin className="h-2.5 w-2.5" /> Pin
                        </>
                      )}
                    </button>
                    <span className="inline-flex items-center gap-0.5 font-mono text-[10px] text-zinc-400">
                      {m.time}
                      {m.isMine && (
                        <CheckCheck className="h-3 w-3 text-sky-400" />
                      )}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Diegetic Realistic Smartphone Frame + Social Media Post Card */}
      {evidence.socialPost && (
        <div className="overflow-hidden rounded-[26px] border-[3px] border-zinc-700 bg-zinc-950 shadow-2xl ring-1 ring-white/10">
          <div className="flex items-center justify-between bg-black px-4 py-1.5 text-[10px] font-semibold text-zinc-300">
            <span className="font-mono">{evidence.socialPost.time.slice(0, 5)}</span>
            <div className="h-3 w-16 rounded-full bg-zinc-900 ring-1 ring-zinc-800" />
            <div className="flex items-center gap-1.5 text-zinc-300">
              <Wifi className="h-3 w-3" />
              <BatteryCharging className="h-3.5 w-3.5 text-emerald-400" />
            </div>
          </div>
          <div className="flex items-center justify-between border-b border-zinc-800 px-3.5 py-2.5">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-[11px] font-black text-white">
                {evidence.socialPost.displayName.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <div className="text-xs font-bold text-white">
                  {evidence.socialPost.handle}
                </div>
                {evidence.socialPost.location && (
                  <div className="inline-flex items-center gap-0.5 text-[10px] text-zinc-400">
                    <MapPin className="h-2.5 w-2.5 text-rose-400" />
                    {evidence.socialPost.location}
                  </div>
                )}
              </div>
            </div>
            <span className="rounded-full border border-zinc-700 bg-zinc-900 px-2 py-0.5 text-[9px] font-bold uppercase text-zinc-300">
              {evidence.socialPost.platform} • {evidence.socialPost.time}
            </span>
          </div>

          {evidence.socialPost.visualNote && (
            <div className="border-b border-zinc-800 bg-gradient-to-br from-zinc-900 to-zinc-950 p-4 text-xs italic leading-relaxed text-zinc-300">
              <span className="mb-1 block font-sans text-[10px] font-bold uppercase not-italic tracking-wider text-amber-400">
                Deskripsi Visual Arsip Medsos:
              </span>
              {evidence.socialPost.visualNote}
            </div>
          )}

          <div className="p-3.5 text-xs">
            <p className="leading-relaxed text-zinc-100">
              <strong className="mr-1.5 text-white">
                {evidence.socialPost.handle}
              </strong>
              {evidence.socialPost.caption}
            </p>
            <div className="mt-3 flex items-center justify-between border-t border-zinc-800/80 pt-2.5">
              <span className="inline-flex items-center gap-1 text-[11px] text-zinc-400">
                <Heart className="h-3.5 w-3.5 text-rose-400" />
                {evidence.socialPost.likes ?? "Arsip Tersimpan"}
              </span>
              <button
                type="button"
                onClick={() =>
                  handlePin(
                    "social-post",
                    `[${evidence.socialPost!.platform.toUpperCase()} ${evidence.socialPost!.handle} ${evidence.socialPost!.time}] ${evidence.socialPost!.visualNote ?? evidence.socialPost!.caption}`
                  )
                }
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[10px] font-bold ${
                  pinnedLocal["social-post"]
                    ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                    : "border-zinc-700 bg-zinc-900 text-zinc-300 hover:text-amber-300"
                }`}
              >
                {pinnedLocal["social-post"] ? (
                  <>
                    <Check className="h-3 w-3" /> Disematkan
                  </>
                ) : (
                  <>
                    <Pin className="h-3 w-3" /> Pin Postingan
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Voice Note Player */}
      {evidence.voiceNote && (
        <div className="rounded-2xl border border-amber-500/30 bg-[#121a20] p-4 shadow-lg space-y-3">
          <div className="flex items-center justify-between text-[11px]">
            <span className="inline-flex items-center gap-1.5 font-bold text-amber-300">
              <Mic className="h-3.5 w-3.5" /> {evidence.voiceNote.senderLabel}
            </span>
            <span className="font-mono text-zinc-400">
              {evidence.voiceNote.time}
            </span>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-950/90 p-3">
            <button
              type="button"
              onClick={toggleVoiceNote}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-amber-500 text-zinc-950 shadow-md shadow-amber-500/20 active:scale-95"
            >
              {playingVn ? (
                <Square className="h-4 w-4 fill-current" />
              ) : (
                <Play className="h-4 w-4 fill-current translate-x-0.5" />
              )}
            </button>

            <div className="flex-1">
              <div className="flex h-7 items-end gap-1">
                {[35, 65, 90, 50, 80, 40, 95, 70, 55, 85, 45, 75, 60, 88, 38, 68].map(
                  (h, i) => (
                    <span
                      key={i}
                      style={{ height: `${h}%` }}
                      className={`w-1.5 rounded-full transition-all ${
                        playingVn
                          ? "bg-amber-400 animate-pulse"
                          : "bg-zinc-700"
                      }`}
                    />
                  )
                )}
              </div>
              <div className="mt-1 flex justify-between font-mono text-[10px] text-zinc-400">
                <span>{evidence.voiceNote.fileName}</span>
                <span>{evidence.voiceNote.durationLabel}</span>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-900/80 p-3 text-xs leading-relaxed text-zinc-200">
            <div className="mb-1 text-[10px] font-bold uppercase tracking-wider text-zinc-400">
              Transkrip Audio:
            </div>
            <p className="italic">&ldquo;{evidence.voiceNote.transcript}&rdquo;</p>
            <div className="mt-2 flex justify-end">
              <button
                type="button"
                onClick={() =>
                  handlePin(
                    "vn-pin",
                    `[Voice Note ${evidence.voiceNote!.senderLabel}] "${evidence.voiceNote!.transcript}"`
                  )
                }
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[10px] font-bold ${
                  pinnedLocal["vn-pin"]
                    ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                    : "border-zinc-700 bg-zinc-950 text-zinc-300 hover:text-amber-300"
                }`}
              >
                {pinnedLocal["vn-pin"] ? (
                  <>
                    <Check className="h-3 w-3" /> Disematkan
                  </>
                ) : (
                  <>
                    <Pin className="h-3 w-3" /> Sematkan Transkrip
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Realistic Physical Thermal Receipt / Kuitansi / Ticket */}
      {evidence.physicalReceipt && (
        <div className="relative mx-auto max-w-sm overflow-hidden rounded-sm border border-stone-300/80 bg-[#f6f1e7] p-4 font-mono text-zinc-900 shadow-2xl">
          <div className="flex items-start justify-between border-b-2 border-dashed border-stone-400 pb-2.5">
            <div>
              <div className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-stone-500">
                <ReceiptText className="h-3 w-3" /> {evidence.physicalReceipt.receiptType}
              </div>
              <div className="mt-0.5 text-sm font-black uppercase tracking-tight text-zinc-900">
                {evidence.physicalReceipt.merchantName}
              </div>
              <div className="text-[11px] font-semibold text-stone-600">
                {evidence.physicalReceipt.dateTime}
              </div>
            </div>
            {evidence.physicalReceipt.stampText && (
              <span className="-rotate-6 rounded border-2 border-red-700/80 px-2 py-0.5 text-[10px] font-black uppercase tracking-widest text-red-700">
                {evidence.physicalReceipt.stampText}
              </span>
            )}
          </div>

          <div className="my-3 space-y-1.5 text-xs">
            {evidence.physicalReceipt.items.map((item, idx) => (
              <div key={idx} className="flex justify-between gap-2">
                <span className="text-stone-700">{item.label}</span>
                <span className="text-right font-bold text-zinc-950">
                  {item.value}
                </span>
              </div>
            ))}
          </div>

          {evidence.physicalReceipt.footerNote && (
            <div className="border-t-2 border-dashed border-stone-400 pt-2 text-[11px] font-semibold text-stone-700">
              {evidence.physicalReceipt.footerNote}
            </div>
          )}

          <div className="mt-3 flex justify-end">
            <button
              type="button"
              onClick={() =>
                handlePin(
                  "receipt-pin",
                  `[Bukti Struk: ${evidence.physicalReceipt!.merchantName} — ${evidence.physicalReceipt!.dateTime}] ${evidence.physicalReceipt!.footerNote ?? evidence.physicalReceipt!.items.map((i) => `${i.label}: ${i.value}`).join(", ")}`
                )
              }
              className={`inline-flex items-center gap-1 rounded border px-2 py-1 font-sans text-[10px] font-bold ${
                pinnedLocal["receipt-pin"]
                  ? "border-emerald-700 bg-emerald-700 text-white"
                  : "border-zinc-800 bg-zinc-900 text-amber-300"
              }`}
            >
              {pinnedLocal["receipt-pin"] ? (
                <>
                  <Check className="h-3 w-3" /> Disematkan
                </>
              ) : (
                <>
                  <Pin className="h-3 w-3" /> Pin Nota Ini
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Realistic Handwritten Letter / Torn Notebook Page */}
      {evidence.handwrittenDoc && (
        <div
          className="relative overflow-hidden rounded-xl border border-amber-900/40 bg-[#f5ecd9] p-4 text-stone-900 shadow-2xl"
          style={{
            backgroundImage:
              "repeating-linear-gradient(transparent, transparent 27px, rgba(59,130,246,0.18) 28px)",
          }}
        >
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 border-b border-red-400/40 pb-2">
            <div>
              <div className="text-[10px] font-black uppercase tracking-widest text-stone-500">
                {evidence.handwrittenDoc.paperTitle}
              </div>
              <div className="font-mono text-xs font-bold text-stone-700">
                {evidence.handwrittenDoc.dateLabel}
              </div>
            </div>
            {evidence.handwrittenDoc.forensicTag && (
              <span className="inline-flex items-center gap-1 rounded border border-red-700/70 bg-red-100/80 px-2 py-0.5 text-[10px] font-extrabold text-red-800">
                <FileWarning className="h-3 w-3" />
                {evidence.handwrittenDoc.forensicTag}
              </span>
            )}
          </div>

          <div className="space-y-2.5 py-1 font-serif text-[14px] italic leading-7 text-stone-900">
            {evidence.handwrittenDoc.lines.map((line, idx) => (
              <p key={idx}>{line}</p>
            ))}
          </div>

          {evidence.handwrittenDoc.signature && (
            <div className="mt-2 text-right font-serif text-sm font-bold italic text-stone-800">
              — {evidence.handwrittenDoc.signature}
            </div>
          )}

          <div className="mt-3 flex justify-end">
            <button
              type="button"
              onClick={() =>
                handlePin(
                  "handwritten-pin",
                  `[${evidence.handwrittenDoc!.paperTitle} (${evidence.handwrittenDoc!.dateLabel})] ${evidence.handwrittenDoc!.lines[0]}`
                )
              }
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 font-sans text-[10px] font-bold ${
                pinnedLocal["handwritten-pin"]
                  ? "border-emerald-700 bg-emerald-700 text-white"
                  : "border-stone-800 bg-stone-900 text-amber-300"
              }`}
            >
              {pinnedLocal["handwritten-pin"] ? (
                <>
                  <Check className="h-3 w-3" /> Disematkan
                </>
              ) : (
                <>
                  <Pin className="h-3 w-3" /> Pin Berkas Tulis Tangan
                </>
              )}
            </button>
          </div>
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
              <Search className="h-3.5 w-3.5" /> Log Akses Keycard / Jaringan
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
                  <th className="px-2.5 py-2">Waktu</th>
                  <th className="px-2.5 py-2">Lokasi / Aksi</th>
                  <th className="px-2.5 py-2">Subjek</th>
                  <th className="px-2.5 py-2">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/80">
                {filteredLogs.map((row, idx) => {
                  const isCrucial = row.entranceTime >= "19:30";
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

      {/* Filming Schedule / Digital Receipt & Transit Log */}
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
