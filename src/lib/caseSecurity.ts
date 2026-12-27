import { CasePack } from "@/types/game";

/**
 * Menghapus kunci jawaban, bukti fase yang belum terbuka, dan debrief
 * sebelum data dikirim ke browser pemain (Anti-Cheat / Anti-Spoiler di DevTools).
 */
export function sanitizeCaseForClient(
  casePack: CasePack,
  currentPhase: number,
  isSolved: boolean
): CasePack {
  return {
    ...casePack,
    evidence: casePack.evidence.filter(
      (ev) => isSolved || ev.phase <= currentPhase
    ),
    objectives: casePack.objectives.map((obj) => ({
      ...obj,
      // Hapus jawaban benar dari payload client
      correctSuspectIds: undefined,
      correctKillerId: undefined,
      validReasonIds: undefined,
    })),
    debrief: isSolved
      ? casePack.debrief
      : {
          killerName: "RAHASIA",
          summary: "",
          timeline: [],
          keyDeductions: [],
        },
  };
}
