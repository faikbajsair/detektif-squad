"use client";

let audioCtx: AudioContext | null = null;
let sfxMuted = false;

export function isSfxMuted(): boolean {
  return sfxMuted;
}

export function setSfxMuted(muted: boolean): void {
  sfxMuted = muted;
}

function getContext(): AudioContext | null {
  if (typeof window === "undefined" || sfxMuted) return null;
  if (!audioCtx) {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctx) return null;
    audioCtx = new Ctx();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = "sine",
  volume = 0.08,
  delay = 0
) {
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

/** Bunyi klik stempel halus saat menyematkan (Pin) bukti */
export function playPinSfx(): void {
  playTone(520, 0.06, "triangle", 0.07, 0);
  playTone(780, 0.08, "sine", 0.06, 0.04);
}

/** Bunyi alert dramatis saat Fase baru terbuka */
export function playPhaseUnlockSfx(): void {
  playTone(220, 0.25, "triangle", 0.09, 0);
  playTone(330, 0.25, "triangle", 0.08, 0.12);
  playTone(440, 0.45, "sine", 0.09, 0.24);
}

/** Bunyi buzzer halus saat tuduhan belum tepat */
export function playErrorSfx(): void {
  playTone(185, 0.18, "sawtooth", 0.05, 0);
  playTone(145, 0.24, "sawtooth", 0.05, 0.14);
}

/** Bunyi fanfare noir saat kasus terpecahkan */
export function playVictorySfx(): void {
  playTone(261.6, 0.2, "triangle", 0.08, 0);
  playTone(329.6, 0.2, "triangle", 0.08, 0.12);
  playTone(392.0, 0.25, "triangle", 0.08, 0.24);
  playTone(523.2, 0.55, "sine", 0.1, 0.36);
}
