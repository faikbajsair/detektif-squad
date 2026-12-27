import { CasePack } from "@/types/game";
import { deceptiveDemiseCase } from "./deceptive-demise";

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
    available: false,
    comingSoonNote: "Slot siap diisi melalui Case Pack JSON / CMS",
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
    available: false,
    comingSoonNote: "Mendukung modul Chat HP & Transaksi",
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
    available: false,
    comingSoonNote: "Mendukung 6 fase bercabang & Traitor Variant",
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

export const ALL_CASES: CasePack[] = [deceptiveDemiseCase, ...comingSoonCases];

export function getCaseById(caseId: string): CasePack | undefined {
  return ALL_CASES.find((c) => c.id === caseId);
}
