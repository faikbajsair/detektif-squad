import { NextResponse } from "next/server";
import { fetchLeaderboard } from "@/lib/sheetsSync";

export const dynamic = "force-dynamic";

export async function GET() {
  const result = await fetchLeaderboard();
  return NextResponse.json(result, { status: 200 });
}
