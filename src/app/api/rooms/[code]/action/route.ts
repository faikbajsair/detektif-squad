import { NextResponse } from "next/server";
import { applyRoomAction, RoomActionPayload } from "@/lib/roomStore";
import { getCaseById } from "@/data/cases";
import { sanitizeCaseForClient } from "@/lib/caseSecurity";

export async function POST(
  request: Request,
  context: { params: Promise<{ code: string }> }
) {
  try {
    const { code } = await context.params;
    const payload = (await request.json()) as RoomActionPayload;
    const room = await applyRoomAction(code, payload);
    const rawCase = getCaseById(room.caseId);
    const casePack = rawCase
      ? sanitizeCaseForClient(rawCase, room.currentPhase, room.status === "solved")
      : null;
    return NextResponse.json({ room, casePack }, { status: 200 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Aksi gagal diproses.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
