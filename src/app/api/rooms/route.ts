import { NextResponse } from "next/server";
import { createRoom } from "@/lib/roomStore";
import { getCaseById } from "@/data/cases";
import { getCurrentUser } from "@/lib/auth";
import { ChallengeModifier, EvidenceMode, PlayMode } from "@/types/game";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const caseId = String(body.caseId ?? "case-01-deceptive-demise");
    const casePack = getCaseById(caseId);

    if (!casePack || !casePack.available) {
      return NextResponse.json(
        { error: "Judul kasus tidak ditemukan atau belum tersedia." },
        { status: 404 }
      );
    }

    const currentUser = await getCurrentUser();

    // Game #1 gratis tanpa login (tetap tersimpan di database); Game #2+ wajib login
    if (casePack.requiresLogin && !currentUser) {
      return NextResponse.json(
        {
          error:
            "Kasus ini memerlukan login akun Detektif. Silakan masuk atau daftar gratis terlebih dahulu.",
          requiresLogin: true,
        },
        { status: 401 }
      );
    }

    const hostName = String(
      body.hostName ?? currentUser?.displayName ?? "Detektif Host"
    );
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
      hostUserId: currentUser?.id ?? null,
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
