import { NextResponse } from "next/server";
import { createRoom } from "@/lib/roomStore";
import { ChallengeModifier, EvidenceMode, PlayMode } from "@/types/game";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const caseId = String(body.caseId ?? "case-01-deceptive-demise");
    const hostName = String(body.hostName ?? "Detektif Host");
    const playMode: PlayMode =
      body.playMode === "online" ? "online" : "in_person";
    const evidenceMode: EvidenceMode =
      body.evidenceMode === "asymmetric" ? "asymmetric" : "shared";
    const modifiers: ChallengeModifier[] = Array.isArray(body.modifiers)
      ? body.modifiers.filter(
          (m: unknown): m is ChallengeModifier =>
            m === "time_attack" || m === "no_hint"
        )
      : [];

    const result = await createRoom({
      caseId,
      hostName,
      playMode,
      evidenceMode,
      modifiers,
    });

    return NextResponse.json(result, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Gagal membuat room.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
