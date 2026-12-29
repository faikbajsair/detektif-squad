import { CasePack } from "@/types/game";

export const bungkamDiBalikLoker12Case: CasePack = {
  id: "case-015-bungkam-loker-12",
  slug: "bungkam-di-balik-loker-12",
  title: "Bungkam di Balik Loker 12",
  originalTitle: "Bungkam di Balik Loker 12 (Original Indonesia — 13+)",
  tagline:
    "Di sekolah ini, yang paling terluka justru yang paling takut bersuara.",
  genre: "Murder Mystery",
  difficulty: "easy",
  difficultyLabel: "Rookie (Easy • Quick Case)",
  estimatedMinutes: 15,
  minPlayers: 1,
  maxPlayers: 6,
  requiresLogin: true,
  available: true,
  coverGradient: "from-emerald-950 via-zinc-900 to-amber-950",
  coverImage: "/images/cases/case-02-bungkam-loker-12.jpg",
  briefing: {
    caseNumber: "SATGAS-2026-SMAN8-12",
    headline:
      "Sabotase Karya Lomba & Pembungkaman Korban Perundungan di Koridor Lantai 2",
    intro:
      "Rabu, 14 Oktober 2026 pukul 15.45 WIB, suasana koridor lantai 2 SMA Negeri 8 Cakrawala mendadak tegang usai bel pulang sekolah. Bima Prakoso (16), siswa kelas 11 IPS yang pendiam dan berbakat menggambar, ditemukan duduk menunduk di depan loker nomor 12 sambil memeluk tablet gambar inventaris sekolah yang layarnya retak serta file proyek final Lomba Desain Nasional-nya terhapus dari galeri aplikasi. Saat ditanya guru piket, Bima hanya gemetar dan berkata pelan, 'Ini salahku sendiri, Pak. Tadi aku ceroboh jatuhin tabletnya di depan loker.' Namun, petugas kebersihan memastikan tidak ada pecahan plastik pelindung layar di lantai koridor loker 12—tanda tablet itu dirusak di tempat lain lalu ditaruh di sana. Sebagai Tim Satgas Anti-Perundungan & Investigasi Siswa, ungkap siapa dalang sebenarnya sebelum berita acara diserahkan ke Guru BK pukul 16.30 WIB!",
    victimName: "Bima Prakoso (16)",
    victimInfo:
      "Siswa kelas 11 IPS yang pendiam, berbakat ilustrasi digital, dan memilih bungkam karena rasa malu serta ketakutan video aibnya disebar ke akun menfess sekolah.",
    location:
      "Koridor Loker Lantai 2 & Ruang Ekskul Konten Kreatif, SMA Negeri 8 Cakrawala",
    timeOfIncident: "Rabu, 14 Oktober 2026 (15:13 – 15:40 WIB)",
  },
  roles: [
    {
      id: "role-forensic",
      name: "Forensik & Lokasi",
      shortTitle: "Forensik & Lokasi",
      description:
        "Memegang catatan buku peminjaman kunci ruang piket, temuan fisik di lokasi kejadian, catatan kasir konter depan sekolah, serta bukti fisik di meja ekskul.",
      accentColor: "text-amber-400 border-amber-500/40 bg-amber-500/10",
    },
    {
      id: "role-interrogator",
      name: "Interogator & Saksi",
      shortTitle: "Interogator",
      description:
        "Memegang berita acara wawancara penjaga perpustakaan, kesaksian tim futsal, serta transkrip konfrontasi langsung dengan para tersangka.",
      accentColor: "text-sky-400 border-sky-500/40 bg-sky-500/10",
    },
    {
      id: "role-intel",
      name: "Intelijen Medsos & Dokumen",
      shortTitle: "Intelijen Medsos",
      description:
        "Memegang arsip Instagram Story, pesan WhatsApp ancaman di HP korban, serta temuan coretan buku agenda pribadi tersangka.",
      accentColor: "text-emerald-400 border-emerald-500/40 bg-emerald-500/10",
    },
  ],
  suspects: [
    {
      id: "suspect-reza",
      name: "Reza Mahendra (17)",
      role: "Kelas 12 IPA / Kapten Futsal & Pentolan Geng Vanguard",
      initials: "RM",
      avatarColor: "bg-slate-700 text-amber-200",
      avatarUrl: "/images/suspects/reza.jpg",
      shortBio:
        "Senior populer yang sering mendominasi area kantin dan koridor lantai 2. Mengaku latihan tanding futsal di lapangan indoor sejak pukul 15.05 hingga 16.00 WIB. Diam-diam sering menarik 'uang kas angkatan' dari adik kelas.",
    },
    {
      id: "suspect-alya",
      name: "Alya Nabila (16)",
      role: "Kelas 11 IPA / Ketua Ekskul Konten Kreatif",
      initials: "AN",
      avatarColor: "bg-indigo-900 text-indigo-100",
      avatarUrl: "/images/suspects/alya.jpg",
      shortBio:
        "Pesaing utama Bima untuk mewakili sekolah di Lomba Desain Nasional, sekaligus pemegang akses kunci ruang ekskul. Mengaku pergi ke kafe seberang sekolah pukul 15.10 WIB untuk membuat konten tugas kelompok.",
    },
    {
      id: "suspect-daffa",
      name: "Daffa Rizky (16)",
      role: "Kelas 11 IPS / Teman Sebangku Bima",
      initials: "DR",
      avatarColor: "bg-amber-900 text-amber-100",
      avatarUrl: "/images/suspects/daffa.jpg",
      shortBio:
        "Teman sekelas Bima yang sedang krisis percaya diri dan sangat ingin diterima masuk lingkaran geng populer Reza. Mengaku mengerjakan tugas Sejarah di perpustakaan lantai 1 sejak pukul 15.00 WIB.",
    },
    {
      id: "suspect-nadin",
      name: "Nadin Putri (16)",
      role: "Kelas 11 Bahasa / Pengurus MPK",
      initials: "NP",
      avatarColor: "bg-rose-900 text-rose-100",
      avatarUrl: "/images/suspects/nadin.jpg",
      shortBio:
        "Pengurus ketertiban siswa yang dikenal ramah, lembut, dan sering menjadi tempat curhat teman seangkatan. Mengaku merekap buku absensi ekstrakurikuler di Ruang MPK lantai 1 pukul 15.00–15.40 WIB.",
    },
  ],
  evidence: [
    // ==================== FASE 1 ====================
    {
      id: "ev-1a",
      phase: 1,
      title: "Buku Peminjaman Kunci & Temuan Fisik",
      subtitle:
        "Catatan Papan Kunci Ruang Piket & Olah TKP Lantai 2 (14 Okt 2026)",
      category: "forensic",
      roleId: "role-forensic",
      imageUrl: "/images/cases/case-02-bungkam-loker-12.jpg",
      imageCaption: "FOTO TKP #01 — Koridor Loker 12 & Tablet Gambar Inventaris Sekolah",
      metadata: [
        {
          label: "Catatan Buku Kunci",
          value:
            "15:02 WIB — Kunci Ruang Ekskul Konten Kreatif (Lt. 2) dipinjam Alya Nabila",
        },
        {
          label: "Status Kunci",
          value: "Belum dikembalikan ke ruang piket hingga 15:45 WIB",
        },
        {
          label: "Lokasi Temuan",
          value: "Lantai bawah meja kayu Ruang Ekskul Konten Kreatif",
        },
      ],
      paragraphs: [
        "• Di lantai bawah meja kayu Ruang Ekskul ditemukan serpihan kecil kaca tempered glass pelindung layar tablet serta bekas geseran kursi besi berat.",
        "• Sementara itu, seluruh permukaan lantai koridor di depan Loker 12 bersih total tanpa ada satu pun serpihan kaca maupun goresan benturan.",
      ],
    },
    {
      id: "ev-1b",
      phase: 1,
      title: "Kesaksian Pustakawan & Wakil Kapten Futsal",
      subtitle: "Verifikasi Alibi Daffa Rizky dan Reza Mahendra (14 Okt 2026)",
      category: "interview",
      roleId: "role-interrogator",
      interview: [
        {
          id: "w1",
          speaker: "Bu Ratna (Penjaga Perpustakaan Lt. 1)",
          text: "Daffa memang masuk perpustakaan jam 15.05 WIB, tapi dia cuma taruh tas lalu pamit izin ke toilet lantai 2 jam 15.12 WIB. Dia baru balik lagi ke perpustakaan jam 15.35 WIB dengan muka pucat dan tangan gemetar.",
          isKeyClue: true,
        },
        {
          id: "w2",
          speaker: "Galih (Wakil Kapten Tim Futsal)",
          text: "Reza full bareng kita di lapangan futsal indoor dari jam 15.05 sampai jam 16.00 WIB buat latih tanding. Dia nggak keluar lapangan sedetik pun karena jadi kiper utama.",
        },
      ],
    },
    {
      id: "ev-1c",
      phase: 1,
      title: "IG Story Alya & Chat Terakhir di HP Bima",
      subtitle: "Jejak Pesan Ancaman & Verifikasi Waktu Keberadaan Alya",
      category: "document",
      roleId: "role-intel",
      socialPost: {
        platform: "instagram",
        handle: "@alyanabila.art",
        displayName: "Alya Nabila",
        time: "15:16 WIB",
        location: "Kafe Seberang SMA N 8",
        visualNote:
          "Video boomerang es matcha di meja kafe dengan jam dinding kafe di latar belakang menunjukkan pukul 15:15 WIB. Alya terburu-buru berangkat sehingga kunci ruang ekskul terbawa di tasnya.",
        caption: "Ngerjain konsep lomba sambil ngadem dulu guys ☕✨ #KontenKreatif",
        likes: "84 Suka",
      },
      whatsappChat: {
        chatTitle: "+62 851-XXXX-9921 (Nomor Tanpa Nama)",
        subtitle: "Pesan masuk ke HP Bima Prakoso — 14 Okt 2026",
        messages: [
          {
            id: "bm-1",
            sender: "Nomor Tanpa Nama",
            text: "Ke ruang ekskul sekarang bawa tablet lo, kalau video lo nangis pas dimarahin guru kemarin nggak mau gue kirim ke akun menfess @smancak_fess.",
            time: "15:13",
          },
        ],
      },
    },

    // ==================== FASE 2 ====================
    {
      id: "ev-2a",
      phase: 2,
      title: "Transkrip Konfrontasi Daffa & Nadin",
      subtitle:
        "Wawancara Terbuka Setelah Bukti Keberadaan di Lantai 2 Terungkap",
      category: "interview",
      roleId: "role-interrogator",
      interview: [
        {
          id: "k1",
          speaker: "Daffa Rizky (menangis)",
          text: "Gue ngaku! Gue cuma pengen dianggap keren sama geng senior biar nggak di-bully lagi! Jam 15.10 ada akun anonim nge-DM gue, nyuruh gue masuk ke ruang ekskul yang pintunya nggak dikunci Alya, terus nekan layar tablet Bima pakai buku paket tebal pas Bima dateng! Pas Bima lari ketakutan ninggalin tabletnya yang masih nyala di meja, gue keluar jam 15.30—dan gue papasan sama orang yang buru-buru masuk ke ruang ekskul!",
          isKeyClue: true,
        },
        {
          id: "k2",
          speaker: "Nadin Putri (tersenyum lembut)",
          text: "Aku di Ruang MPK lantai 1 sampai jam 15.40 kok. Lagian buat apa aku ganggu Bima? Aku aja yang pertama kali nenangin Bima di depan loker 12 tadi, padahal aku nggak tahu apa-apa soal file lombanya yang ikut terhapus.",
          isKeyClue: true,
        },
      ],
    },
    {
      id: "ev-2b",
      phase: 2,
      title: "Catatan Konter Pulsa & Bukti Fisik Meja Ekskul",
      subtitle:
        "Penelusuran Pembelian Kartu Perdana Anonim & Sisa Barang di Lokasi",
      category: "forensic",
      roleId: "role-forensic",
      metadata: [
        {
          label: "Lokasi Konter",
          value: "Konter Pulsa Pak Maman (Depan Gerbang Sekolah)",
        },
        { label: "Waktu Pembelian", value: "14 Okt 2026, 14:50 WIB" },
        {
          label: "Temuan TKP",
          value: "Selembar tisu basah beraroma vanila di samping meja Ruang Ekskul",
        },
      ],
      paragraphs: [
        "1. Pemilik konter pulsa depan gerbang sekolah mencatat kartu perdana nomor baru yang dipakai mengancam Bima (15:13 WIB) dibeli pada pukul 14:50 WIB oleh seorang siswi berseragam lengkap dengan badge pengurus MPK yang membayar uang pas Rp 20.000 dengan aroma parfum vanila yang menyengat.",
        "2. Di samping meja kayu Ruang Ekskul ditemukan selembar tisu basah beraroma vanila yang digunakan untuk menyentuh layar tablet Bima yang masih menyala agar tidak meninggalkan sidik jari saat menghapus folder proyek lomba, sebelum tablet itu diletakkan di depan loker 12.",
      ],
    },
    {
      id: "ev-2c",
      phase: 2,
      title: "Buku Agenda MPK Nadin & Analisis Ucapan",
      subtitle:
        "Catatan Pribadi Tersangka & Kesalahan Ucapan (Slip of the Tongue)",
      category: "document",
      roleId: "role-intel",
      metadata: [
        {
          label: "Sumber Dokumen",
          value: "Halaman Belakang Buku Agenda Kerja MPK milik Nadin Putri",
        },
        { label: "Tanggal Catatan", value: "13 Oktober 2026" },
      ],
      paragraphs: [
        "• Coretan Agenda Nadin: 'Bima curhat ke aku kalau dia sering diejek dan takut banget video dia nangis tersebar. Kalau Bima menang lomba desain nasional dan jadi kandidat siswa teladan, peluang aku dapat rekomendasi ketua MPK terbaik bakal hilang. Anak penakut kayak dia pasti milih bungkam.'",
        "• Analisis Slip of the Tongue: Saat ditemukan di koridor loker 12, Bima hanya mengaku menjatuhkan tabletnya dan tidak pernah menceritakan kepada siapa pun bahwa file lombanya terhapus—namun Nadin keceplosan menyebut 'padahal aku nggak tahu apa-apa soal file lombanya yang ikut terhapus'.",
      ],
    },
  ],
  objectives: [
    {
      id: "obj-phase-1",
      phase: 1,
      title: "Fase 1: Lokasi Kerusakan & Eksekutor Lapangan",
      question:
        "Di mana tablet Bima sebenarnya dirusak, dan siapakah tersangka yang pergi ke lantai 2 pada pukul 15:15–15:30 WIB untuk menemui Bima?",
      instruction:
        "Pilih SATU (1) tersangka yang berada di lokasi perusakan tablet beserta DUA (2) alasan pembuktian yang valid.",
      type: "killer_and_reasons",
      correctKillerId: "suspect-daffa",
      requiredReasonCount: 2,
      reasonOptions: [
        {
          id: "r1-daffa-perpus",
          label: "Daffa Pergi ke Lantai 2 (15:12–15:35 WIB)",
          detail:
            "Bu Ratna menyaksikan Daffa pamit dari perpustakaan menuju toilet lantai 2 pukul 15:12 WIB dan kembali pukul 15:35 WIB dengan wajah pucat.",
        },
        {
          id: "r1-serpihan",
          label: "Serpihan Kaca Ditemukan di Ruang Ekskul",
          detail:
            "Serpihan pelindung layar ditemukan di bawah meja Ruang Ekskul Konten Kreatif, tepat saat Bima dipanggil ke sana pukul 15:13 WIB.",
        },
        {
          id: "r1-alya-kunci",
          label: "Alya Meminjam Kunci Ruang Ekskul",
          detail:
            "Alya meminjam kunci Ruang Ekskul pukul 15:02 WIB sehingga dialah yang merusak tablet Bima di ruangan tersebut.",
        },
        {
          id: "r1-reza-geng",
          label: "Reza Sering Memalak Adik Kelas",
          detail:
            "Reza sering menarik uang kas angkatan sehingga ia merusak tablet Bima karena Bima menolak membayar.",
        },
      ],
      validReasonIds: ["r1-daffa-perpus", "r1-serpihan"],
      hints: [
        {
          level: 1,
          title: "Petunjuk 1 — Cek Temuan TKP & Perpustakaan",
          text: "Peran Forensik & Lokasi menemukan serpihan kaca tablet di Ruang Ekskul, sementara Peran Interogator memegang kesaksian penjaga perpustakaan dan tim futsal.",
        },
        {
          level: 2,
          title: "Petunjuk 2 — Eliminasi Reza & Alya",
          text: "Reza terbukti penuh di lapangan futsal dan Alya sudah berada di kafe seberang sekolah pukul 15:15 WIB (meski lupa mengembalikan kunci). Cek siapa yang izin ke lantai 2 pukul 15:12–15:35 WIB.",
        },
        {
          level: 3,
          title: "Petunjuk 3 — Jawaban Parsial",
          text: "Tablet dirusak di dalam Ruang Ekskul Konten Kreatif, dan Daffa Rizky adalah orang yang meninggalkan perpustakaan menuju lantai 2 tepat saat Bima dipanggil ke ruang ekskul.",
        },
      ],
      successHeadline: "LOKASI & EKSEKUTOR TERUNGKAP! FASE 2 TERBUKA",
      successMessage:
        "Tepat! Tablet Bima bukan jatuh di depan loker 12, melainkan ditekan keras di dalam Ruang Ekskul Konten Kreatif oleh Daffa Rizky saat pintu ruangan lupa dikunci oleh Alya.",
    },
    {
      id: "obj-phase-2",
      phase: 2,
      title: "Fase 2: Mengungkap Dalang Utama & Pembungkam Korban",
      question:
        "Daffa mengaku hanya disuruh menakut-nakuti Bima dan tidak berani menyentuh layar aplikasi gambar. Siapakah Dalang Utama yang mengirim ancaman ke Bima dan menghapus file lombanya?",
      instruction:
        "Tentukan SATU (1) tersangka Pelaku Utama (Mastermind) beserta DUA (2) bukti tak terbantahkan.",
      type: "killer_and_reasons",
      correctKillerId: "suspect-nadin",
      requiredReasonCount: 2,
      reasonOptions: [
        {
          id: "r2-slip",
          label: "Nadin Keceplosan Soal File Lomba Terhapus",
          detail:
            "Nadin menyebut 'file lombanya yang ikut terhapus', padahal Bima hanya mengaku menjatuhkan tablet dan tidak pernah bilang filenya hilang.",
        },
        {
          id: "r2-konter",
          label: "Pembeli Kartu Perdana Ber-Badge MPK & Parfum Vanila",
          detail:
            "Catatan konter Pak Maman cocok dengan tisu basah beraroma vanila di Ruang Ekskul dan isi agenda pribadi Nadin.",
        },
        {
          id: "r2-alya-iri",
          label: "Alya Kembali Diam-diam dari Kafe",
          detail:
            "Alya iri dengan kemampuan gambar Bima sehingga kembali diam-diam dari kafe untuk menghapus file lomba.",
        },
        {
          id: "r2-daffa-bohong",
          label: "Daffa Berbohong & Membeli Kartu Perdana Sendiri",
          detail:
            "Daffa pura-pura menangis dan dialah yang sebenarnya membeli nomor baru untuk mengancam Bima.",
        },
      ],
      validReasonIds: ["r2-slip", "r2-konter"],
      hints: [
        {
          level: 1,
          title: "Petunjuk 1 — Cermati Wawancara Nadin",
          text: "Perhatikan detail ucapan Nadin saat diwawancara (Peran Interogator) dan bandingkan dengan pengakuan awal Bima di Briefing Kasus.",
        },
        {
          level: 2,
          title: "Petunjuk 2 — Badge MPK & Aroma Vanila",
          text: "Cocokkan ciri pembeli kartu perdana di konter depan sekolah (badge MPK & aroma vanila) dengan temuan tisu basah di Ruang Ekskul serta coretan agenda milik Nadin.",
        },
        {
          level: 3,
          title: "Petunjuk 3 — Kunci Akhir",
          text: "Nadin Putri keceplosan tahu soal file lomba yang terhapus padahal Bima tidak pernah menceritakannya, dan bukti pembeli kartu perdana ber-badge MPK serta buku agendanya mengunci Nadin sebagai dalangnya.",
        },
      ],
      successHeadline: "KASUS SELESAI — PELAKU UTAMA TERBONGKAR!",
      successMessage:
        "Luar biasa! Kalian berhasil membongkar manipulasi Nadin Putri. Dengan bukti ini, Guru BK segera mendampingi Bima di ruang konseling yang aman serta memulihkan hak keikutsertaan Bima di Lomba Desain Nasional.",
    },
  ],
  debrief: {
    killerName: "Nadin Putri (Pengurus MPK — Kelas 11 Bahasa)",
    summary:
      "Nadin Putri yang dikenal ramah dan menjadi tempat curhat justru memanfaatkan rasa takut dan ketidakpercayaan diri Bima demi mengamankan posisi dirinya sebagai kandidat siswa teladan untuk jalur undangan PTN. Nadin membeli kartu perdana baru untuk mengancam Bima agar datang ke Ruang Ekskul, memanipulasi Daffa (yang ingin diakui geng populer) untuk merusak layar tablet Bima, lalu masuk setelah Daffa pergi untuk menghapus permanen proyek lomba Bima menggunakan tisu basah sebelum berpura-pura menjadi penolong di depan loker 12.",
    timeline: [
      {
        time: "13 Okt 2026",
        event:
          "Nadin mendengarkan curhatan Bima tentang ketakutannya menjadi bahan ejekan, lalu mencatat rencana di buku agendanya untuk menyingkirkan Bima dari persaingan prestasi sekolah.",
      },
      {
        time: "14 Okt, 14:50 WIB",
        event:
          "Nadin membeli kartu perdana baru di Konter Pulsa Pak Maman depan sekolah dengan uang pas Rp 20.000.",
      },
      {
        time: "14 Okt, 15:10 – 15:13 WIB",
        event:
          "Nadin mengirim DM anonim menyuruh Daffa menekan tablet Bima di Ruang Ekskul yang pintunya lupa dikunci Alya, lalu mengancam Bima lewat WhatsApp agar datang ke ruang ekskul.",
      },
      {
        time: "14 Okt, 15:14 – 15:30 WIB",
        event:
          "Daffa menekan layar tablet Bima dengan tumpukan buku paket tebal hingga retak. Bima yang ketakutan lari keluar meninggalkan tabletnya yang masih menyala.",
      },
      {
        time: "14 Okt, 15:31 – 15:45 WIB",
        event:
          "Nadin masuk berpapasan dengan Daffa, memakai tisu basah beraroma vanila untuk menghapus folder proyek lomba Bima, menaruh tablet di depan loker 12, lalu berpura-pura menenangkan Bima hingga akhirnya keceplosan saat diwawancara.",
      },
    ],
    keyDeductions: [
      {
        title: "1. Serpihan Kaca & Alibi Perpustakaan",
        explanation:
          "Serpihan kaca pelindung layar di bawah meja Ruang Ekskul (bukan di koridor loker 12) dan kesaksian Bu Ratna membuktikan Daffa merusak tablet Bima di Ruang Ekskul pukul 15:14–15:30 WIB.",
      },
      {
        title: "2. Jejak Konter Pulsa & Tisu Basah Vanila",
        explanation:
          "Catatan konter pulsa depan sekolah (siswi ber-badge MPK & parfum vanila) yang cocok dengan tisu basah di Ruang Ekskul membuktikan Nadin berada di lokasi penghapusan file.",
      },
      {
        title: "3. Slip of the Tongue & Buku Agenda MPK",
        explanation:
          "Nadin keceplosan menyebut 'file lombanya yang ikut terhapus' padahal Bima hanya mengaku menjatuhkan tablet, selaras dengan motif tertulis di buku agenda MPK miliknya.",
      },
    ],
  },
};
