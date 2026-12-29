import { CasePack } from "@/types/game";
import { deceptiveDemiseCase } from "./deceptive-demise";
import { amplopDiMejaMakanCase } from "./amplop-di-meja-makan";
import { suratPerpisahanKamar204Case } from "./surat-perpisahan-kamar-204";
import { kunciDiBalikTaplakRendaCase } from "./kunci-di-balik-taplak-renda";
import { bungkamDiBalikLoker12Case } from "./bungkam-di-balik-loker-12";
import { drafTerakhirLantai14Case } from "./draf-terakhir-lantai-14";

const comingSoonCases: CasePack[] = [
  {
    id: "case-02-fatal-ruse",
    slug: "fatal-ruse",
    title: "Tipu Muslihat Maut (Segera Hadir)",
    originalTitle: "Case #2 — Medium Challenge",
    tagline:
      "5 tersangka, 16 bukti, dan 4 objektif bertingkat. Konspirasi keuangan yang berujung pembunuhan di gala amal.",
    genre: "Murder Mystery",
    difficulty: "medium",
    difficultyLabel: "Detective (Medium)",
    estimatedMinutes: 50,
    minPlayers: 2,
    maxPlayers: 6,
    requiresLogin: true,
    available: false,
    comingSoonNote: "Wajib Login • Slot siap diisi via Case Pack",
    coverGradient: "from-sky-950 via-zinc-900 to-indigo-950",
    briefing: {
      caseNumber: "KASUS #002",
      headline: "Segera Hadir",
      intro: "",
      victimName: "",
      victimInfo: "",
      location: "",
      timeOfIncident: "",
    },
    roles: [],
    suspects: [],
    evidence: [],
    objectives: [],
    debrief: { killerName: "", summary: "", timeline: [], keyDeductions: [] },
  },
  {
    id: "case-03-cyber-breach",
    slug: "cyber-breach",
    title: "Jejak Digital Terakhir (Segera Hadir)",
    originalTitle: "Case #3 — Hard Challenge",
    tagline:
      "Investigasi forensik digital: bedah log chat, transaksi kripto, dan sandi berlapis untuk mengungkap dalang sabotase.",
    genre: "Cyber Forensics",
    difficulty: "hard",
    difficultyLabel: "Inspector (Hard)",
    estimatedMinutes: 85,
    minPlayers: 2,
    maxPlayers: 6,
    requiresLogin: true,
    available: false,
    comingSoonNote: "Wajib Login • Modul Chat HP & Transaksi",
    coverGradient: "from-emerald-950 via-zinc-900 to-teal-950",
    briefing: {
      caseNumber: "KASUS #003",
      headline: "Segera Hadir",
      intro: "",
      victimName: "",
      victimInfo: "",
      location: "",
      timeOfIncident: "",
    },
    roles: [],
    suspects: [],
    evidence: [],
    objectives: [],
    debrief: { killerName: "", summary: "", timeline: [], keyDeductions: [] },
  },
  {
    id: "case-04-mastermind-vault",
    slug: "mastermind-vault",
    title: "Sindikat Brankas Tengah Malam (Segera Hadir)",
    originalTitle: "Case #4 — Expert Challenge",
    tagline:
      "6+ tersangka, 2 pelaku tersembunyi, dan varian Pengkhianat di dalam tim detektif Anda sendiri.",
    genre: "Heist Puzzle",
    difficulty: "expert",
    difficultyLabel: "Mastermind (Expert)",
    estimatedMinutes: 120,
    minPlayers: 3,
    maxPlayers: 8,
    requiresLogin: true,
    available: false,
    comingSoonNote: "Wajib Login • 6 fase bercabang & Traitor Variant",
    coverGradient: "from-purple-950 via-zinc-900 to-rose-950",
    briefing: {
      caseNumber: "KASUS #004",
      headline: "Segera Hadir",
      intro: "",
      victimName: "",
      victimInfo: "",
      location: "",
      timeOfIncident: "",
    },
    roles: [],
    suspects: [],
    evidence: [],
    objectives: [],
    debrief: { killerName: "", summary: "", timeline: [], keyDeductions: [] },
  },
];

export const ALL_CASES: CasePack[] = [
  deceptiveDemiseCase,
  amplopDiMejaMakanCase,
  suratPerpisahanKamar204Case,
  kunciDiBalikTaplakRendaCase,
  bungkamDiBalikLoker12Case,
  drafTerakhirLantai14Case,
  ...comingSoonCases,
];

export function getCaseById(caseId: string): CasePack | undefined {
  return ALL_CASES.find((c) => c.id === caseId);
}
