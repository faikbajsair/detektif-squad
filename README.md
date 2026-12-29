# Detektif Squad — Mobile Web Multiplayer Mystery Game

Live Production: **https://detektifsquad.web.id**

Platform **mobile web (PWA)** untuk bermain game misteri & deduksi secara berkelompok, baik **Tatap Muka (Nongkrong)** maupun **Online Jarak Jauh**.

## Fitur Utama MVP
- **Arsitektur Multi-Judul (Data-Driven):** Tambah judul game & tingkat kesulitan baru cukup dengan menambahkan *Case Pack* baru di `src/data/cases/` tanpa mengubah kode inti UI/engine.
- **Game 1 Siap Main:** *Misteri Kematian Palsu (Deceptive Demise)* — diadaptasi ke Bahasa Indonesia dengan layar **Disclaimer & Apresiasi Hak Cipta** untuk [PrintMysteries.com](https://printmysteries.com).
- **2 Pola Main Kelompok:**
  - **Tatap Muka:** Diskusi lisan langsung di ruangan dengan HP masing-masing.
  - **Online Jarak Jauh:** Dilengkapi *Live Team Chat* real-time bawaan.
- **2 Mode Distribusi Bukti:**
  - **Asymmetric (Bagi Peran):** Tiap anggota tim memegang berkas bukti berbeda (*Analis Forensik & Peta*, *Interogator*, *Analis Intelijen*) sehingga wajib berkomunikasi dan menyematkan (*Pin*) petunjuk ke Papan Tim.
  - **Shared Board:** Seluruh pemain dapat melihat semua bukti secara bersamaan.
- **Alat Detektif Interaktif:** Denah studio interaktif (pintu merah keycard vs pintu hijau), filter Log Akses Keycard, Dekoder Sandi A1Z26 bawaan, Catatan Bersama, Voting Kelompok, Hint 3-Level, dan Kartu Skor Akhir (Rank S/A/B/C).

## Cara Menjalankan di Lokal (Laptop & HP Satu Wi-Fi)

```bash
npm install
npm run dev
```

1. Buka `http://localhost:3000` di browser laptop, atau buka `http://<IP-Lokal-Laptop>:3000` dari browser HP teman-teman Anda di jaringan Wi-Fi yang sama.
2. Buat Room baru → bagikan **Kode Room** atau scan **QR Code** langsung dari HP.
3. Anda juga dapat menguji mode *multiplayer* secara instan di laptop dengan membuka 2–3 tab browser berbeda (atau mode Incognito).

## Menambahkan Judul Game Baru
1. Duplikasi struktur `CasePack` pada `src/data/cases/deceptive-demise.ts`.
2. Daftarkan objek kasus baru tersebut ke `ALL_CASES` di `src/data/cases/index.ts`.

## Keamanan & Deploy Gratis Selamanya (GitHub Private + Supabase Free + Vercel Hobby)
1. **Supabase Free Tier (Database + Realtime WebSocket):**
   - Buat proyek gratis di [supabase.com](https://supabase.com).
   - Buka **SQL Editor → New Query**, salin seluruh isi `supabase/schema.sql`, lalu klik **Run**.
   - Buka **Project Settings → API** dan salin `Project URL`, `anon public key`, dan `service_role secret key`.
2. **GitHub Private Repository (100% Gratis):**
   - Buat repo **Private** di GitHub agar *source code* tidak bisa dilihat publik.
   - Pastikan `.env.local` **tidak pernah** di-commit (sudah diblokir di `.gitignore`).
3. **Vercel Hobby Plan (\$0/bulan):**
   - Import repo GitHub Private Anda ke Vercel.
   - Di **Project Settings → Environment Variables**, masukkan 4 variabel dari `.env.example`:
     - `AUTH_SECRET` (buat string acak minimal 32 karakter)
     - `NEXT_PUBLIC_SUPABASE_URL`
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
     - `SUPABASE_SERVICE_ROLE_KEY`
   - Klik **Deploy**. Browser HP pemain akan otomatis terhubung langsung ke **Supabase Realtime WebSocket** (nol beban SSE ke Vercel Functions!).


