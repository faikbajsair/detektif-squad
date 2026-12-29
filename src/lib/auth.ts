import crypto from "crypto";
import { cookies } from "next/headers";
import { getSupabaseServerClient } from "@/lib/supabase";
import {
  syncUserLoginToSheets,
  syncUserRegistrationToSheets,
} from "@/lib/sheetsSync";

export interface AuthUser {
  id: string;
  email: string;
  phone: string;
  displayName: string;
  passwordHash: string;
  createdAt: number;
}

export interface PublicUser {
  id: string;
  email: string;
  phone?: string;
  displayName: string;
}

// Prefix sah operator seluler Indonesia (Telkomsel, Indosat, XL, Axis, Tri, Smartfren, by.U)
const VALID_ID_PREFIXES =
  /^62(81[1-9]|82[1-3]|83[1-8]|85[1-9]|87[7-8]|88[1-9]|89[5-9])\d{6,9}$/;

/** Normalisasi & validasi ketat nomor HP Indonesia -> format 628xxxxxxxxxx */
export function normalizeAndValidateIndonesianPhone(rawPhone: string): string {
  const digits = rawPhone.replace(/[^\d+]/g, "").trim();
  let normalized = digits;

  if (normalized.startsWith("+62")) {
    normalized = normalized.slice(1);
  } else if (normalized.startsWith("0")) {
    normalized = `62${normalized.slice(1)}`;
  }

  if (!VALID_ID_PREFIXES.test(normalized)) {
    throw new Error(
      "Nomor HP tidak valid. Gunakan nomor seluler Indonesia aktif (contoh: 081234567890)."
    );
  }

  return normalized;
}

const SESSION_COOKIE_NAME = "detektif_session";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 hari

function getAuthSecret(): string {
  return (
    process.env.AUTH_SECRET ||
    "dev-only-local-secret-change-in-vercel-env-32chars"
  );
}

interface AuthStoreGlobal {
  usersByEmail: Map<string, AuthUser>;
  rateLimits: Map<string, { count: number; resetAt: number }>;
}

const globalForAuth = globalThis as unknown as {
  __detektifAuthStore?: AuthStoreGlobal;
};

const authStore: AuthStoreGlobal = globalForAuth.__detektifAuthStore ?? {
  usersByEmail: new Map<string, AuthUser>(),
  rateLimits: new Map<string, { count: number; resetAt: number }>(),
};

globalForAuth.__detektifAuthStore = authStore;

/** Rate limiting sederhana anti brute-force (maks 10 percobaan per 15 menit per key) */
export function checkRateLimit(key: string, maxAttempts = 10): boolean {
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const entry = authStore.rateLimits.get(key);

  if (!entry || entry.resetAt < now) {
    authStore.rateLimits.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }

  if (entry.count >= maxAttempts) {
    return false;
  }

  entry.count += 1;
  return true;
}

/** Hash password menggunakan scrypt + 16-byte random salt */
export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

/** Verifikasi password secara constant-time (tahan timing attack) */
export function verifyPassword(password: string, storedHash: string): boolean {
  const [salt, keyHex] = storedHash.split(":");
  if (!salt || !keyHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const storedBuf = Buffer.from(keyHex, "hex");
  if (derived.length !== storedBuf.length) return false;
  return crypto.timingSafeEqual(derived, storedBuf);
}

function signSessionToken(payload: {
  uid: string;
  email: string;
  name: string;
  exp: number;
}): string {
  const data = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = crypto
    .createHmac("sha256", getAuthSecret())
    .update(data)
    .digest("base64url");
  return `${data}.${sig}`;
}

function verifySessionToken(
  token: string
): { uid: string; email: string; name: string; exp: number } | null {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [data, sig] = parts;

  const expectedSig = crypto
    .createHmac("sha256", getAuthSecret())
    .update(data)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (
    sigBuf.length !== expBuf.length ||
    !crypto.timingSafeEqual(sigBuf, expBuf)
  ) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(data, "base64url").toString("utf8")
    ) as { uid: string; email: string; name: string; exp: number };
    if (!parsed.exp || parsed.exp < Date.now()) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function registerUser(params: {
  email: string;
  phone: string;
  password: string;
  displayName: string;
}): Promise<PublicUser> {
  const normalizedEmail = params.email.trim().toLowerCase();
  const normalizedPhone = normalizeAndValidateIndonesianPhone(params.phone);
  const displayName = params.displayName.trim().slice(0, 28);

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    throw new Error("Format email tidak valid.");
  }
  if (params.password.length < 8) {
    throw new Error("Kata sandi minimal 8 karakter.");
  }
  if (displayName.length < 2) {
    throw new Error("Nama detektif minimal 2 karakter.");
  }

  const user: AuthUser = {
    id: `usr_${crypto.randomBytes(8).toString("hex")}`,
    email: normalizedEmail,
    phone: normalizedPhone,
    displayName,
    passwordHash: hashPassword(params.password),
    createdAt: Date.now(),
  };

  const sb = getSupabaseServerClient();
  if (sb) {
    const { data: existingEmail } = await sb
      .from("detektif_users")
      .select("id")
      .eq("email", normalizedEmail)
      .maybeSingle();

    if (existingEmail) {
      throw new Error("Email sudah terdaftar. Silakan masuk (login).");
    }

    const { data: existingPhone } = await sb
      .from("detektif_users")
      .select("id")
      .eq("phone", normalizedPhone)
      .maybeSingle();

    if (existingPhone) {
      throw new Error("Nomor HP sudah terdaftar pada akun lain.");
    }

    const { error } = await sb.from("detektif_users").insert({
      id: user.id,
      email: user.email,
      phone: user.phone,
      display_name: user.displayName,
      password_hash: user.passwordHash,
      created_at: user.createdAt,
    });
    if (error) {
      throw new Error("Gagal mendaftar akun. Silakan coba lagi.");
    }
  } else {
    if (authStore.usersByEmail.has(normalizedEmail)) {
      throw new Error("Email sudah terdaftar. Silakan masuk (login).");
    }
    const duplicatePhone = Array.from(authStore.usersByEmail.values()).some(
      (u) => u.phone === normalizedPhone
    );
    if (duplicatePhone) {
      throw new Error("Nomor HP sudah terdaftar pada akun lain.");
    }
    authStore.usersByEmail.set(normalizedEmail, user);
  }

  // Sinkronisasi otomatis ke Google Sheets tab "Users" (non-blocking)
  syncUserRegistrationToSheets({
    id: user.id,
    displayName: user.displayName,
    email: user.email,
    phone: user.phone,
    passwordHash: user.passwordHash,
    createdAt: user.createdAt,
  }).catch(() => {});

  return {
    id: user.id,
    email: user.email,
    phone: user.phone,
    displayName: user.displayName,
  };
}

export async function authenticateUser(params: {
  email: string;
  password: string;
}): Promise<PublicUser> {
  const normalizedEmail = params.email.trim().toLowerCase();
  const sb = getSupabaseServerClient();

  let user: AuthUser | undefined;

  if (sb) {
    const { data } = await sb
      .from("detektif_users")
      .select("id, email, phone, display_name, password_hash, created_at")
      .eq("email", normalizedEmail)
      .maybeSingle();

    if (data) {
      user = {
        id: data.id,
        email: data.email,
        phone: data.phone ?? "",
        displayName: data.display_name,
        passwordHash: data.password_hash,
        createdAt: data.created_at,
      };
    }
  } else {
    user = authStore.usersByEmail.get(normalizedEmail);
  }

  if (!user || !verifyPassword(params.password, user.passwordHash)) {
    throw new Error("Email atau kata sandi salah.");
  }

  // Catat waktu login terbaru di Google Sheets tab "Users"
  syncUserLoginToSheets(user.email).catch(() => {});

  return {
    id: user.id,
    email: user.email,
    phone: user.phone,
    displayName: user.displayName,
  };
}

export async function setSessionCookie(user: PublicUser): Promise<void> {
  const token = signSessionToken({
    uid: user.id,
    email: user.email,
    name: user.displayName,
    exp: Date.now() + SESSION_MAX_AGE_SECONDS * 1000,
  });

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: SESSION_MAX_AGE_SECONDS,
    path: "/",
  });
}

export async function clearSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}

export async function getCurrentUser(): Promise<PublicUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  const payload = verifySessionToken(token);
  if (!payload) return null;
  return {
    id: payload.uid,
    email: payload.email,
    displayName: payload.name,
  };
}
