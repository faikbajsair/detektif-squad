import { NextResponse } from "next/server";
import {
  authenticateUser,
  checkRateLimit,
  setSessionCookie,
} from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const ip = request.headers.get("x-forwarded-for") ?? "local";
    if (!checkRateLimit(`login:${ip}`, 10)) {
      return NextResponse.json(
        { error: "Terlalu banyak percobaan login. Tunggu 15 menit." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const user = await authenticateUser({
      email: String(body.email ?? ""),
      password: String(body.password ?? ""),
    });

    await setSessionCookie(user);
    return NextResponse.json({ user }, { status: 200 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Login gagal.";
    return NextResponse.json({ error: message }, { status: 401 });
  }
}
