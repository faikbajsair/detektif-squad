-- ============================================================================
-- DETEKTIF SQUAD — SUPABASE FREE TIER SCHEMA (PostgreSQL + Realtime)
-- Jalankan seluruh script ini di: Supabase Dashboard -> SQL Editor -> New Query
-- ============================================================================

-- 1. Tabel Akun Detektif (Auth dengan scrypt hash + salt dari server Next.js)
create table if not exists public.detektif_users (
  id text primary key,
  email text unique not null,
  phone text unique,
  display_name text not null,
  password_hash text not null,
  created_at bigint not null
);

create index if not exists idx_detektif_users_phone on public.detektif_users (phone);

-- Amankan tabel user: tutup akses publik langsung dari browser (hanya diakses server via Service Role Key)
alter table public.detektif_users enable row level security;

-- 2. Tabel Room Multiplayer (State disimpan dalam JSONB + Realtime aktif)
create table if not exists public.game_rooms (
  code text primary key,
  case_id text not null,
  status text not null default 'lobby',
  state jsonb not null,
  updated_at bigint not null,
  created_at bigint not null
);

create index if not exists idx_game_rooms_updated_at on public.game_rooms (updated_at desc);

-- Aktifkan RLS: Client browser hanya boleh READ (untuk Realtime WebSocket langsung ke Supabase),
-- sedangkan seluruh INSERT/UPDATE/validasi jawaban tetap melalui server API Next.js (Anti-Cheat!).
alter table public.game_rooms enable row level security;

drop policy if exists "Public can read active game rooms for realtime" on public.game_rooms;
create policy "Public can read active game rooms for realtime"
  on public.game_rooms
  for select
  to anon, authenticated
  using (true);

-- 3. Aktifkan Supabase Realtime pada tabel game_rooms
-- (Agar HP pemain menerima update instan via WebSocket tanpa membebani Vercel Functions!)
do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'game_rooms'
  ) then
    alter publication supabase_realtime add table public.game_rooms;
  end if;
end $$;
