import { createClient, SupabaseClient } from "@supabase/supabase-js";

let browserClient: SupabaseClient | null = null;
let serverAdminClient: SupabaseClient | null = null;

/** Cek apakah Supabase dikonfigurasi untuk Realtime di browser */
export function isSupabaseClientConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

/** Cek apakah Supabase Server Admin (Service Role) dikonfigurasi untuk menulis ke DB */
export function isSupabaseServerConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.SUPABASE_SERVICE_ROLE_KEY
  );
}

/**
 * Client browser (hanya menggunakan ANON KEY — aman untuk publik,
 * hanya punya izin SELECT pada game_rooms untuk langganan Realtime WebSocket).
 */
export function getSupabaseBrowserClient(): SupabaseClient | null {
  if (!isSupabaseClientConfigured()) return null;
  if (!browserClient) {
    browserClient = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        auth: { persistSession: false },
        realtime: { params: { eventsPerSecond: 10 } },
      }
    );
  }
  return browserClient;
}

/**
 * Client khusus server (menggunakan SERVICE ROLE KEY — TIDAK PERNAH dikirim ke browser).
 * Digunakan oleh API Route Next.js untuk Auth (detektif_users) dan mutasi Room yang tervalidasi (game_rooms).
 */
export function getSupabaseServerClient(): SupabaseClient | null {
  if (!isSupabaseServerConfigured()) return null;
  if (!serverAdminClient) {
    serverAdminClient = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
      {
        auth: { persistSession: false, autoRefreshToken: false },
      }
    );
  }
  return serverAdminClient;
}
