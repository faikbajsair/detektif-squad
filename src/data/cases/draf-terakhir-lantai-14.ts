import { CasePack } from "@/types/game";

export const drafTerakhirLantai14Case: CasePack = {
  id: "case-014-draf-terakhir",
  slug: "draf-terakhir-di-lantai-14",
  title: "Draf Terakhir di Lantai 14",
  originalTitle: "Draf Terakhir di Lantai 14 (Original Indonesia)",
  tagline:
    "Di agensi ini, bukan hanya konten yang bisa di-edit—alibi pun bisa di-framing.",
  genre: "Cyber Forensics",
  difficulty: "hard",
  difficultyLabel: "Inspector (Hard)",
  estimatedMinutes: 50,
  minPlayers: 1,
  maxPlayers: 6,
  requiresLogin: true,
  available: true,
  coverGradient: "from-indigo-950 via-zinc-900 to-rose-950",
  coverImage: "/images/cases/case-03-draf-terakhir-lantai-14.jpg",
  briefing: {
    caseNumber: "INV-2026-NP14",
    headline: "Sabotase Tender Rp 4,2 Miliar & Fitnah Viral Deepfake AI",
    intro:
      "Selasa, 18 November 2026 pukul 09.15 WIB, presentasi final pitch tender BUMN senilai Rp 4,2 miliar milik agensi kreatif Nusantara Pulse dibatalkan sepihak oleh klien. Pukul 08.30 WIB tadi, akun anonim @suara_kreatif_jkt di Threads dan TikTok merilis dokumen pitch deck rahasia sekaligus video 12 detik yang memperlihatkan Raka Pratama (Creative Director) mengejek tim klien dan membocorkan harga penawaran. Tagar #BoikotNusantaraPulse langsung trending. Raka bersumpah video itu rekayasa deepfake AI, sementara log server mencatat dokumen rahasia hanya bisa diakses 4 anggota tim inti. CEO memberi tim kalian waktu hingga pukul 12.00 WIB untuk membongkar pelaku sebelum kontrak diputus permanen.",
    victimName: "Raka Pratama & Agensi Nusantara Pulse",
    victimInfo:
      "Creative Director (34) yang reputasinya hancur akibat video deepfake viral, serta agensi Nusantara Pulse yang terancam kehilangan proyek Rp 4,2 miliar.",
    location:
      "Kantor Nusantara Pulse, Lantai 14, Kawasan Sudirman, Jakarta Selatan",
    timeOfIncident: "17 Nov 2026 (20:14 WIB) – 18 Nov 2026 (08:30 WIB)",
  },
  roles: [
    {
      id: "role-forensic",
      name: "Forensik Digital & Lokasi",
      shortTitle: "Forensik Digital",
      description:
        "Memegang akses ke log server cloud, daftar perangkat MAC Address, mutasi transaksi MRT/QRIS, log Wi-Fi publik, serta koordinat IP unggahan.",
      accentColor: "text-amber-400 border-amber-500/40 bg-amber-500/10",
    },
    {
      id: "role-interrogator",
      name: "Interogator & Saksi",
      shortTitle: "Interogator",
      description:
        "Memegang berita acara wawancara petugas keamanan gedung serta transkrip konfrontasi langsung dengan para tersangka.",
      accentColor: "text-sky-400 border-sky-500/40 bg-sky-500/10",
    },
    {
      id: "role-intel",
      name: "Intelijen Medsos & Dokumen",
      shortTitle: "Intelijen Medsos",
      description:
        "Memegang hasil analisis spektrogram deepfake, arsip Instagram Story, transkrip Voice Note, serta log sinkronisasi cloud pribadi.",
      accentColor: "text-emerald-400 border-emerald-500/40 bg-emerald-500/10",
    },
  ],
  suspects: [
    {
      id: "suspect-nadia",
      name: "Nadia Larasati (27)",
      role: "Senior Account Executive",
      initials: "NL",
      avatarColor: "bg-rose-900 text-rose-100",
      avatarUrl: "/images/suspects/nadia.jpg",
      shortBio:
        "Bawahan langsung Raka dan jembatan utama klien. Anak sulung generasi sandwich yang menanggung biaya pengobatan ayah dan kuliah dua adiknya. Mengaku pulang naik MRT ke indekos Blok M pukul 19.35 WIB.",
    },
    {
      id: "suspect-dimas",
      name: "Dimas Ardiansyah (25)",
      role: "Lead Motion & AI Artist",
      initials: "DA",
      avatarColor: "bg-indigo-900 text-indigo-100",
      avatarUrl: "/images/suspects/dimas.jpg",
      shortBio:
        "Staf teknis junior yang sering lembur revisi tanpa upah tambahan. Sangat mahir generative AI dan pernah membuat parodi suara Raka untuk candaan grup internal. Mengaku lembur hingga pukul 22.00 WIB.",
    },
    {
      id: "suspect-tariq",
      name: "Tariq Ramadhan (31)",
      role: "Head of Strategy & Media Buying",
      initials: "TR",
      avatarColor: "bg-slate-700 text-amber-200",
      avatarUrl: "/images/suspects/tariq.jpg",
      shortBio:
        "Rekan sejawat Raka yang ambisius mengincar kursi Vice President akhir tahun ini. Sering berselisih anggaran dengan Raka. Mengaku makan malam keluarga besar di Menteng pukul 19.00–23.00 WIB.",
    },
    {
      id: "suspect-siska",
      name: "Siska Maharani (24)",
      role: "Social Media Specialist",
      initials: "SM",
      avatarColor: "bg-emerald-900 text-emerald-100",
      shortBio:
        "Staf paling junior yang aktif di komunitas aktivis digital dan admin akun menfess anonim. Mengaku bekerja remote dari kafe kawasan Senopati pukul 18.00–21.30 WIB karena AC ruangannya rusak.",
    },
  ],
  evidence: [
    // ==================== FASE 1 ====================
    {
      id: "ev-1a",
      phase: 1,
      title: "Log Akses Server Cloud Kantor",
      subtitle: "Catatan Unduhan Dokumen Confidential (17 Nov 2026)",
      category: "map_logs",
      roleId: "role-forensic",
      metadata: [
        { label: "File Target", value: "Project_Alpha_FINAL_v4.pdf (48.2 MB)" },
        { label: "Timestamp", value: "17 Nov 2026, 20:14:02 WIB" },
        { label: "IP Jaringan", value: "103.145.22.19 (Wi-Fi Internal Lt. 14)" },
        { label: "MAC Address", value: "A4:83:E7:2B:99:1C" },
        { label: "Auth Token", value: "API_KEY_CREATIVE_02" },
      ],
      accessLogs: [
        {
          entranceTime: "19:32",
          room: "Cloud Upload",
          name: "Nadia Larasati",
          exitTime: "Normal",
        },
        {
          entranceTime: "20:14",
          room: "Download Full (MAC A4:83:E7:2B:99:1C)",
          name: "API_KEY_CREATIVE_02",
          exitTime: "ANOMALI",
        },
      ],
    },
    {
      id: "ev-1b",
      phase: 1,
      title: "Registri Perangkat & Kunci Akses IT",
      subtitle: "Inventaris Perangkat Terdaftar di Wi-Fi Lantai 14",
      category: "document",
      roleId: "role-forensic",
      metadata: [
        {
          label: "Catatan Admin IT",
          value: "Semua perangkat tim inti wajib terdaftar statis di router kantor.",
        },
      ],
      paragraphs: [
        "• MacBook Pro Raka Pratama: F0:18:98:4C:11:0A (Pemegang API_KEY_CREATIVE_01)",
        "• MacBook Air Nadia Larasati: A4:83:E7:2B:99:1C (Akses Read-Only)",
        "• PC Workstation Dimas Ardiansyah: 00:1B:44:11:3A:B7 (Pemegang API_KEY_CREATIVE_02)",
        "• iPad Pro Tariq Ramadhan: 88:66:5A:09:D2:4E (Pemegang API_KEY_STRATEGY_01)",
        "• Laptop Asus Siska Maharani: 3C:22:FB:81:77:01 (Akses Read-Only)",
      ],
    },
    {
      id: "ev-1c",
      phase: 1,
      title: "Kesaksian Satpam Lantai 14",
      subtitle: "Wawancara dengan Pak Hendra (Petugas Shift Malam)",
      category: "interview",
      roleId: "role-interrogator",
      interview: [
        {
          id: "h1",
          speaker: "Detektif Investigator",
          text: "Siapa saja yang masih berada di lantai 14 setelah jam 7 malam pada 17 November?",
        },
        {
          id: "h2",
          speaker: "Pak Hendra (Satpam)",
          text: "Jam 20.00 tepat saya patroli keliling. Ruangan utama gelap, cuma ada Mas Dimas di kubikel pojok lagi render video. Mbak Nadia sudah tap-out lift lobi sejak jam 19.35. Mas Tariq malah sudah keluar kantor sejak jam 18.15.",
        },
        {
          id: "h3",
          speaker: "Detektif Investigator",
          text: "Apakah ada orang lain yang masuk lewat lift atau tangga darurat sekitar jam 8 malam?",
        },
        {
          id: "h4",
          speaker: "Pak Hendra (Satpam)",
          text: "Oh iya, jam 20.10 saya sempat lihat sekilas ada orang pakai hoodie hitam masuk lewat pintu tangga darurat lantai 14. Saya kira petugas OB lagi ambil kantong sampah, jadi tidak saya tegur.",
          isKeyClue: true,
        },
      ],
    },
    {
      id: "ev-1d",
      phase: 1,
      title: "Analisis Forensik Video Viral",
      subtitle: "Laporan Lab Digital atas Video 12 Detik @suara_kreatif_jkt",
      category: "forensic",
      roleId: "role-intel",
      metadata: [
        { label: "Durasi", value: "12 Detik (Resolusi 720p)" },
        {
          label: "Visual",
          value: "Raka memakai batik parang cokelat, jam kafe latar 21:15",
        },
        {
          label: "Analisis Audio",
          value: "Terdeteksi artefak AI Voice Cloning (napas buatan)",
        },
      ],
      paragraphs: [
        "Hasil uji spektrogram memastikan suara dalam video adalah hasil sintesis kecerdasan buatan yang dilatih dari sampel rekaman rapat berdurasi minimal 30 detik.",
        "Gerakan bibir (lip-sync) pada bagian rahang bawah mengalami distorsi frame sebesar 14% setiap kali subjek mengucapkan huruf konsonan bilabial, membuktikan video tersebut adalah manipulasi deepfake.",
      ],
    },

    // ==================== FASE 2 ====================
    {
      id: "ev-2a",
      phase: 2,
      title: "Mutasi Kartu MRT & QRIS Nadia",
      subtitle: "Riwayat Perjalanan & Transaksi Elektronik (17 Nov 2026)",
      category: "schedule",
      roleId: "role-forensic",
      schedule: [
        {
          date: "17 Nov 2026",
          time: "19:42 WIB",
          scene: "Tap-In Gerbang MRT Stasiun Setiabudi Astra",
          castCrew: "Kartu Uang Elektronik a.n. Nadia Larasati",
          location: "MRT Setiabudi",
        },
        {
          date: "17 Nov 2026",
          time: "20:03 WIB",
          scene: "Tap-Out Gerbang MRT Stasiun Blok M BCA",
          castCrew: "Nadia Larasati",
          location: "MRT Blok M",
        },
        {
          date: "17 Nov 2026",
          time: "20:16 WIB",
          scene: "Pembayaran QRIS Rp 28.000",
          castCrew: "Nadia Larasati",
          location: "Warung Makan Bu Siti, Blok M",
        },
      ],
    },
    {
      id: "ev-2b",
      phase: 2,
      title: "Log Router Wi-Fi Kafe 'Kopi Senopati'",
      subtitle: "Verifikasi Alibi Kerja Remote Siska Maharani (17 Nov 2026)",
      category: "map_logs",
      roleId: "role-forensic",
      metadata: [
        {
          label: "Lokasi Kafe",
          value: "Kopi Senopati, Jaksel (10 menit ojol ke Sudirman)",
        },
        {
          label: "Struk Pembelian",
          value: "18:15 WIB — 1 Iced Americano (GoPay a.n. Siska)",
        },
        { label: "Device MAC", value: "3C:22:FB:81:77:01 (Laptop Asus Siska)" },
      ],
      accessLogs: [
        {
          entranceTime: "18:18",
          room: "Kopi_Senopati_Guest",
          name: "Laptop Siska",
          exitTime: "Terhubung",
        },
        {
          entranceTime: "19:30",
          room: "Keluar Jangkauan Sinyal",
          name: "Laptop Siska",
          exitTime: "PUTUS 75 MENIT",
        },
        {
          entranceTime: "20:45",
          room: "Kopi_Senopati_Guest",
          name: "Laptop Siska",
          exitTime: "Terhubung Lagi",
        },
      ],
    },
    {
      id: "ev-2c",
      phase: 2,
      title: "Chat Konfrontasi dengan Dimas",
      subtitle: "Transkrip WhatsApp Tim Investigasi & Dimas Ardiansyah",
      category: "interview",
      roleId: "role-interrogator",
      whatsappChat: {
        chatTitle: "Dimas Ardiansyah (Lead Motion & AI)",
        subtitle: "Konfrontasi WhatsApp — 18 Nov 2026",
        messages: [
          {
            id: "wa-d1",
            sender: "Dimas Ardiansyah",
            text: "Sumpah demi Tuhan, gue emang di kantor jam 20.14, tapi dari jam 20.05 sampai 20.20 gue lagi di toilet ujung lorong karena sakit perut!",
            time: "09:42",
          },
          {
            id: "wa-d2",
            sender: "Tim Investigasi",
            text: "Lalu kenapa unduhan file memakai MAC Address laptop Nadia dan API Key milikmu?",
            time: "09:43",
            isMine: true,
          },
          {
            id: "wa-d3",
            sender: "Dimas Ardiansyah",
            text: "Laptop Nadia emang nyala di mejanya tanpa dikunci, siapa aja yang lewat bisa klik! Dan API_KEY_CREATIVE_02 itu gue tulis di sticky notes monitor gue. Model AI suara Raka juga pernah gue simpan di folder Google Drive publik tim kreatif!",
            time: "09:44",
          },
        ],
      },
    },
    {
      id: "ev-2d",
      phase: 2,
      title: "Audit Instagram Story Tariq",
      subtitle: "Verifikasi Alibi Makan Malam Keluarga di Menteng",
      category: "document",
      roleId: "role-intel",
      socialPost: {
        platform: "instagram",
        handle: "@tariq.ramadhan",
        displayName: "Tariq Ramadhan",
        time: "17 Nov, 21:40 WIB",
        location: "Menteng, Jakarta Pusat",
        visualNote:
          "Foto meja makan mewah keluarga besar. Saat diperbesar pada layar TV di latar belakang, terlihat siaran LANGSUNG pertandingan Liga Champions yang sebenarnya kick-off pukul 03:00 WIB dini hari DUA PEKAN SEBELUMNYA (repost foto lama!).",
        caption: "Quality time sama sepupu kesayangan #FamilyFirst",
        likes: "142 Suka",
      },
    },
    {
      id: "ev-2e",
      phase: 2,
      title: "Voice Note Terhapus di HP Siska",
      subtitle: "File Audio 10 Detik di Folder Sampah Ponsel Siska",
      category: "forensic",
      roleId: "role-intel",
      metadata: [
        { label: "Nama File", value: "PTT-20261117-WA0089.opus (Recovered Trash)" },
        { label: "Cocok Vokal", value: "99,4% identik dengan Tariq Ramadhan" },
      ],
      voiceNote: {
        fileName: "PTT-20261117-WA0089.opus",
        durationLabel: "0:10",
        senderLabel: "Vokal 99,4% Tariq Ramadhan",
        time: "17 Nov, 18:45 WIB",
        transcript:
          "Sis, bahan mentah udah gue kirim ke email burner. Pastiin lip-sync batik cokelatnya kelar sebelum jam 8 pagi, biar klien langsung ilfeel dan tender batal!",
      },
    },

    // ==================== FASE 3 ====================
    {
      id: "ev-3a",
      phase: 3,
      title: "Interogasi Gabungan Tariq & Siska",
      subtitle: "Konfrontasi Terbuka Setelah Bukti Penyusupan Terungkap",
      category: "interview",
      roleId: "role-interrogator",
      interview: [
        {
          id: "ts1",
          speaker: "Tariq Ramadhan",
          text: "Oke, gue ngaku! Gue nyuruh Siska ambil deck dan bikin deepfake buat gue kirim diam-diam ke direksi internal jam 10 pagi biar Raka dicopot dan gue gantiin dia presentasi! Nyebarin deck ke publik itu bunuh diri buat karier gue sendiri!",
          isKeyClue: true,
        },
        {
          id: "ts2",
          speaker: "Siska Maharani",
          text: "Gue bantu Tariq karena laporan pelecehan verbal (catcalling) gue bulan lalu diremehin HRD dan Raka. Tapi pagi ini jam 07.50 gue cuma buka email burner di laptop Nadia pas dia belum datang buat kirim hasil render ke Tariq—gue nggak pernah punya akun Threads itu!",
          isKeyClue: true,
        },
      ],
    },
    {
      id: "ev-3b",
      phase: 3,
      title: "Log Cloud Sync & Bukti Pembayaran Akun Anonim",
      subtitle: "Temuan Forensik pada Perangkat Pribadi Nadia Larasati",
      category: "forensic",
      roleId: "role-intel",
      metadata: [
        { label: "Akun Cloud", value: "nadia.larasati.personal@cloudmail.id" },
        {
          label: "Target Folder",
          value: "C:/Users/Nadia/Downloads (Auto-Sync ke Ponsel Kedua)",
        },
      ],
      paragraphs: [
        "1. Log Personal Cloud Sync pada MacBook Air Nadia mencatat sinkronisasi otomatis dua file ke ponsel kedua Nadia: 'Project_Alpha_FINAL_v4.pdf' (17 Nov, 20:15 WIB) dan 'render_raka_final.mp4' (18 Nov, 07:52 WIB—tepat 2 menit setelah Siska mengakses laptop Nadia).",
        "2. Nomor virtual pendaftaran akun Threads @suara_kreatif_jkt dibeli pada 10 Nov 2026 via saldo e-wallet atas nama Nadia Larasati.",
        "3. Ditemukan draf surat pengunduran diri Nadia bertanggal 18 Nov 2026 beserta lampiran kontrak kerja baru sebagai Account Director di agensi rival yang otomatis memenangkan tender jika Nusantara Pulse didiskualifikasi.",
      ],
    },
    {
      id: "ev-3c",
      phase: 3,
      title: "Jejak Lokasi & MRT Pukul 08:30 WIB",
      subtitle: "Pelacakan IP Unggahan Publik & Pergerakan Tersangka (18 Nov 2026)",
      category: "schedule",
      roleId: "role-forensic",
      schedule: [
        {
          date: "18 Nov 2026",
          time: "08:12 WIB",
          scene: "Tap-In Kartu MRT menuju kantor",
          castCrew: "Siska Maharani",
          location: "Stasiun Lebak Bulus",
        },
        {
          date: "18 Nov 2026",
          time: "08:25 WIB",
          scene: "Pesan WA Grup: 'Maaf telat, ban ojol bocor di daerah Blok M'",
          castCrew: "Nadia Larasati",
          location: "Blok M",
        },
        {
          date: "18 Nov 2026",
          time: "08:30:11 WIB",
          scene:
            "Akun @suara_kreatif_jkt memublikasikan deck & video deepfake dari IP seluler Blok M (GPS Siska saat itu di gerbong MRT Fatmawati, Tap-Out Setiabudi 08:44 WIB)",
          castCrew: "@suara_kreatif_jkt",
          location: "Koordinat IP Blok M",
        },
      ],
    },
  ],
  objectives: [
    {
      id: "obj-phase-1",
      phase: 1,
      title: "Fase 1: Verifikasi Manipulasi & Perangkat Bocor",
      question:
        "Apakah video Raka benar-benar rekayasa AI, dan milik siapakah perangkat yang digunakan untuk mengunduh file rahasia pada pukul 20:14:02 WIB?",
      instruction:
        "Pilih SATU (1) tersangka pemilik perangkat pengunduh beserta DUA (2) alasan pembuktian yang valid.",
      type: "killer_and_reasons",
      correctKillerId: "suspect-nadia",
      requiredReasonCount: 2,
      reasonOptions: [
        {
          id: "r1-mac",
          label: "MAC Address A4:83:E7:2B:99:1C Milik Nadia",
          detail:
            "Pada registri perangkat IT lantai 14, MAC Address pengunduh terdaftar sebagai MacBook Air milik Nadia Larasati.",
        },
        {
          id: "r1-ai",
          label: "Uji Spektrogram & Lip-Sync Terbukti Deepfake AI",
          detail:
            "Analisis lab mendeteksi artefak AI voice cloning dan distorsi gerakan bibir 14% pada video 12 detik tersebut.",
        },
        {
          id: "r1-dimas",
          label: "Dimas Satu-satunya Ahli AI di Kantor",
          detail:
            "Dimas berada di kantor hingga pukul 22.00 WIB dan pernah membuat parodi suara Raka.",
        },
        {
          id: "r1-tariq",
          label: "Tariq Mengunduh dari Jarak Jauh",
          detail:
            "Tariq sudah meninggalkan kantor sejak pukul 18.15 WIB sehingga ia mengakses server dari luar.",
        },
      ],
      validReasonIds: ["r1-mac", "r1-ai"],
      hints: [
        {
          level: 1,
          title: "Petunjuk 1 — Gabungkan Forensik & Medsos",
          text: "Peran Forensik Digital memiliki daftar MAC Address perangkat kantor, sementara Peran Intelijen Medsos memegang hasil uji spektrogram video.",
        },
        {
          level: 2,
          title: "Petunjuk 2 — Cocokkan Kode MAC Address",
          text: "Cocokkan kode MAC Address pada log unduhan pukul 20:14:02 WIB (A4:83:E7:2B:99:1C) dengan inventaris perangkat Wi-Fi lantai 14.",
        },
        {
          level: 3,
          title: "Petunjuk 3 — Jawaban Parsial",
          text: "Video terbukti deepfake AI, dan file rahasia diunduh melalui MacBook Air Nadia (A4:83:E7:2B:99:1C) meski satpam melihat Nadia sudah pulang pukul 19.35 WIB.",
        },
      ],
      successHeadline: "JEJAK AWAL TERKUNCI! FASE 2 TERBUKA",
      successMessage:
        "Tepat! Video tersebut memang deepfake AI, dan dokumen rahasia diunduh lewat laptop Nadia yang tertinggal di meja kerja setelah penyusup ber-hoodie masuk lewat tangga darurat pukul 20.10 WIB.",
    },
    {
      id: "obj-phase-2",
      phase: 2,
      title: "Fase 2: Membongkar Penyusup & Pembuat Deepfake",
      question:
        "Nadia terbukti berada di Blok M saat unduhan terjadi. Siapakah DUA (2) tersangka yang bersekongkol menyusup memakai laptop Nadia dan memproduksi video deepfake?",
      instruction:
        "Pilih DUA (2) tersangka yang terlibat dalam pencurian file & pembuatan deepfake, beserta DUA (2) bukti penguatnya.",
      type: "multi_suspect",
      correctSuspectIds: ["suspect-siska", "suspect-tariq"],
      requiredReasonCount: 2,
      reasonOptions: [
        {
          id: "r2-wifi",
          label: "Wi-Fi Laptop Siska Terputus 75 Menit di Kopi Senopati",
          detail:
            "Terputus 19:30–20:45 WIB (jarak 10 menit ke Sudirman), pas dengan sosok ber-hoodie masuk tangga darurat pukul 20.10 WIB.",
        },
        {
          id: "r2-vn",
          label: "Voice Note Terhapus dari Tariq di Ponsel Siska",
          detail:
            "Berisi suara 99,4% identik Tariq yang memesan lip-sync batik cokelat selesai sebelum jam 8 pagi.",
        },
        {
          id: "r2-dimas",
          label: "Dimas Berbohong Soal Sakit Perut",
          detail:
            "Dimas sebenarnya tidak ke toilet dan dialah yang merender video deepfake di PC kantor.",
        },
        {
          id: "r2-nadia",
          label: "Nadia Memalsukan QRIS Blok M",
          detail:
            "Transaksi QRIS Warung Bu Siti dipalsukan agar Nadia seolah-olah tidak di kantor.",
        },
      ],
      validReasonIds: ["r2-wifi", "r2-vn"],
      hints: [
        {
          level: 1,
          title: "Petunjuk 1 — Cek Log Wi-Fi Kafe",
          text: "Periksa log router kafe tempat Siska bekerja remote dan bandingkan durasi terputusnya Wi-Fi dengan jarak Senopati–Sudirman.",
        },
        {
          level: 2,
          title: "Petunjuk 2 — Voice Note & IG Story Palsu",
          text: "Hubungkan celah waktu Wi-Fi Siska (19:30–20:45 WIB) dengan transkrip Voice Note di folder sampah ponselnya serta foto Instagram Story lama milik Tariq.",
        },
        {
          level: 3,
          title: "Petunjuk 3 — Jawaban Parsial",
          text: "Siska menyelinap ke kantor memakai laptop Nadia untuk mengambil deck, sementara Tariq memesan video deepfake tersebut dan memasang foto makan malam lama sebagai alibi.",
        },
      ],
      successHeadline: "KONSPIRASI INTERNAL TERBONGKAR! FASE 3 TERBUKA",
      successMessage:
        "Analisis akurat! Siska menyusup dari Senopati atas perintah Tariq. Namun, mengapa file itu justru tersebar ke publik dan menghancurkan tender? Berkas Fase Final telah dibuka!",
    },
    {
      id: "obj-phase-3",
      phase: 3,
      title: "Fase 3: Mengungkap Dalang Utama (Mastermind)",
      question:
        "Tariq hanya berniat mengirim video itu ke direksi internal, dan Siska tidak pernah mengakses akun Threads penyebar. Siapakah Dalang Utama yang membajak rencana mereka?",
      instruction:
        "Tentukan SATU (1) tersangka Dalang Utama (Mastermind) beserta DUA (2) bukti tak terbantahkan.",
      type: "killer_and_reasons",
      correctKillerId: "suspect-nadia",
      requiredReasonCount: 2,
      reasonOptions: [
        {
          id: "r3-cloud",
          label: "Personal Cloud Sync & Pembelian Akun @suara_kreatif_jkt",
          detail:
            "Laptop Nadia otomatis menyalin deck & video deepfake ke ponsel keduanya, dan nomor akun anonim dibeli via e-wallet Nadia.",
        },
        {
          id: "r3-ip",
          label: "IP Unggahan Blok M Pukul 08:30 WIB",
          detail:
            "Unggahan berasal dari koordinat IP Blok M saat Nadia izin ban ojol bocor, sementara Siska masih di MRT Fatmawati.",
        },
        {
          id: "r3-siska",
          label: "Siska Mengunggah dari Terowongan MRT",
          detail:
            "Siska berbohong saat interogasi dan diam-diam memposting video dari dalam kereta MRT.",
        },
        {
          id: "r3-tariq",
          label: "Tariq Panik Lalu Mengunggah ke Threads",
          detail:
            "Tariq sengaja menyebarkan video ke publik untuk mempercepat pemecatan Raka.",
        },
      ],
      validReasonIds: ["r3-cloud", "r3-ip"],
      hints: [
        {
          level: 1,
          title: "Petunjuk 1 — Bagaimana File Bisa Berpindah?",
          text: "Periksa bagaimana file video hasil render bisa berpindah ke tangan pihak ketiga tanpa sepengetahuan Tariq dan Siska.",
        },
        {
          level: 2,
          title: "Petunjuk 2 — Cocokkan IP 08:30 WIB",
          text: "Bandingkan koordinat IP unggahan pukul 08:30 WIB (Blok M) dengan catatan Tap-In/Tap-Out MRT Siska serta pesan izin terlambat Nadia.",
        },
        {
          level: 3,
          title: "Petunjuk 3 — Kunci Mastermind",
          text: "Nadia sengaja membiarkan laptopnya menyala agar Siska memakainya, menyalin otomatis file lewat Cloud Sync, lalu mengunggahnya dari Blok M demi kontrak baru di agensi rival.",
        },
      ],
      successHeadline: "KASUS DITUTUP — DALANG UTAMA TERUNGKAP!",
      successMessage:
        "Luar biasa! Kalian berhasil membongkar lapisan manipulasi berlapis di Lantai 14. CEO segera menyerahkan bukti forensik ini kepada komite tender BUMN sebelum tenggat pukul 12.00 WIB.",
    },
  ],
  debrief: {
    killerName: "Nadia Larasati (Senior Account Executive)",
    summary:
      "Terhimpit beban finansial sebagai generasi sandwich untuk biaya berobat ayah dan kuliah adik-adiknya, Nadia menerima tawaran menjadi Account Director di agensi kompetitor dengan syarat menggagalkan pitch Nusantara Pulse. Mengetahui ambisi Tariq yang ingin menggantikan Raka serta kekesalan Siska akibat laporan pelecehan verbal yang diabaikan manajemen, Nadia sengaja meninggalkan laptopnya menyala sebagai umpan. Ia menyedot file deck dan video deepfake buatan Siska–Tariq melalui fitur auto-sync cloud pribadinya, lalu merilis semuanya ke publik dari Blok M untuk memicu cancel culture instan yang membatalkan tender secara permanen.",
    timeline: [
      {
        time: "10 Nov 2026",
        event:
          "Nadia menyetujui tawaran pindah ke agensi rival dan membeli nomor virtual via e-wallet untuk mendaftarkan akun Threads @suara_kreatif_jkt.",
      },
      {
        time: "17 Nov, 19:35 WIB",
        event:
          "Nadia pulang ke Blok M dan sengaja meninggalkan MacBook Air-nya menyala tanpa pengunci ketat sebagai umpan.",
      },
      {
        time: "17 Nov, 20:10 – 20:15 WIB",
        event:
          "Siska menyelinap dari Senopati lewat tangga darurat dan mengunduh deck rahasia via laptop Nadia. Personal Cloud Sync otomatis menyalin file ke ponsel kedua Nadia.",
      },
      {
        time: "18 Nov, 07:50 – 07:52 WIB",
        event:
          "Siska memakai laptop Nadia untuk mengirim video deepfake pesanan Tariq; Cloud Sync Nadia kembali menyalin video tersebut secara otomatis.",
      },
      {
        time: "18 Nov, 08:25 – 08:30 WIB",
        event:
          "Nadia mengirim pesan izin ban ojol bocor dari Blok M lalu memublikasikan deck serta video deepfake ke Threads & TikTok, memicu pembatalan tender.",
      },
    ],
    keyDeductions: [
      {
        title: "1. Jejak Perangkat & Alibi MRT Blok M",
        explanation:
          "MAC Address A4:83:E7:2B:99:1C membuktikan kebocoran terjadi melalui laptop Nadia yang tertinggal saat ia sudah berada di MRT/Warung Blok M (19:42–20:16 WIB).",
      },
      {
        title: "2. Konspirasi Deepfake Siska & Tariq",
        explanation:
          "Jeda Wi-Fi Siska di Kopi Senopati (19:30–20:45 WIB), Voice Note terhapus dari Tariq, dan foto IG Story repost milik Tariq membuktikan keduanya bersekongkol membuat deepfake untuk menjatuhkan Raka secara internal.",
      },
      {
        title: "3. Pembajakan Rencana oleh Nadia (Mastermind)",
        explanation:
          "Log Personal Cloud Sync Nadia, bukti pembelian nomor akun anonim, kontrak agensi rival, dan pelacakan IP Blok M pukul 08:30 WIB membuktikan Nadia membajak rencana mereka demi memenangkan tender bagi agensi barunya.",
      },
    ],
  },
};
