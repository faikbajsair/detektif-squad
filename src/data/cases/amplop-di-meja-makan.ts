import { CasePack } from "@/types/game";

export const amplopDiMejaMakanCase: CasePack = {
  id: "case-016-amplop-meja-makan",
  slug: "amplop-di-meja-makan",
  title: "Amplop Cokelat di Meja Makan",
  originalTitle: "Amplop Cokelat di Meja Makan (Original Indonesia — Drama Keluarga)",
  tagline:
    "Ketika diam dianggap mengalah, dan campur tangan dibungkus atas nama perhatian.",
  genre: "Murder Mystery",
  difficulty: "medium",
  difficultyLabel: "Detective (Medium • Drama Keluarga)",
  estimatedMinutes: 30,
  minPlayers: 1,
  maxPlayers: 6,
  requiresLogin: false,
  available: true,
  coverGradient: "from-amber-950 via-stone-900 to-rose-950",
  coverImage: "/images/cases/case-04-amplop-meja-makan.svg",
  briefing: {
    caseNumber: "KASUS-KELUARGA-04",
    headline: "Tuduhan Perselingkuhan di Acara Keluarga & Siapa Pengirim Amplop Anonim?",
    intro:
      "Minggu pagi, 12 Oktober 2026 pukul 06.45 WIB, suasana sarapan keluarga besar di rumah Arif dan Sari mendadak pecah. Sebuah amplop cokelat tanpa nama tergeletak di tengah meja makan, tepat di hadapan semua orang. Di dalamnya terdapat foto cetak 4R yang memperlihatkan Arif (37) duduk berdua dengan rekan sekantornya, Ratna (31), di sebuah warung kopi pinggir jalan, disertai secarik surat tuduhan perselingkuhan. Sari (34) langsung terpancing emosi dan menuntut penjelasan tegas, sementara Arif yang terbiasa merasa bersalah dan menghindar hanya tertunduk diam. Di saat yang sama, Ibu Mertua (Bu Endang) malah menyudutkan Sari karena dianggap terlalu emosional. Tanpa mengandalkan peretasan atau teknologi canggih—hanya lewat barang bukti fisik, kuitansi kertas, dan kesaksian penghuni rumah—ungkap kebenaran di balik foto itu serta siapa dalang yang sengaja meletakkan amplop tersebut!",
    victimName: "Keutuhan Rumah Tangga Arif & Sari",
    victimInfo:
      "Arif (suami yang cenderung mengalah & lari dari konflik) dan Sari (istri yang tertekan campur tangan mertua & mendambakan ketegasan suami), bersama putra mereka Raka (13).",
    location: "Rumah Keluarga Arif & Sari, Kawasan Perumahan Tenang, Bandung",
    timeOfIncident: "10 Okt 2026 (17:15 WIB) – 12 Okt 2026 (06:45 WIB)",
  },
  roles: [
    {
      id: "role-forensic",
      name: "Pemeriksa Bukti Fisik & Nota",
      shortTitle: "Bukti Fisik",
      description:
        "Memegang amplop cokelat & foto cetak 4R, kuitansi bengkel/warung kopi kertas, serta buku catatan arisan dan temuan fisik rumah.",
      accentColor: "text-amber-400 border-amber-500/40 bg-amber-500/10",
    },
    {
      id: "role-interrogator",
      name: "Pendengar & Pewawancara Keluarga",
      shortTitle: "Pewawancara",
      description:
        "Memegang percakapan mendalam dengan Arif, Ratna, Bu Endang, Mbak Lina (sesama menantu), Bi Inah (ART), dan Raka (anak laki-laki Sari).",
      accentColor: "text-sky-400 border-sky-500/40 bg-sky-500/10",
    },
    {
      id: "role-intel",
      name: "Analis Catatan & Jadwal Rumah",
      shortTitle: "Catatan Rumah",
      description:
        "Memegang kalender dinding dapur, tiket kereta kertas, buku saku pribadi Arif, serta perbandingan detail tulisan & kebiasaan keluarga.",
      accentColor: "text-emerald-400 border-emerald-500/40 bg-emerald-500/10",
    },
  ],
  suspects: [
    {
      id: "suspect-arif",
      name: "Arif Hidayat (37)",
      role: "Suami — Staf Administrasi Kantor",
      initials: "AH",
      avatarColor: "bg-slate-700 text-amber-200",
      shortBio:
        "Pria yang selalu merasa bersalah, mudah mengalah, dan memilih diam/menghindar saat bertengkar. Sempat merasa nyaman mengobrol dengan Ratna karena tenang, namun tetap mencintai Sari dan ingin mempertahankan pernikahannya.",
    },
    {
      id: "suspect-ratna",
      name: "Ratna Kusuma (31)",
      role: "Orang Ketiga — Rekan Sekantor Arif",
      initials: "RK",
      avatarColor: "bg-indigo-900 text-indigo-100",
      shortBio:
        "Rekan kerja yang ramah dan menjadi tempat nyaman Arif bercerita. Sempat berharap pada perhatian kecil Arif, namun mengaku berangkat ke luar kota sejak 11 Oktober siang.",
    },
    {
      id: "suspect-lina",
      name: "Lina Kartika (36)",
      role: "Sesama Menantu Perempuan (Istri Kakak Arif)",
      initials: "LK",
      avatarColor: "bg-amber-900 text-amber-100",
      shortBio:
        "Menantu yang selalu dipuji penurut oleh Bu Endang dan kerap berseteru dingin dengan Sari. Mengaku menginap di kamar tamu semalam dan tidak pernah pergi ke kawasan Jalan Melati.",
    },
    {
      id: "suspect-endang",
      name: "Bu Endang (63)",
      role: "Ibu Mertua Arif & Sari",
      initials: "BE",
      avatarColor: "bg-rose-900 text-rose-100",
      shortBio:
        "Ibu Arif yang sangat dominan dan sering ikut campur urusan rumah tangga, dapur, hingga pengasuhan Raka. Kerap menyindir Sari terlalu keras kepala dan membandingkannya dengan Lina.",
    },
  ],
  evidence: [
    // ==================== FASE 1 ====================
    {
      id: "ev-1a",
      phase: 1,
      title: "Amplop Cokelat, Foto 4R & Surat Anonim",
      subtitle: "Barang Bukti Fisik di Meja Makan (12 Okt 2026, 06:45 WIB)",
      category: "forensic",
      roleId: "role-forensic",
      metadata: [
        {
          label: "Cap Belakang Foto",
          value: "Studio Cetak Kilat Melati — 11 Okt 2026, 16:40 WIB",
        },
        {
          label: "Jenis Kertas Surat",
          value: "Kertas HVS bergaris tipis merek 'Sinar' (sobekan buku)",
        },
        {
          label: "Ciri Fisik Khusus",
          value: "Tercium aroma kuat minyak kayu putih di lipatan amplop",
        },
      ],
      handwrittenDoc: {
        paperTitle: "Surat Anonim di Dalam Amplop Cokelat (Sobekan Buku 'Sinar')",
        dateLabel: "Ditemukan: Minggu, 12 Okt 2026 — 06:45 WIB",
        forensicTag: "Aroma Minyak Kayu Putih Kuat",
        lines: [
          "BUKA MATAMU, SARI.",
          "SUAMIMU LEBIH NYAMAN DENGAN PEREMPUAN LAIN DARIPADA ISTRI YANG SELALU MARAH-MARAH.",
        ],
      },
      paragraphs: [
        "• Foto cetak ukuran 4R memperlihatkan Arif duduk berhadapan dengan Ratna di meja kayu warung kopi pinggir jalan dengan dua gelas teh hangat dan jas hujan basah di kursi samping.",
        "• Isi surat tulisan tangan huruf kapital (disamarkan): 'BUKA MATAMU, SARI. SUAMIMU LEBIH NYAMAN DENGAN PEREMPUAN LAIN DARIPADA ISTRI YANG SELALU MARAH-MARAH.'",
      ],
    },
    {
      id: "ev-1b",
      phase: 1,
      title: "Kuitansi Bengkel, Struk Kertas & Buku Saku Arif",
      subtitle: "Pemeriksaan Dompet & Catatan Tangan Pribadi Arif Hidayat",
      category: "document",
      roleId: "role-forensic",
      metadata: [
        { label: "Kuitansi Bengkel", value: "Bengkel Pak Ujang — 10 Okt 2026, 16:50 WIB (Ganti Busi Motor)" },
        { label: "Struk Warung Kopi", value: "Warung Teh Mang Dadang — 10 Okt 2026, 17:15 WIB (2 Teh Hangat, Rp 12.000)" },
      ],
      physicalReceipt: {
        merchantName: "WARUNG TEH MANG DADANG & BENGKEL PAK UJANG",
        receiptType: "Struk Kertas & Kuitansi",
        dateTime: "10 Okt 2026 • 16:50 – 17:15 WIB",
        stampText: "LUNAS",
        items: [
          { label: "Ganti Busi Motor (Bengkel Pak Ujang, 16:50)", value: "Rp 35.000" },
          { label: "2x Teh Hangat Manis (Warung Teh, 17:15)", value: "Rp 12.000" },
          { label: "Durasi Berteduh Hujan Deras", value: "± 20 Menit" },
        ],
        footerNote: "Catatan Buku Saku Arif (11 Okt): 'Sudah bicara baik-baik ke Ratna. Saya pilih Sari & Raka.'",
      },
      paragraphs: [
        "• Kuitansi bengkel dan struk warung kopi kertas membuktikan pertemuan Arif dan Ratna hanya berlangsung sekitar 20 menit saat hujan deras ketika motor Ratna mogok dekat kantor.",
        "• Di halaman terakhir buku saku catatan kerja Arif tertulis dengan pulpen biru: '11 Okt pagi — Aku sudah bicara baik-baik dengan Ratna. Aku akui sempat salah karena terlalu nyaman curhat, tapi aku tetap mencintai Sari dan Raka. Mulai hari ini aku jaga jarak dan memilih mempertahankan rumah tanggaku.'",
      ],
    },
    {
      id: "ev-1c",
      phase: 1,
      title: "Percakapan dengan Arif & Ratna",
      subtitle: "Klarifikasi Langsung & Tiket Kereta Kertas Ratna",
      category: "interview",
      roleId: "role-interrogator",
      metadata: [
        {
          label: "Bukti Fisik Ratna",
          value: "Boarding Pass Kereta Argo Parahyangan (Bandung–Jakarta, 11 Okt 14:00 WIB)",
        },
      ],
      interview: [
        {
          id: "ar-1",
          speaker: "Arif Hidayat (suara pelan, menunduk)",
          text: "Aku salah karena selama ini selalu kabur dan diam tiap Sari mau bicara serius. Saat di kantor Ratna selalu tenang mendengarkan, jadi aku sempat memberi perhatian kecil. Tapi demi Tuhan, aku tidak berselingkuh. Kemarin pagi aku sudah bilang ke Ratna untuk berhenti dekat. Aku tetap cinta Sari.",
          isKeyClue: true,
        },
        {
          id: "rt-1",
          speaker: "Ratna Kusuma",
          text: "Jujur saya memang nyaman dengan Mas Arif dan sempat berharap. Tapi kemarin pagi (11 Okt) dia sudah tegas bilang memilih istrinya. Saya kecewa, tapi saya tidak mungkin merusak rumah tangga orang. Lagipula sejak jam 14:00 kemarin saya sudah di kereta menuju rumah orang tua saya di Jakarta—ini tiket kertasnya.",
          isKeyClue: true,
        },
      ],
    },
    {
      id: "ev-1d",
      phase: 1,
      title: "Kesaksian Bu Endang, Mbak Lina & Raka",
      subtitle: "Wawancara Penghuni Rumah Minggu Pagi (12 Okt 2026)",
      category: "interview",
      roleId: "role-interrogator",
      interview: [
        {
          id: "en-1",
          speaker: "Bu Endang (Ibu Mertua)",
          text: "Ibu sudah tidur sejak jam 9 malam, baru keluar jam 06:30 pas sarapan. Makanya Sari, jadi istri itu jangan emosian terus, lihat Mbak Lina yang selalu sabar dan nurut! Wajar kalau laki-laki cari tenang di luar.",
        },
        {
          id: "ln-1",
          speaker: "Lina Kartika (Sesama Menantu)",
          text: "Aku semalam tidur di kamar tamu dari jam 10 malam, baru bangun jam 06:45. Soal foto dari Studio Melati itu, aku nggak tahu apa-apa—aku bahkan nggak pernah main ke daerah Jalan Melati, kejauhan!",
          isKeyClue: true,
        },
        {
          id: "rk-1",
          speaker: "Raka (13 tahun, anak laki-laki Sari)",
          text: "Jangan terus-terusan nyalahin Ibu! Ibu selalu nangis sendiri di dapur kalau habis disindir Nenek sama Tante Lina. Tadi subuh jam 05:30 aku bangun mau bantu Ibu masak air, aku lihat ada bayangan orang buru-buru keluar dari ruang makan balik masuk ke arah KAMAR TAMU sambil bau minyak kayu putih!",
          isKeyClue: true,
        },
      ],
    },
    {
      id: "ev-1e",
      phase: 1,
      title: "Kalender Dinding Dapur & Catatan Keluarga",
      subtitle: "Jadwal Fisik Keluarga Besar Pekan Ini",
      category: "schedule",
      roleId: "role-intel",
      schedule: [
        {
          date: "10 Okt 2026",
          time: "16:30 – 17:45",
          scene: "Hujan deras; Arif lembur ringan & membantu motor Ratna mogok",
          castCrew: "Arif Hidayat, Ratna Kusuma",
          location: "Bengkel Pak Ujang & Warung Teh",
        },
        {
          date: "11 Okt 2026",
          time: "14:00 – 17:00",
          scene: "Arisan RT & Kumpul Ibu-Ibu (Lokasi: Rumah Bu RT, Jalan Melati No. 8)",
          castCrew: "Bu Endang & Mbak Lina Kartika",
          location: "Jalan Melati (100m dari Studio Cetak Kilat Melati)",
        },
        {
          date: "11 Okt 2026",
          time: "19:30 – 21:30",
          scene: "Makan Malam Keluarga Besar & Menginap di Rumah Arif–Sari",
          castCrew: "Bu Endang, Lina, Arif, Sari, Raka",
          location: "Rumah Arif & Sari",
        },
      ],
    },

    // ==================== FASE 2 ====================
    {
      id: "ev-2a",
      phase: 2,
      title: "Pengakuan Mbak Lina (Sesama Menantu)",
      subtitle: "Konfrontasi Setelah Jadwal Arisan Jalan Melati Terbongkar",
      category: "interview",
      roleId: "role-interrogator",
      interview: [
        {
          id: "ln-2",
          speaker: "Lina Kartika (terpojok, suara bergetar)",
          text: "Iya, aku ngaku! Tanggal 10 sore aku kebetulan lewat depan warung teh habis jemput anak les, aku lihat Arif sama perempuan lain lalu aku foto dari seberang jalan. Tanggal 11 sore pas arisan di Jalan Melati aku cetak fotonya di Studio Melati. Aku capek Sari selalu merasa paling benar di depan keluarga, jadi malamnya aku kasih foto itu diam-diam ke Bu Endang biar Ibu tahu!",
          isKeyClue: true,
        },
        {
          id: "ln-3",
          speaker: "Lina Kartika",
          text: "Tapi sumpah, BUKAN aku yang nulis surat kejam itu dan bukan aku yang naruh di meja makan subuh tadi! Aku nggak tahan bau minyak kayu putih, langsung pusing kalau menciumnya! Lagipula semalam aku tukar kamar sama Ibu—Ibu yang tidur di kamar tamu karena AC kamar utama terlalu dingin buat rematik Ibu!",
          isKeyClue: true,
        },
      ],
    },
    {
      id: "ev-2b",
      phase: 2,
      title: "Kesaksian Bi Inah (ART) & Raka",
      subtitle: "Kejadian Subuh Hari & Percakapan Malam Sebelumnya",
      category: "interview",
      roleId: "role-interrogator",
      interview: [
        {
          id: "in-1",
          speaker: "Bi Inah (Asisten Rumah Tangga)",
          text: "Benar, Pak. Semalam Ibu Endang yang tidur di kamar tamu dekat ruang makan karena kamar atas AC-nya kedinginan. Subuh jam 05:25 waktu saya baru buka pintu dapur, saya lihat Ibu Endang keluar dari ruang makan balik ke kamar tamu sambil mengoles minyak kayu putih ke lehernya.",
          isKeyClue: true,
        },
        {
          id: "rk-2",
          speaker: "Raka (13 tahun, menggenggam tangan Sari)",
          text: "Tadi malam jam 10 waktu aku ambil minum, aku sempat dengar Nenek bisik-bisik di teras ke Tante Lina: 'Biar saja foto ini ditaruh di meja makan besok pagi. Kalau Sari langsung meledak marah di depan semua orang, Arif akhirnya bakal sadar istrinya nggak bisa diatur dan mau dengerin Ibu lagi!' Aku bakal selalu dukung Ibu, apa pun yang terjadi!",
          isKeyClue: true,
        },
      ],
    },
    {
      id: "ev-2c",
      phase: 2,
      title: "Buku Catatan Arisan & Botol Minyak Kayu Putih",
      subtitle: "Pemeriksaan Fisik di Meja Nakas Kamar Tamu",
      category: "forensic",
      roleId: "role-forensic",
      metadata: [
        {
          label: "Temuan di Kamar Tamu",
          value: "Buku catatan arisan merek 'Sinar' + botol minyak kayu putih milik Bu Endang",
        },
        {
          label: "Uji Cocok Fisik",
          value: "Bekas sobekan halaman belakang buku cocok 100% dengan pinggiran surat anonim",
        },
      ],
      paragraphs: [
        "• Di atas nakas kamar tamu (tempat Bu Endang tidur semalam) ditemukan buku catatan arisan bergaris tipis merek 'Sinar'. Satu lembar di bagian belakangnya baru saja disobek—garis robekannya menyatu persis dengan kertas surat tuduhan di dalam amplop cokelat.",
        "• Di sebelah buku tersebut tergeletak botol minyak kayu putih yang tutupnya sedikit bocor, menjelaskan aroma kuat minyak kayu putih yang menempel pada lipatan amplop.",
      ],
    },
  ],
  objectives: [
    {
      id: "obj-phase-1",
      phase: 1,
      title: "Fase 1: Cek Fakta Foto & Pembongkaran Kebohongan Awal",
      question:
        "Ratna terbukti sedang di kereta ke Jakarta saat foto dicetak pukul 16:40 WIB. Siapakah anggota keluarga yang BERBOHONG tidak pernah pergi ke Jalan Melati (lokasi cetak foto)?",
      instruction:
        "Pilih SATU (1) tersangka yang berbohong soal Jalan Melati beserta DUA (2) bukti fisiknya.",
      type: "killer_and_reasons",
      correctKillerId: "suspect-lina",
      requiredReasonCount: 2,
      reasonOptions: [
        {
          id: "r1-kalender-melati",
          label: "Kalender Dapur Mencatat Arisan di Jalan Melati (14:00–17:00)",
          detail:
            "Lina mengaku tidak pernah ke Jalan Melati, padahal kalender dapur mencatat ia arisan di sana tepat saat foto dicetak pukul 16:40 WIB.",
        },
        {
          id: "r1-tiket-ratna",
          label: "Ratna Punya Tiket Kereta Kertas Pukul 14:00 WIB",
          detail:
            "Boarding pass kereta membuktikan Ratna sudah ke Jakarta, dan buku saku Arif membuktikan Arif sudah tegas memilih mempertahankan pernikahannya.",
        },
        {
          id: "r1-arif-diam",
          label: "Arif Tertunduk Diam Karena Merasa Bersalah",
          detail:
            "Sikap Arif yang diam saat dituduh membuktikan ia sendiri yang mencetak foto agar segera diceraikan.",
        },
        {
          id: "r1-raka-dapur",
          label: "Raka Bangun Subuh Membantu Ibunya",
          detail:
            "Raka berada di dekat ruang makan pukul 05:30 sehingga ia yang meletakkan amplop tersebut.",
        },
      ],
      validReasonIds: ["r1-kalender-melati", "r1-tiket-ratna"],
      hints: [
        {
          level: 1,
          title: "Petunjuk 1 — Cek Cap Belakang Foto & Kalender",
          text: "Lihat jam & lokasi pada cap belakang foto 4R (Studio Cetak Kilat Melati, 11 Okt 16:40 WIB), lalu cocokkan dengan Kalender Dinding Dapur.",
        },
        {
          level: 2,
          title: "Petunjuk 2 — Bandingkan Ucapan Lina & Tiket Ratna",
          text: "Ratna sudah naik kereta ke Jakarta sejak jam 14:00 WIB. Sementara Mbak Lina mengaku tidak pernah ke Jalan Melati—padahal jadwal arisannya ada di Jalan Melati!",
        },
        {
          level: 3,
          title: "Petunjuk 3 — Jawaban Parsial",
          text: "Lina Kartika berbohong soal Jalan Melati; ia hadir di arisan Jalan Melati tepat saat foto dicetak, sementara Ratna punya alibi tiket kereta.",
        },
      ],
      successHeadline: "KEBOHONGAN LINA TERBONGKAR! FASE 2 TERBUKA",
      successMessage:
        "Tepat! Mbak Lina mengakui ia yang memotret dan mencetak foto di Jalan Melati. Namun ada kejutan besar: Lina bersumpah bukan dia yang menulis surat kejam dan menaruh amplop itu subuh tadi!",
    },
    {
      id: "obj-phase-2",
      phase: 2,
      title: "Fase 2: Mengungkap Dalang Pemecah Rumah Tangga",
      question:
        "Lina hanya menyerahkan foto itu semalam dan alergi bau minyak kayu putih. Siapakah Dalang Utama yang menulis surat anonim dan menaruh amplop di meja makan subuh tadi?",
      instruction:
        "Pilih SATU (1) Dalang Utama beserta DUA (2) bukti fisik & kesaksian yang tak terbantahkan.",
      type: "killer_and_reasons",
      correctKillerId: "suspect-endang",
      requiredReasonCount: 2,
      reasonOptions: [
        {
          id: "r2-kertas-sinar",
          label: "Sobekan Buku Arisan 'Sinar' & Aroma Minyak Kayu Putih",
          detail:
            "Sobekan kertas buku arisan Bu Endang di kamar tamu cocok 100% dengan surat anonim, disertai bau minyak kayu putih miliknya.",
        },
        {
          id: "r2-tukar-kamar",
          label: "Bu Endang Tidur di Kamar Tamu & Ingin Memancing Emosi Sari",
          detail:
            "Bi Inah melihat Bu Endang keluar dari ruang makan pukul 05:25 ke kamar tamu, dan Raka mendengar rencana Nenek memancing Sari meledak di depan keluarga.",
        },
        {
          id: "r2-lina-bohong",
          label: "Lina Berpura-pura Alergi Minyak Kayu Putih",
          detail:
            "Lina mengarang cerita tukar kamar agar kesalahan jatuh ke Ibu Mertua.",
        },
        {
          id: "r2-ratna-kirim",
          label: "Ratna Menitipkan Amplop Lewat Pos Subuh",
          detail:
            "Ratna mengirim surat dari Jakarta agar Sari menceraikan Arif.",
        },
      ],
      validReasonIds: ["r2-kertas-sinar", "r2-tukar-kamar"],
      hints: [
        {
          level: 1,
          title: "Petunjuk 1 — Siapa yang Tidur di Kamar Tamu Semalam?",
          text: "Di Fase 1 Raka melihat pelaku masuk ke kamar tamu sambil berbau minyak kayu putih. Cek pengakuan Lina & kesaksian Bi Inah tentang siapa sebenarnya yang tidur di kamar tamu!",
        },
        {
          level: 2,
          title: "Petunjuk 2 — Cocokkan Kertas & Rencana Teras",
          text: "Periksa buku catatan arisan merek 'Sinar' di nakas kamar tamu dan dengarkan percakapan yang tak sengaja didengar Raka tadi malam.",
        },
        {
          level: 3,
          title: "Petunjuk 3 — Kunci Akhir",
          text: "Bu Endang (Ibu Mertua) yang tidur di kamar tamu, menyobek kertas buku arisannya untuk menulis surat anonim, dan menaruh amplop subuh hari agar Sari meledak emosi di depan semua orang.",
        },
      ],
      successHeadline: "KEBENARAN TERUNGKAP — RUMAH TANGGA DISELAMATKAN!",
      successMessage:
        "Luar biasa! Untuk pertama kalinya, Arif tidak lagi diam atau menghindar—ia berdiri tegas di samping Sari dan Raka, mengakui kekeliruannya di masa lalu, dan menetapkan batasan sehat dengan keluarga besar.",
    },
  ],
  debrief: {
    killerName: "Bu Endang (Ibu Mertua) — dengan foto awal dari Mbak Lina",
    summary:
      "Perselingkuhan yang dituduhkan sebenarnya tidak pernah terjadi: Arif memang sempat lengah dan nyaman mengobrol dengan Ratna karena lelah menghadapi konflik di rumah, namun ia tetap mencintai Sari dan sudah tegas menjaga jarak sejak 11 Oktober. Mbak Lina—yang sering berseteru dingin dengan Sari—memotret pertemuan singkat Arif dan Ratna di warung teh lalu mencetaknya di Jalan Melati dan menyerahkannya ke Bu Endang. Bu Endang yang terlalu dominan dan ingin tetap mengendalikan rumah tangga anaknya kemudian menulis surat tuduhan anonim dari sobekan buku arisannya dan meletakkannya di meja makan subuh hari agar Sari terpancing emosi di depan keluarga besar.",
    timeline: [
      {
        time: "10 Okt, 16:50 – 17:35 WIB",
        event:
          "Hujan deras, motor Ratna mogok dekat kantor. Arif membantu ke Bengkel Pak Ujang lalu berteduh 20 menit di warung teh. Mbak Lina yang kebetulan lewat memotret mereka dari seberang jalan.",
      },
      {
        time: "11 Okt, Pagi",
        event:
          "Arif sadar dirinya hampir melewati batas. Ia berbicara tegas kepada Ratna untuk menjaga jarak karena ia tetap mencintai Sari dan memilih mempertahankan rumah tangganya (tercatat di buku sakunya). Siangnya pukul 14:00, Ratna naik kereta ke Jakarta.",
      },
      {
        time: "11 Okt, 16:40 WIB",
        event:
          "Saat arisan di Jalan Melati bersama Bu Endang, Mbak Lina mencetak foto candid tersebut di Studio Cetak Kilat Melati.",
      },
      {
        time: "11 Okt, 22:00 WIB",
        event:
          "Mbak Lina menyerahkan foto itu diam-diam kepada Bu Endang. Raka tak sengaja mendengar Bu Endang merencanakan agar foto itu ditaruh di meja makan demi memancing ledakan emosi Sari. Malam itu Bu Endang bertukar kamar dan tidur di kamar tamu.",
      },
      {
        time: "12 Okt, 05:25 – 05:30 WIB",
        event:
          "Bu Endang menyobek kertas buku arisan merek 'Sinar', menulis surat tuduhan, lalu menaruh amplop cokelat beraroma minyak kayu putih di meja makan—terlihat sekilas oleh Bi Inah dan Raka.",
      },
    ],
    keyDeductions: [
      {
        title: "1. Arif Memilih Keluarga & Ratna Punya Alibi Kuat",
        explanation:
          "Kuitansi bengkel, struk teh Rp 12.000, buku saku Arif, serta boarding pass kereta Ratna (14:00 WIB) membuktikan tidak ada perselingkuhan terencana dan bukan Ratna yang mencetak foto pukul 16:40 WIB.",
      },
      {
        title: "2. Kebohongan Mbak Lina di Jalan Melati",
        explanation:
          "Kalender dapur membuktikan Lina arisan di Jalan Melati (14:00–17:00) tepat saat foto dicetak di Studio Melati (16:40), membongkar perseteruan dingin antar sesama menantu perempuan.",
      },
      {
        title: "3. Sobekan Buku Arisan 'Sinar', Minyak Kayu Putih & Kamar Tamu",
        explanation:
          "Bu Endang bertukar kamar ke kamar tamu semalam. Sobekan kertas buku arisannya cocok 100% dengan surat anonim, bau minyak kayu putih cocok dengan kesaksian Raka & Bi Inah, dan Raka mendengar langsung rencana Nenek memancing emosi ibunya.",
      },
    ],
  },
};
