import { NextResponse } from "next/server";
import { getRoom, joinRoom } from "@/lib/roomStore";
import { getCaseById } from "@/data/cases";
import { sanitizeCaseForClient } from "@/lib/caseSecurity";

export async function GET(
  _request: Request,
  context: { params: Promise<{ code: string }> }
) {
  const { code } = await context.params;
  const room = await getRoom(code);
  if (!room) {
    return NextResponse.json(
      { error: "Room tidak ditemukan." },
      { status: 404 }
    );
  }
  const rawCase = getCaseById(room.caseId);
  const casePack = rawCase
    ? sanitizeCaseForClient(rawCase, room.currentPhase, room.status === "solved")
    : null;
  return NextResponse.json({ room, casePack });
}

export async function POST(
  request: Request,
  context: { params: Promise<{ code: string }> }
) {
  try {
    const { code } = await context.params;
    const body = await request.json();
    const playerName = String(body.playerName ?? "");
    const result = await joinRoom(code, playerName);
    const rawCase = getCaseById(result.room.caseId);
    const casePack = rawCase
      ? sanitizeCaseForClient(
          rawCase,
          result.room.currentPhase,
          result.room.status === "solved"
        )
      : null;
    return NextResponse.json({ ...result, casePack }, { status: 200 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Gagal bergabung ke room.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
