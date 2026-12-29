import { NextResponse } from "next/server";
import {
  checkRateLimit,
  registerUser,
  setSessionCookie,
} from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const ip = request.headers.get("x-forwarded-for") ?? "local";
    if (!checkRateLimit(`reg:${ip}`, 10)) {
      return NextResponse.json(
        { error: "Terlalu banyak percobaan registrasi. Coba lagi nanti." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const user = await registerUser({
      email: String(body.email ?? ""),
      phone: String(body.phone ?? ""),
      password: String(body.password ?? ""),
      displayName: String(body.displayName ?? ""),
    });

    await setSessionCookie(user);
    return NextResponse.json({ user }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Registrasi gagal.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
