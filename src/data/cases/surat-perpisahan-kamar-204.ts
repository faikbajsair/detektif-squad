import { CasePack } from "@/types/game";

export const suratPerpisahanKamar204Case: CasePack = {
  id: "case-018-surat-kamar-204",
  slug: "surat-perpisahan-kamar-204",
  title: "Surat Perpisahan di Kamar 204",
  originalTitle:
    "Surat Perpisahan di Kamar 204 (The Unresolved Grief — Original Indonesia)",
  tagline:
    "Ketika luka masa lalu seseorang dijadikan topeng sempurna agar tak seorang pun mencarinya.",
  genre: "Murder Mystery",
  difficulty: "medium",
  difficultyLabel: "Detective (Medium • Psikologi & Empati)",
  estimatedMinutes: 25,
  minPlayers: 1,
  maxPlayers: 6,
  requiresLogin: false,
  available: true,
  coverGradient: "from-slate-900 via-indigo-950 to-teal-950",
  coverImage: "/images/cases/case-06-surat-kamar-204.svg",
  briefing: {
    caseNumber: "KASUS-ASRAMA-06",
    headline:
      "Hilangnya Mahasiswi Kamar 204 & Kejanggalan di Balik Pesan Perpisahan",
    intro:
      "Minggu pagi, 19 Oktober 2026 pukul 07.30 WIB, penghuni Kos Putri Melati digemparkan oleh hilangnya Naya Kusuma (21), mahasiswi Arsitektur semester 6 yang tinggal di Kamar 204. Di meja belajarnya tergeletak secarik surat perpisahan bernada putus asa yang membuat banyak orang langsung menyimpulkan Naya pergi atas kemauannya sendiri karena duka lama (setahun lalu kakaknya meninggal). Namun, sahabatnya merasa ada yang sangat janggal: Naya sudah 3 bulan rutin konseling dan justru sedang bersemangat menghadapi presentasi final sayembara desain pagi ini! Periksa pola tulisan tangan, rutinitas obat/vitamin harian, dan barang pribadi yang tertinggal—ungkap kebenarannya dan temukan Naya sebelum terlambat!",
    victimName: "Naya Kusuma (21) — Dilaporkan Hilang",
    victimInfo:
      "Mahasiswi Arsitektur semester 6 yang sedang dalam masa pemulihan duka dengan pendampingan psikolog kampus, serta desainer utama tim sayembara.",
    location: "Kos Putri Melati (Kamar 204) & Studio Kampus Teknik, Bandung",
    timeOfIncident: "Sabtu, 18 Oktober 2026 (19:00 – 22:15 WIB)",
  },
  roles: [
    {
      id: "role-forensic",
      name: "Pemeriksa TKP & Pola Tulisan",
      shortTitle: "TKP & Grafologi",
      description:
        "Memegang hasil olah TKP Kamar 204, perbandingan pola tulisan tangan, pemeriksaan strip obat rutin, serta dokumen formulir studio.",
      accentColor: "text-amber-400 border-amber-500/40 bg-amber-500/10",
    },
    {
      id: "role-interrogator",
      name: "Pewawancara Saksi & Penghuni Kos",
      shortTitle: "Pewawancara",
      description:
        "Memegang wawancara teman sekos (Vina), Ibu Kos (Bu Ratih), penjaga studio kampus, serta konfrontasi langsung tersangka.",
      accentColor: "text-sky-400 border-sky-500/40 bg-sky-500/10",
    },
    {
      id: "role-intel",
      name: "Analis Jurnal & Pesan Pribadi",
      shortTitle: "Jurnal & Pesan",
      description:
        "Memegang buku jurnal pemulihan Naya, arsip pesan WhatsApp terakhir, tiket seminar, serta bukti alibi para saksi.",
      accentColor: "text-emerald-400 border-emerald-500/40 bg-emerald-500/10",
    },
  ],
  suspects: [
    {
      id: "suspect-gilang",
      name: "Gilang Mahendra (23)",
      role: "Asisten Dosen & Ketua Tim Sayembara",
      initials: "GM",
      avatarColor: "bg-indigo-900 text-indigo-100",
      shortBio:
        "Senior Naya yang memimpin proyek sayembara berhadiah pendanaan Rp 150 juta. Mengaku terakhir bertemu Naya kemarin sore pukul 17:00 di studio kampus, lalu lembur sendirian di studio hingga pukul 22:00 WIB.",
    },
    {
      id: "suspect-vina",
      name: "Vina Oktaviani (21)",
      role: "Tetangga Kamar 203 & Teman Sekelas",
      initials: "VO",
      avatarColor: "bg-amber-900 text-amber-100",
      shortBio:
        "Teman dekat Naya yang sempat meminjam uang Naya Rp 2 juta bulan lalu dan belum sempat melunasi. Mengaku melihat Naya pukul 19:00 lalu pergi belajar di kafe pukul 19:30–22:00 WIB.",
    },
    {
      id: "suspect-dimas",
      name: "Dimas Pratama (22)",
      role: "Mantan Pacar Naya",
      initials: "DP",
      avatarColor: "bg-slate-700 text-amber-200",
      shortBio:
        "Pernah menghilang (ghosting) saat Naya berduka setahun lalu. Kemarin malam datang ke depan gerbang kos pukul 19:45 WIB untuk meminta maaf, namun mengaku langsung pulang karena ditolak Naya.",
    },
    {
      id: "suspect-ratih",
      name: "Bu Ratih (52)",
      role: "Pemilik Kos Putri Melati",
      initials: "BR",
      avatarColor: "bg-rose-900 text-rose-100",
      shortBio:
        "Ibu kos yang disiplin mengunci gerbang pukul 21:30 WIB. Mengaku sempat melihat tamu pria berjaket almamater datang ke pintu samping kos pukul 20:15 WIB.",
    },
  ],
  evidence: [
    // ==================== FASE 1 ====================
    {
      id: "ev-1a",
      phase: 1,
      title: "Olah TKP Kamar 204 & Analisis Tulisan Tangan",
      subtitle: "Pemeriksaan Barang Tertinggal, Obat Rutin & Surat Perpisahan",
      category: "forensic",
      roleId: "role-forensic",
      metadata: [
        {
          label: "Barang Tertinggal",
          value: "Kacamata minus -4.5 di meja belajar + sepatu favorit baru dicuci di balkon",
        },
        {
          label: "Strip Vitamin / Obat Konseling",
          value: "Dosis pagi & sore 18 Okt SUDAH DIMINUM teratur sesuai jadwal psikolog",
        },
        {
          label: "Format Surat Perpisahan",
          value: "Tanggal ditulis '18 Okt' dengan goresan huruf 'g' tajam lurus ke bawah",
        },
      ],
      handwrittenDoc: {
        paperTitle: "Surat Perpisahan di Meja Belajar Kamar 204",
        dateLabel: "Tertulis: '18 Okt' (Bukan '18/10'!)",
        forensicTag: "Grafologi: Huruf 'g' Tajam ke Bawah",
        lines: [
          "18 Okt",
          "Maaf aku sudah tidak kuat lagi dengan semua ini.",
          "Jangan cari aku. Biarkan aku pergi sendiri.",
        ],
      },
      paragraphs: [
        "• Kacamata minus -4.5 milik Naya tertinggal rapi di samping cangkir teh hangat yang baru diminum separuh—Naya tidak mungkin bepergian jauh sendirian di malam hari tanpa kacamatanya!",
        "• Berbeda dari narasi 'menyerah', di meja terdapat tiket cetak Seminar Arsitektur untuk minggu depan dan sepatu kanvasnya baru selesai dicuci untuk presentasi hari ini.",
        "• Surat di meja bertuliskan: '18 Okt — Maaf aku sudah tidak kuat lagi dengan semua ini. Jangan cari aku.' Namun perbandingan grafologi awal dengan buku kuliah Naya menunjukkan kejanggalan: Naya SELALU menulis tanggal dengan format '18/10' dan huruf 'g' melingkar bulat ke kiri!",
      ],
    },
    {
      id: "ev-1b",
      phase: 1,
      title: "Wawancara Vina (Kamar 203) & Bu Ratih (Ibu Kos)",
      subtitle: "Kesaksian Malam Sebelum Naya Menghilang (18 Okt 2026)",
      category: "interview",
      roleId: "role-interrogator",
      interview: [
        {
          id: "vn-1",
          speaker: "Vina Oktaviani (Kamar 203)",
          text: "Aku memang masih punya utang Rp 2 juta ke Naya, tapi hubungan kami baik-baik aja! Jam 19:00 sebelum aku ke kafe (ada struk kafe 19:35–22:00), Naya justru kelihatan lega dan semangat banget nyiapin berkas presentasi sayembara besok pagi.",
          isKeyClue: true,
        },
        {
          id: "rt-1",
          speaker: "Bu Ratih (Ibu Kos)",
          text: "Jam 20:15 saya lihat ada mahasiswa pria pakai jaket almamater berdiri di pintu samping kos bawa kardus maket. Sekitar 15 menit kemudian Naya keluar terburu-buru berjalan di samping pria itu, mukanya tegang banget dan nggak pakai kacamata. Saya kira cuma antar maket sebentar.",
          isKeyClue: true,
        },
      ],
    },
    {
      id: "ev-1c",
      phase: 1,
      title: "Jurnal Pemulihan Naya & Chat WA Dimas",
      subtitle: "Catatan Harian Konseling & Verifikasi Alibi Mantan Pacar",
      category: "document",
      roleId: "role-intel",
      metadata: [
        { label: "Format Tanggal Asli Naya", value: "'18/10' (huruf 'g' membulat ke kiri)" },
        { label: "Struk Parkir Dimas", value: "Indomaret Dago (3 km dari kos) — 18 Okt, 19:55 WIB" },
      ],
      handwrittenDoc: {
        paperTitle: "Buku Jurnal Pemulihan Asli — Naya Kusuma",
        dateLabel: "Tertulis: '18/10' (Format Asli Naya)",
        forensicTag: "Grafologi: Huruf 'g' Membulat ke Kiri",
        lines: [
          "Sesi konseling minggu ini bikin aku jauh lebih kuat. Duka atas kepergian Kakak bukan alasan untuk terus menyalahkan diri.",
          "Besok pagi di presentasi sayembara, aku akan klarifikasi ke juri kenapa namaku sebagai perancang utama mendadak dihapus dari proposal tim. Aku tidak mau diam lagi.",
        ],
        signature: "Naya",
      },
      paragraphs: [
        "• Jurnal Pemulihan Naya (18/10): 'Sesi konseling minggu ini bikin aku jauh lebih kuat. Aku sadar duka atas kepergian Kakak bukan alasan untuk terus menyalahkan diri. Besok pagi di presentasi sayembara, aku akan klarifikasi ke juri kenapa namaku sebagai perancang utama mendadak dihapus dari proposal tim. Aku tidak mau diam lagi.'",
      ],
      whatsappChat: {
        chatTitle: "Dimas Pratama",
        subtitle: "Arsip Chat WhatsApp — 18 Okt 2026",
        messages: [
          {
            id: "dm-1",
            sender: "Dimas Pratama",
            text: "Nay, aku di depan gerbang kos. Boleh ngobrol 5 menit aja? Aku mau minta maaf soal tahun lalu.",
            time: "19:45",
          },
          {
            id: "dm-2",
            sender: "Naya Kusuma",
            text: "Maaf Dim, aku udah berdamai sama masa lalu dan besok pagi aku ada presentasi penting. Tolong pulang ya.",
            time: "19:48",
            isMine: true,
          },
          {
            id: "dm-3",
            sender: "Dimas Pratama",
            text: "Oke Nay, aku hargai keputusanmu. Sukses buat presentasi besok.",
            time: "19:49",
          },
        ],
      },
    },

    // ==================== FASE 2 ====================
    {
      id: "ev-2a",
      phase: 2,
      title: "Formulir Proposal Sayembara & Temuan Laci Studio",
      subtitle: "Uji Kecocokan Tulisan Tangan & Barang di Meja Kerja Gilang",
      category: "forensic",
      roleId: "role-forensic",
      metadata: [
        {
          label: "Dokumen Pembanding",
          value: "Formulir Pendaftaran Sayembara (ditulis tangan oleh Gilang Mahendra)",
        },
        {
          label: "Hasil Uji Grafologi",
          value: "Format tanggal '18 Okt' & huruf 'g' tajam lurus ke bawah — 100% IDENTIK dengan surat palsu!",
        },
        {
          label: "Temuan Laci Studio",
          value: "Gantungan kunci 'Vila Paman — Lembang' + draf proposal yang mencoret nama Naya",
        },
      ],
      paragraphs: [
        "• Pada formulir tulisan tangan milik Gilang Mahendra, cara penulisan tanggal ('18 Okt') dan tarikan huruf 'g' tajam lurus ke bawah cocok 100% dengan 'Surat Perpisahan' yang diletakkan di Kamar 204.",
        "• Di draf proposal final bernilai Rp 150 juta yang akan dipresentasikan pagi ini, nama Naya Kusuma telah dihapus total dan diganti hanya atas nama Gilang Mahendra sebagai perancang tunggal.",
      ],
    },
    {
      id: "ev-2b",
      phase: 2,
      title: "Kesaksian Penjaga Studio & Konfrontasi Gilang",
      subtitle: "Verifikasi Alibi Lembur 17:00–22:00 WIB di Kampus Teknik",
      category: "interview",
      roleId: "role-interrogator",
      interview: [
        {
          id: "pj-1",
          speaker: "Pak Dedi (Penjaga Studio Kampus)",
          text: "Mas Gilang tidak lembur penuh! Jam 19:50 dia keluar studio pakai jaket almamater sambil bawa kardus maket kosong dan masuk mobilnya. Dia baru balik lagi ke parkiran kampus jam 22:15 WIB!",
          isKeyClue: true,
        },
        {
          id: "gl-1",
          speaker: "Gilang Mahendra (gugup saat dikonfrontasi)",
          text: "Kalian nggak ngerti! Naya itu punya riwayat konseling psikolog, dia gampang stres! Kalau dia nekat ribut soal nama di depan juri besok, proyek Rp 150 juta ini bisa batal! Saya cuma... bawa dia 'menenangkan diri' sebentar jauh dari kampus sampai pengumuman pemenang selesai!",
          isKeyClue: true,
        },
      ],
    },
    {
      id: "ev-2c",
      phase: 2,
      title: "Pesan WA Umpan Pukul 20:05 WIB",
      subtitle: "Jejak Pesan Terakhir Sebelum Ponsel Naya Dimatikan",
      category: "document",
      roleId: "role-intel",
      whatsappChat: {
        chatTitle: "Kak Gilang (Ketua Tim Sayembara)",
        subtitle: "Pesan Terakhir di Cloud Backup Naya — 18 Okt 2026",
        messages: [
          {
            id: "gl-wa-1",
            sender: "Gilang Mahendra",
            text: "Nay, saya di pintu samping kos bawa kardus maket. Dosen pembimbing nunggu di mobil depan gang buat bahas perbaikan nama kamu di proposal. Turun sekarang ya, cuma 5 menit.",
            time: "20:05",
          },
          {
            id: "gl-wa-2",
            sender: "Naya Kusuma",
            text: "Sebentar Kak, aku turun sekarang.",
            time: "20:08",
            isMine: true,
          },
          {
            id: "gl-wa-3",
            sender: "Gilang Mahendra",
            text: "Kalau kamu coba teriak atau lapor soal revisi nama, satu angkatan bakal tahu kamu rutin ke psikolog karena trauma tahun lalu. Ikut saya tenang sampai besok siang.",
            time: "20:22",
          },
        ],
      },
    },
  ],
  objectives: [
    {
      id: "obj-phase-1",
      phase: 1,
      title: "Fase 1: Membongkar Kepalsuan Surat Perpisahan",
      question:
        "Surat perpisahan di Kamar 204 ternyata BUKAN ditulis Naya. Siapakah tersangka yang punya konflik langsung soal penghapusan nama Naya di proyek sayembara, dan pilih 2 bukti bahwa Naya TIDAK pergi secara sukarela?",
      instruction:
        "Pilih SATU (1) tersangka yang terlibat konflik proyek sayembara beserta DUA (2) bukti kuat bahwa surat itu rekayasa.",
      type: "killer_and_reasons",
      correctKillerId: "suspect-gilang",
      requiredReasonCount: 2,
      reasonOptions: [
        {
          id: "r1-tulisan-kacamata",
          label: "Pola Tulisan Beda, Kacamata -4.5 Tertinggal & Obat Rutin Diminum",
          detail:
            "Format tanggal surat ('18 Okt') & huruf 'g' tajam berbeda dari jurnal Naya ('18/10'), kacamata -4.5 tertinggal, obat diminum teratur, dan ada tiket seminar minggu depan.",
        },
        {
          id: "r1-jurnal-sayembara",
          label: "Jurnal Pemulihan Menyebut Konflik Penghapusan Nama Sayembara",
          detail:
            "Di jurnal 18/10, Naya justru semangat pulih dan berencana mengklarifikasi penghapusan namanya sebagai perancang utama proyek yang dipimpin Gilang.",
        },
        {
          id: "r1-utang-vina",
          label: "Vina Belum Membayar Utang Rp 2 Juta",
          detail:
            "Vina kesal ditagih utang sehingga ia memaksa Naya meninggalkan kos pukul 19:00.",
        },
        {
          id: "r1-dimas-gerbang",
          label: "Dimas Datang ke Gerbang Kos Pukul 19:45 WIB",
          detail:
            "Dimas memaksa Naya ikut dengannya meskipun ada struk parkir di Indomaret Dago pukul 19:55.",
        },
      ],
      validReasonIds: ["r1-tulisan-kacamata", "r1-jurnal-sayembara"],
      hints: [
        {
          level: 1,
          title: "Petunjuk 1 — Cek Barang Pribadi & Pola Tulisan",
          text: "Perhatikan kacamata minus -4.5, obat rutin, tiket seminar, dan perbedaan format tanggal ('18 Okt' vs '18/10') pada Bukti 1A dan Jurnal Naya (Bukti 1C).",
        },
        {
          level: 2,
          title: "Petunjuk 2 — Siapa Pemimpin Proyek Sayembara?",
          text: "Di Jurnal 18/10, Naya menulis akan mengklarifikasi penghapusan namanya di proposal sayembara besok pagi. Cek profil tersangka siapa ketua tim sayembara tersebut!",
        },
        {
          level: 3,
          title: "Petunjuk 3 — Jawaban Parsial",
          text: "Naya tidak kabur karena depresi (obat diminum teratur, kacamata tertinggal, tulisan surat palsu). Tersangka dengan konflik proyek sayembara adalah Gilang Mahendra.",
        },
      ],
      successHeadline: "SURAT TERBUKTI PALSU! FASE 2 TERBUKA",
      successMessage:
        "Tepat! Naya tidak sedang menyerah—ia justru sedang pulih dan hendak memperjuangkan hak karyanya. Polisi & tim segera memeriksa studio kampus Gilang Mahendra!",
    },
    {
      id: "obj-phase-2",
      phase: 2,
      title: "Fase 2: Menangkap Pemalsu Surat & Menyelamatkan Naya",
      question:
        "Buktikan siapa Pelaku Utama yang memalsukan surat perpisahan dan mengintimidasi Naya menggunakan stigma kesehatan mentalnya!",
      instruction:
        "Pilih SATU (1) Pelaku Utama beserta DUA (2) bukti tak terbantahkan agar tim bisa segera menyelamatkan Naya di Lembang.",
      type: "killer_and_reasons",
      correctKillerId: "suspect-gilang",
      requiredReasonCount: 2,
      reasonOptions: [
        {
          id: "r2-grafologi-gilang",
          label: "Uji Grafologi Formulir Gilang 100% Identik dengan Surat Palsu",
          detail:
            "Format tanggal '18 Okt' dan tarikan huruf 'g' tajam lurus ke bawah pada formulir Gilang cocok persis dengan surat di Kamar 204.",
        },
        {
          id: "r2-alibi-studio",
          label: "Alibi Studio Palsu (Keluar 19:50–22:15) & WA Intimidasi",
          detail:
            "Pak Dedi melihat Gilang keluar berjaket almamater membawa kardus maket (cocok dengan kesaksian Bu Ratih 20:15) + pesan WA yang mengancam menyebarkan riwayat konseling Naya.",
        },
        {
          id: "r2-ratih-kunci",
          label: "Bu Ratih Sengaja Membiarkan Gerbang Terbuka",
          detail:
            "Bu Ratih bersekongkol membantu pemalsuan surat perpisahan di kamar kos.",
        },
        {
          id: "r2-vina-kafe",
          label: "Vina Menulis Surat Perpisahan Sebelum ke Kafe",
          detail:
            "Vina memalsukan surat untuk menghindari utang Rp 2 juta kepada Naya.",
        },
      ],
      validReasonIds: ["r2-grafologi-gilang", "r2-alibi-studio"],
      hints: [
        {
          level: 1,
          title: "Petunjuk 1 — Cocokkan Tulisan Tangan Formulir",
          text: "Lihat hasil uji grafologi pada formulir sayembara milik Gilang (Bukti 2A) dan bandingkan dengan surat perpisahan di Kamar 204.",
        },
        {
          level: 2,
          title: "Petunjuk 2 — Cocokkan Jam Keluar Studio & Pesan WA",
          text: "Pak Dedi melihat Gilang keluar studio pukul 19:50 berjaket almamater membawa kardus maket—cocok dengan tamu pria yang dilihat Bu Ratih pukul 20:15!",
        },
        {
          level: 3,
          title: "Petunjuk 3 — Kunci Akhir",
          text: "Gilang Mahendra terbukti memalsukan surat (grafologi 100% cocok), berbohong soal lembur studio, dan mengintimidasi Naya dengan ancaman menyebarkan riwayat konselingnya.",
        },
      ],
      successHeadline: "NAYA DITEMUKAN SELAMAT — PELAKU DITANGKAP!",
      successMessage:
        "Kerja luar biasa! Berbekal petunjuk kunci vila Lembang, polisi segera menemukan Naya dalam keadaan selamat. Hak karya Naya dipulihkan dan Gilang diproses secara hukum & kode etik kampus.",
    },
  ],
  debrief: {
    killerName: "Gilang Mahendra (Asisten Dosen & Ketua Tim Sayembara)",
    summary:
      "Naya Kusuma ditemukan dalam keadaan selamat di vila kosong milik paman Gilang di Lembang. Gilang menghapus nama Naya dari proposal sayembara bernilai Rp 150 juta agar ia menguasai seluruh dana dan kredit proyek. Saat mengetahui Naya akan melapor ke juri, Gilang mengeksploitasi stigma kesehatan mental: ia memancing Naya keluar kamar dengan alasan dosen pembimbing, mengintimidasi Naya dengan ancaman menyebarkan riwayat konseling psikolognya, lalu meletakkan surat perpisahan palsu di Kamar 204 agar semua orang mengira Naya pergi sendiri karena depresi.",
    timeline: [
      {
        time: "18 Okt, 19:00 WIB",
        event:
          "Naya meminum vitamin/obat konseling sore secara teratur, mencuci sepatu untuk presentasi besok, dan menulis di jurnal pemulihannya bahwa ia siap memperjuangkan hak karyanya.",
      },
      {
        time: "18 Okt, 19:45 – 19:55 WIB",
        event:
          "Dimas datang ke gerbang kos minta maaf; Naya menolak dengan tenang dan tegas, lalu Dimas langsung pulang (terbukti dari struk parkir 19:55 WIB).",
      },
      {
        time: "18 Okt, 19:50 – 20:15 WIB",
        event:
          "Gilang keluar dari studio kampus berjaket almamater membawa kardus maket kosong, memancing Naya lewat WA pukul 20:05 agar turun terburu-buru (hingga kacamata -4.5 tertinggal), lalu menyelinap menaruh surat perpisahan palsu di Kamar 204.",
      },
      {
        time: "18 Okt, 20:22 – 22:15 WIB",
        event:
          "Gilang mengintimidasi Naya memakai stigma riwayat konselingnya, membawa Naya ke vila kosong di Lembang, lalu kembali ke kampus pukul 22:15 WIB.",
      },
      {
        time: "19 Okt, Pagi",
        event:
          "Tim detektif membongkar kepalsuan surat lewat analisis grafologi, kacamata tertinggal, dan rutinitas pemulihan Naya—berhasil menyelamatkan Naya tepat waktu!",
      },
    ],
    keyDeductions: [
      {
        title: "1. Tanda Pemulihan Nyata vs Narasi Palsu",
        explanation:
          "Kacamata minus -4.5 tertinggal, obat/vitamin rutin tetap diminum, sepatu baru dicuci, dan tiket seminar minggu depan membuktikan Naya sedang merencanakan masa depan—bukan menyerah.",
      },
      {
        title: "2. Analisis Grafologi ('18 Okt' & Huruf 'g' Tajam)",
        explanation:
          "Naya selalu menulis tanggal '18/10' dengan huruf 'g' membulat ke kiri. Format '18 Okt' dan huruf 'g' tajam lurus ke bawah pada surat palsu cocok 100% dengan tulisan tangan Gilang di formulir sayembara.",
      },
      {
        title: "3. Edukasi & Etika Kesehatan Mental",
        explanation:
          "Menjalani konseling psikolog adalah langkah berani untuk pulih, bukan aib yang boleh dipakai untuk mengintimidasi. Kepekaan teman & lingkungan terhadap detail perubahan perilaku orang terdekat dapat menyelamatkan nyawa dan keadilan.",
      },
    ],
  },
};
