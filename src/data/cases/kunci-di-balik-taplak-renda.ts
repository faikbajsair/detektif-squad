import { CasePack } from "@/types/game";

export const kunciDiBalikTaplakRendaCase: CasePack = {
  id: "case-017-kunci-taplak-renda",
  slug: "kunci-di-balik-taplak-renda",
  title: "Kunci di Balik Taplak Renda (Sekuel)",
  originalTitle: "Kunci di Balik Taplak Renda — Sekuel Amplop Cokelat",
  tagline:
    "Enam bulan berlalu, dendam lama belum lunas—dan parasit baru datang menagih balas budi.",
  genre: "Murder Mystery",
  difficulty: "hard",
  difficultyLabel: "Inspector (Medium–Hard • Sekuel)",
  estimatedMinutes: 40,
  minPlayers: 1,
  maxPlayers: 6,
  requiresLogin: true,
  available: true,
  coverGradient: "from-rose-950 via-stone-900 to-amber-950",
  coverImage: "/images/cases/case-05-kunci-taplak-renda.svg",
  briefing: {
    caseNumber: "SEKUEL-KELUARGA-05",
    headline:
      "Raibnya Uang Pensiun Rp 45 Juta dari Lemari Terkunci di Tengah Syukuran Keluarga",
    intro:
      "Enam bulan setelah insiden Amplop Cokelat di Meja Makan, hubungan keluarga besar Arif Hidayat dan Sari Wulandari belum sepenuhnya pulih. Minggu, 15 November 2026, keluarga besar berkumpul untuk syukuran kenaikan kelas Raka. Pukul 14.30 WIB, teriakan Bu Endang (63) memecah suasana: tas kain berisi uang tunai pensiun Rp 45.000.000 raib dari dalam lemari jati terkunci di kamar tamu lantai 1! Pintu lemari tidak rusak—artinya dibuka lalu dikunci kembali. Bu Endang langsung menatap curiga pada Sari yang masih menyimpan dendam lama, sementara Arif pucat menyembunyikan tumpukan tagihan dari keluarga besar istrinya yang datang menginap. Ungkap siapa pencuri sebenarnya sebelum polisi dipanggil pukul 16.00 WIB!",
    victimName: "Bu Endang (63) — Uang Pensiun Rp 45 Juta",
    victimInfo:
      "Dana pensiun & biaya operasi katarak Bu Endang yang disimpan di lemari jati kamar tamu lantai 1.",
    location: "Rumah Keluarga Arif & Sari, Bandung (Kamar Tamu Lt. 1)",
    timeOfIncident: "Sabtu 14 Nov (10:30) – Minggu 15 Nov 2026 (14:30 WIB)",
  },
  roles: [
    {
      id: "role-forensic",
      name: "Pemeriksa Bukti Fisik & Nota",
      shortTitle: "Bukti Fisik",
      description:
        "Memegang hasil olah TKP lemari kamar tamu, sobekan kuitansi tukang kunci, isi jaket Hendra, struk minimarket, dan temuan bagasi mobil.",
      accentColor: "text-amber-400 border-amber-500/40 bg-amber-500/10",
    },
    {
      id: "role-interrogator",
      name: "Pewawancara Keluarga & Saksi",
      shortTitle: "Pewawancara",
      description:
        "Memegang kesaksian Lina, Bi Marni (asisten harian), pengakuan Sari, tukang pompa air, konfrontasi Hendra, dan kesaksian kunci Raka.",
      accentColor: "text-sky-400 border-sky-500/40 bg-sky-500/10",
    },
    {
      id: "role-intel",
      name: "Analis Catatan Keuangan & Jadwal",
      shortTitle: "Keuangan & Jadwal",
      description:
        "Memegang catatan pribadi Sari, nota apotek, surat tekanan Bu Kartini, printout mutasi tabungan Arif, jadwal rumah Sabtu pagi, dan tagihan usaha.",
      accentColor: "text-emerald-400 border-emerald-500/40 bg-emerald-500/10",
    },
  ],
  suspects: [
    {
      id: "suspect-sari",
      name: "Sari Wulandari (34)",
      role: "Istri — Menantu Bu Endang",
      initials: "SW",
      avatarColor: "bg-rose-900 text-rose-100",
      shortBio:
        "Masih menyimpan luka dendam kepada Bu Endang, sekaligus tertekan ibu kandungnya (Bu Kartini) agar meminta uang ke Arif. Mengaku memasak di dapur 13.15–14.25 WIB, namun terlihat keluar dari lorong kamar tamu pukul 13.55 WIB.",
    },
    {
      id: "suspect-hendra",
      name: "Hendra Pratama (29)",
      role: "Adik Kandung Sari / Ipar Arif (Parasit Ekonomi)",
      initials: "HP",
      avatarColor: "bg-indigo-900 text-indigo-100",
      shortBio:
        "Pengangguran yang terlilit utang jatuh tempo Rp 18,5 juta hari ini dan terbiasa memakai nama Bu Kartini untuk menguras tabungan Arif. Mengaku pergi ke warung & minimarket pukul 13.25–14.20 WIB.",
    },
    {
      id: "suspect-kartini",
      name: "Bu Kartini (60)",
      role: "Ibu Kandung Sari (Keluarga Toxic)",
      initials: "BK",
      avatarColor: "bg-purple-900 text-purple-100",
      shortBio:
        "Datang dari luar kota Sabtu sore (16:45 WIB). Sering memanipulasi emosi Sari & Arif ('menantu tak tahu balas budi') demi menutup utang anak-anaknya. Mengaku tidur siang di kamar Raka (Lt. 2) pukul 13.15–14.25 WIB.",
    },
    {
      id: "suspect-lina",
      name: "Lina Kartika (36)",
      role: "Istri Kakak Arif (Sesama Menantu)",
      initials: "LK",
      avatarColor: "bg-amber-900 text-amber-100",
      shortBio:
        "Datang membawa kotak kue lapis nanas hantaran. Hubungan dengan Sari dingin dan sempat kesal karena Bu Endang menolak meminjamkan modal usaha suaminya bulan lalu. Mengaku di ruang tengah sejak 13.25 WIB.",
    },
  ],
  evidence: [
    // ==================== FASE 1 ====================
    {
      id: "ev-1a",
      phase: 1,
      title: "Olah TKP Lemari Kamar Tamu",
      subtitle: "Pemeriksaan Lubang Kunci & Temuan di Bawah Taplak Meja Rias",
      category: "forensic",
      roleId: "role-forensic",
      metadata: [
        {
          label: "Status Kunci Asli",
          value: "Masih berada di dalam dompet Bu Endang (tidak hilang)",
        },
        {
          label: "Temuan Lubang Kunci",
          value: "Serbuk kuningan halus (bekas gesekan kunci duplikat baru)",
        },
        {
          label: "Sobekan Kuitansi",
          value: "Tukang kunci keliling — Sabtu, 14 Nov 2026 (Rp 25.000)",
        },
      ],
      physicalReceipt: {
        merchantName: "TUKANG KUNCI KELILING — JAYA KUNCI",
        receiptType: "Sobekan Kuitansi (Ditemukan di Bawah Taplak Renda)",
        dateTime: "SABTU, 14 NOV 2026 • 10:30 WIB",
        stampText: "NODA SELAI NANAS",
        items: [
          { label: "Jasa Duplikat 1x Kunci Lemari Jati", value: "Rp 25.000" },
          { label: "Bahan Kunci", value: "Kuningan Baru" },
        ],
        footerNote: "Terdapat bercak lengket selai nanas di sudut kanan kertas kuitansi.",
      },
      paragraphs: [
        "• Lubang kunci lemari jati dipenuhi serbuk kuningan halus, membuktikan pintu lemari baru saja dibuka memakai kunci duplikat yang baru dicetak.",
        "• Di bawah taplak renda meja rias kamar tamu ditemukan sobekan kuitansi tukang kunci keliling ('Duplikat 1 kunci lemari jati') dengan bercak noda selai nanas di pinggir kertasnya.",
      ],
    },
    {
      id: "ev-1b",
      phase: 1,
      title: "Kesaksian Lina Kartika & Bi Marni",
      subtitle: "Wawancara Saksi di Ruang Keluarga & Dapur (15 Nov 2026)",
      category: "interview",
      roleId: "role-interrogator",
      interview: [
        {
          id: "ln1",
          speaker: "Lina Kartika (Sesama Menantu)",
          text: "Pas saya jalan dari ruang tengah ke ruang keluarga jam 13.55, saya lihat jelas Sari keluar dari lorong kamar tamu sambil buru-buru nyelipin bungkusan ke saku celemeknya!",
          isKeyClue: true,
        },
        {
          id: "bm1",
          speaker: "Bi Marni (Asisten Harian)",
          text: "Betul Pak, Bu Sari memang ninggalin dapur dari jam 13.45 sampai 14.05, katanya mau ambil lap bersih.",
          isKeyClue: true,
        },
      ],
    },
    {
      id: "ev-1c",
      phase: 1,
      title: "Buku Catatan Sari & Nota Apotek",
      subtitle: "Temuan Dokumen Pribadi & Isi Saku Celemek Sari",
      category: "document",
      roleId: "role-intel",
      metadata: [
        { label: "Tanggal Catatan", value: "12 November 2026" },
        {
          label: "Nota Apotek",
          value: "15 Nov, 09:15 WIB — Obat darah tinggi a.n. Sari Wulandari",
        },
      ],
      paragraphs: [
        "• Catatan Tulis Tangan Sari (12 Nov 2026): 'Tabungan sisa Rp 400 ribu. Bu Endang terus pamer uang pensiun Rp 45 juta padahal 6 bulan lalu dia fitnah aku di amplop cokelat. Rasanya nggak adil.'",
        "• Nota apotek pembelian obat darah tinggi atas nama Sari ditemukan di saku celemek dapur yang dipakainya siang ini.",
      ],
    },

    // ==================== FASE 2 ====================
    {
      id: "ev-2a",
      phase: 2,
      title: "Pengakuan Sari & Kesaksian Tukang Pompa",
      subtitle: "Konfrontasi Sari Wulandari & Verifikasi Alibi Arif",
      category: "interview",
      roleId: "role-interrogator",
      interview: [
        {
          id: "sr1",
          speaker: "Sari Wulandari (terisak)",
          text: "Aku nggak pernah bikin kunci duplikat—aku pakai kunci cadangan asli laci dapur! Kemarin siang map utang adik-adikku ketinggalan di lemari tamu sebelum Bu Endang datang. Pas aku buka lemari jam 13.50 tadi, tas kain Bu Endang udah kebuka dan KOSONG! Aku panik, cuma ambil map utangku aja!",
          isKeyClue: true,
        },
        {
          id: "ud1",
          speaker: "Pak Udin (Tukang Servis Pompa Air)",
          text: "Pak Arif nemenin saya terus di teras samping dari jam 13.30 sampai 14.25, nggak pernah masuk rumah sedetik pun.",
        },
      ],
    },
    {
      id: "ev-2b",
      phase: 2,
      title: "Isi Jaket Hendra & Struk Minimarket",
      subtitle: "Pemeriksaan Surat Tagihan & Nota Belanja (15 Nov 2026)",
      category: "forensic",
      roleId: "role-forensic",
      metadata: [
        {
          label: "Tagihan Utang Hendra",
          value: "Rp 18.500.000 — Jatuh Tempo HARI INI (15 Nov 2026)",
        },
        {
          label: "Kuitansi Pegadaian",
          value: "14 Nov, 16:10 WIB — Gadai gelang emas a.n. Kartini (Rp 6,5 jt)",
        },
        {
          label: "Struk Minimarket",
          value: "15 Nov, PUKUL 13:22 WIB (pembelian rokok — bukan 13:25–14:20!)",
        },
      ],
      physicalReceipt: {
        merchantName: "MINIMARKET UJUNG GANG (STRUK HENDRA)",
        receiptType: "Struk Kasir Thermal",
        dateTime: "MINGGU, 15 NOV 2026 • 13:22 WIB",
        stampText: "ALIBI BENTROK!",
        items: [
          { label: "1x Rokok Filter", value: "Rp 32.000" },
          { label: "1x Air Mineral 600ml", value: "Rp 4.500" },
          { label: "Tagihan Koperasi (Saku Jaket)", value: "Rp 18.500.000" },
        ],
        footerNote: "Hendra mengaku pergi 13:25–14:20 WIB, padahal struk tercetak pukul 13:22 WIB!",
      },
      paragraphs: [
        "• Di saku jaket Hendra ditemukan surat tagihan cicilan & koperasi Rp 18,5 juta yang jatuh tempo hari ini, plus kuitansi gadai gelang emas Bu Kartini.",
        "• Struk minimarket ujung gang tercetak pukul 13:22 WIB—membuktikan Hendra berbohong soal pergi pukul 13:25–14:20 WIB dan sebenarnya sudah kembali ke rumah sebelum pukul 13:45 WIB!",
      ],
    },
    {
      id: "ev-2c",
      phase: 2,
      title: "Surat Bu Kartini & Mutasi Tabungan Arif",
      subtitle: "Isi Map Utang Sari & Printout Buku Tabungan 6 Bulan Terakhir",
      category: "document",
      roleId: "role-intel",
      metadata: [
        { label: "Pengirim Surat", value: "Bu Kartini (10 Nov 2026)" },
        {
          label: "Sisa Saldo Arif",
          value: "Rp 1.250.000 (terkuras Rp 68 juta dalam 6 bulan!)",
        },
      ],
      paragraphs: [
        "• Surat Tulis Tangan Bu Kartini (10 Nov 2026): 'Sari, minggu ini utang Hendra harus lunas. Kamu kan tahu mertuamu baru cair uang pensiun Rp 45 juta. Pinjam dulu diam-diam atau minta Arif bayarin—kalau nggak, jangan anggap Ibu ada lagi!'",
        "• Printout mutasi buku tabungan Arif menunjukkan transfer rutin setiap bulan ke rekening Kartini dan Hendra selama 6 bulan terakhir dengan total Rp 68.000.000.",
      ],
    },

    // ==================== FASE 3 ====================
    {
      id: "ev-3a",
      phase: 3,
      title: "Kesaksian Raka (13 Tahun) & Konfrontasi Hendra",
      subtitle: "Kesaksian Kunci dari Meja Makan Sudut & Pengakuan Hendra",
      category: "interview",
      roleId: "role-interrogator",
      interview: [
        {
          id: "hn1",
          speaker: "Hendra Pratama (panik)",
          text: "Sumpah! Gue emang balik dari warung jam 13.30 terus tidur-tiduran di sofa belakang! Gue nggak pernah nyetak kunci duplikat!",
        },
        {
          id: "rk1",
          speaker: "Raka (13 tahun, bicara tegas)",
          text: "Maaf, Yah, Bu... Raka nggak mau diam lagi. Dari meja makan jam 13.35 tadi—pas Nenek lagi salat Zuhur di musala—Raka lihat jelas Tante Lina masuk ke kamar tamu bawa tas kain batik, terus keluar jalan cepat ke arah garasi mobil sebelum Ibu masuk jam 13.45! Kemarin pagi juga Tante Lina yang manggil tukang kunci keliling di depan pagar!",
          isKeyClue: true,
        },
      ],
    },
    {
      id: "ev-3b",
      phase: 3,
      title: "Cap Jam Kuitansi Kunci & Pemeriksaan Bagasi Mobil",
      subtitle: "Verifikasi Tiket Bus Tamu & Temuan Tas Kain Batik di Garasi",
      category: "forensic",
      roleId: "role-forensic",
      metadata: [
        {
          label: "Cap Jam Kuitansi Kunci",
          value: "Sabtu, 14 Nov 2026 — PUKUL 10:30 WIB",
        },
        {
          label: "Tiket Bus Bu Kartini & Hendra",
          value: "Tiba dari luar kota: Sabtu, 14 Nov — PUKUL 16:45 WIB",
        },
        {
          label: "Temuan Bagasi Mobil Lina",
          value: "Bungkusan uang tunai Rp 45.000.000 + 1 kunci duplikat kuningan baru!",
        },
      ],
      paragraphs: [
        "• Cap jam pada kuitansi tukang kunci adalah Sabtu pukul 10:30 WIB—jauh sebelum Bu Kartini dan Hendra tiba dari luar kota pukul 16:45 WIB!",
        "• Di dalam bagasi mobil Lina Kartika, tersembunyi di dalam tas kain batik di bawah kotak kue lapis nanas hantaran, ditemukan uang tunai Rp 45.000.000 bersegel bank dan 1 anak kunci duplikat kuningan baru.",
      ],
    },
    {
      id: "ev-3c",
      phase: 3,
      title: "Jadwal Rumah Sabtu Pagi & Tagihan Usaha Suami Lina",
      subtitle: "Rekap Keberadaan Penghuni (14 Nov) & Dokumen Dashboard Mobil",
      category: "schedule",
      roleId: "role-intel",
      schedule: [
        {
          date: "14 Nov 2026",
          time: "10:00 – 12:00 WIB",
          scene:
            "Sari belanja ke pasar induk bersama Bi Marni; Arif lembur setengah hari. Di rumah hanya ada Lina Kartika (mengantar kue lapis nanas) dan Raka.",
          castCrew: "Lina Kartika, Raka",
          location: "Rumah Arif & Sari",
        },
        {
          date: "14 Nov 2026",
          time: "16:45 WIB",
          scene: "Bu Kartini & Hendra tiba dari luar kota naik bus antarkota",
          castCrew: "Bu Kartini, Hendra Pratama",
          location: "Terminal / Rumah Arif",
        },
        {
          date: "16 Nov 2026",
          time: "Jatuh Tempo Besok",
          scene:
            "Surat Peringatan Gagal Bayar Modal Toko Kue Suami Lina sebesar Rp 40.000.000 (ditemukan di dashboard mobil Lina)",
          castCrew: "Suami Lina & Lina Kartika",
          location: "Dashboard Mobil Lina",
        },
      ],
    },
  ],
  objectives: [
    {
      id: "obj-phase-1",
      phase: 1,
      title: "Fase 1: Jejak Kunci Duplikat & Kecurigaan pada Sari",
      question:
        "Lemari dibuka dengan kunci duplikat baru. Siapakah tersangka yang terlihat masuk dan keluar dari lorong kamar tamu pada rentang pukul 13:45 – 14:05 WIB?",
      instruction:
        "Pilih SATU (1) tersangka yang masuk ke lorong kamar tamu beserta DUA (2) bukti pembuktiannya.",
      type: "killer_and_reasons",
      correctKillerId: "suspect-sari",
      requiredReasonCount: 2,
      reasonOptions: [
        {
          id: "r1-saksi-dapur",
          label: "Sari Meninggalkan Dapur (13:45–14:05) & Terlihat Keluar Lorong",
          detail:
            "Bi Marni membenarkan Sari keluar dapur pukul 13:45–14:05, dan Lina melihat Sari menyelipkan bungkusan ke saku celemek pukul 13:55 WIB.",
        },
        {
          id: "r1-serbuk-kunci",
          label: "Serbuk Kuningan Kunci Duplikat & Catatan Kekesalan Sari",
          detail:
            "Lubang kunci menunjukkan bekas kunci duplikat baru, dan buku catatan Sari (12 Nov) menunjukkan kekesalan pada Bu Endang soal Rp 45 juta.",
        },
        {
          id: "r1-hendra-kunci",
          label: "Hendra Meminjam Kunci Dompet Bu Endang",
          detail:
            "Hendra diam-diam mengambil kunci utama dari dompet Bu Endang sebelum pergi ke minimarket.",
        },
        {
          id: "r1-kartini-lt2",
          label: "Bu Kartini Turun dari Lantai 2 Pukul 13:55",
          detail:
            "Bu Kartini tidak benar-benar tidur siang dan terlihat Bi Marni masuk kamar tamu.",
        },
      ],
      validReasonIds: ["r1-saksi-dapur", "r1-serbuk-kunci"],
      hints: [
        {
          level: 1,
          title: "Petunjuk 1 — Gabungkan Temuan TKP & Kesaksian Dapur",
          text: "Periksa temuan serbuk kuningan di lubang kunci (Peran 1) serta kesaksian Lina dan Bi Marni (Peran 2).",
        },
        {
          level: 2,
          title: "Petunjuk 2 — Cek Rentang Jam 13:45 – 14:05 WIB",
          text: "Siapa yang meninggalkan dapur pukul 13:45–14:05 WIB dan terlihat keluar dari lorong kamar tamu sambil menyelipkan sesuatu di celemek?",
        },
        {
          level: 3,
          title: "Petunjuk 3 — Jawaban Parsial",
          text: "Sari Wulandari meninggalkan dapur pukul 13:45–14:05 WIB dan terlihat keluar dari lorong kamar tamu, sementara lubang kunci menunjukkan bekas kunci duplikat.",
        },
      ],
      successHeadline: "JEJAK AWAL TERBUKA! FASE 2 DIMULAI",
      successMessage:
        "Sari memang masuk ke kamar tamu pukul 13:50 WIB! Namun ia bersumpah hanya mengambil map utang keluarganya memakai kunci cadangan rumah—dan tas uang Bu Endang SUDAH KOSONG saat itu!",
    },
    {
      id: "obj-phase-2",
      phase: 2,
      title: "Fase 2: Tekanan Keluarga Toxic & Bohongnya Hendra",
      question:
        "Sari bersumpah tas uang sudah kosong pukul 13:50 WIB. Siapakah DUA (2) tersangka dari pihak keluarga istri yang menekan Sari mengincar uang Rp 45 juta dan salah satunya berbohong soal jam pergi ke minimarket?",
      instruction:
        "Pilih DUA (2) tersangka yang menekan soal uang Rp 45 juta beserta DUA (2) bukti fisiknya.",
      type: "multi_suspect",
      correctSuspectIds: ["suspect-hendra", "suspect-kartini"],
      requiredReasonCount: 2,
      reasonOptions: [
        {
          id: "r2-struk-hendra",
          label: "Struk Minimarket Hendra Tercetak Pukul 13:22 WIB",
          detail:
            "Hendra berbohong soal pergi 13:25–14:20 WIB; ia sudah kembali sebelum 13:45 WIB dan punya tagihan utang Rp 18,5 juta jatuh tempo hari ini.",
        },
        {
          id: "r2-surat-kartini",
          label: "Surat Ancaman Bu Kartini & Tabungan Arif Terkuras Rp 68 Juta",
          detail:
            "Surat Bu Kartini (10 Nov) memaksa Sari mengincar uang pensiun Bu Endang Rp 45 juta demi melunasi utang Hendra.",
        },
        {
          id: "r2-arif-pompa",
          label: "Arif Masuk Rumah Saat Tukang Pompa Istirahat",
          detail:
            "Pak Udin melihat Arif meninggalkan teras samping pukul 13:40 WIB.",
        },
        {
          id: "r2-sari-apotek",
          label: "Nota Apotek Membuktikan Sari Membeli Kunci Duplikat",
          detail:
            "Nota apotek pukul 09:15 WIB menjadi alibi palsu Sari.",
        },
      ],
      validReasonIds: ["r2-struk-hendra", "r2-surat-kartini"],
      hints: [
        {
          level: 1,
          title: "Petunjuk 1 — Cek Jam Struk Minimarket",
          text: "Bandingkan jam cetak struk minimarket di jaket Hendra (Peran 1) dengan alibi waktu perginya (13:25–14:20 WIB).",
        },
        {
          level: 2,
          title: "Petunjuk 2 — Baca Surat di Map Utang Sari",
          text: "Hubungkan surat ancaman emosional Bu Kartini (Peran 3) dengan tagihan jatuh tempo Rp 18,5 juta milik Hendra hari ini.",
        },
        {
          level: 3,
          title: "Petunjuk 3 — Jawaban Parsial",
          text: "Hendra Pratama dan Bu Kartini menekan Sari untuk mengincar uang Bu Endang, dan struk minimarket pukul 13:22 WIB membuktikan Hendra berbohong soal alibinya.",
        },
      ],
      successHeadline: "KELUARGA TOXIC TERBONGKAR! FASE FINAL TERBUKA",
      successMessage:
        "Hendra berbohong soal minimarket dan Bu Kartini memang memeras Arif & Sari! Namun Hendra bersumpah tidak pernah mencetak kunci duplikat—cek bukti Fase 3 untuk plot twist sesungguhnya!",
    },
    {
      id: "obj-phase-3",
      phase: 3,
      title: "Fase 3: Kontradiksi Jam Kuitansi & Pencuri Sebenarnya",
      question:
        "Kuitansi tukang kunci tercetak Sabtu pukul 10:30 WIB—jauh sebelum Bu Kartini & Hendra tiba dari luar kota pukul 16:45 WIB! Siapakah Pencuri Sebenarnya uang Rp 45 juta tersebut?",
      instruction:
        "Tentukan SATU (1) Pelaku Sebenarnya beserta DUA (2) bukti tak terbantahkan.",
      type: "killer_and_reasons",
      correctKillerId: "suspect-lina",
      requiredReasonCount: 2,
      reasonOptions: [
        {
          id: "r3-sabtu-pagi",
          label: "Kuitansi Kunci Sabtu 10:30 WIB & Noda Selai Nanas Kue Lina",
          detail:
            "Sabtu pagi hanya ada Lina & Raka di rumah (Bu Kartini/Hendra baru tiba 16:45), dan noda selai nanas cocok dengan kue hantaran Lina.",
        },
        {
          id: "r3-raka-bagasi",
          label: "Kesaksian Raka (13:35 WIB) & Uang Rp 45 Juta di Bagasi Mobil Lina",
          detail:
            "Raka melihat Lina keluar kamar tamu saat Bu Endang salat Zuhur menuju garasi, dan uang Rp 45 juta + kunci duplikat ditemukan di mobil Lina (utang usaha Rp 40 juta).",
        },
        {
          id: "r3-hendra-bohong",
          label: "Hendra Menyuruh Tukang Kunci Lewat Telepon",
          detail:
            "Hendra memesan kunci duplikat dari luar kota sebelum naik bus.",
        },
        {
          id: "r3-sari-dendam",
          label: "Sari Memfitnah Lina Karena Dendam Lama",
          detail:
            "Sari sengaja meletakkan uang di bagasi mobil Lina untuk balas dendam.",
        },
      ],
      validReasonIds: ["r3-sabtu-pagi", "r3-raka-bagasi"],
      hints: [
        {
          level: 1,
          title: "Petunjuk 1 — Cek Jam Kedatangan Tamu vs Jam Kuitansi",
          text: "Kuitansi tukang kunci bertanggal Sabtu, 14 Nov pukul 10:30 WIB. Siapa satu-satunya tamu yang ada di rumah pada Sabtu pukul 10:00–12:00 WIB?",
        },
        {
          level: 2,
          title: "Petunjuk 2 — Noda Selai Nanas & Kesaksian Raka",
          text: "Hubungkan bercak selai nanas di sobekan kuitansi (Bukti 1A), kesaksian Raka pukul 13:35 WIB saat Bu Endang salat Zuhur, dan temuan di bagasi mobil.",
        },
        {
          level: 3,
          title: "Petunjuk 3 — Kunci Akhir",
          text: "Lina Kartika mencetak kunci duplikat Sabtu pagi, mencuri uang Rp 45 juta Minggu pukul 13:35 WIB saat Bu Endang salat, lalu memfitnah Sari demi menutup utang usaha suaminya Rp 40 juta.",
        },
      ],
      successHeadline: "KASUS TERPECAHKAN — KEBENARAN TERUNGKAP!",
      successMessage:
        "Luar biasa! Kalian membongkar pencurian terencana Lina Kartika sekaligus membuka mata keluarga besar atas bahaya dendam lama dan manipulasi finansial keluarga toxic.",
    },
  ],
  debrief: {
    killerName: "Lina Kartika (Istri Kakak Arif — Sesama Menantu)",
    summary:
      "Terlilit gagal bayar modal toko kue suaminya sebesar Rp 40 juta yang jatuh tempo Senin besok, Lina Kartika memanfaatkan dendam lama antara Sari dan Bu Endang serta kehadiran keluarga toxic Bu Kartini sebagai tameng sempurna. Ia mencetak kunci duplikat lemari kamar tamu pada Sabtu pagi saat Sari ke pasar, mencuri uang pensiun Rp 45 juta pada Minggu pukul 13:35 WIB saat Bu Endang salat Zuhur di musala, menyembunyikannya di bawah kotak kue lapis nanas di bagasi mobil, lalu memfitnah Sari yang masuk 10 menit kemudian untuk mengambil map utang pribadinya.",
    timeline: [
      {
        time: "10 – 13 Nov 2026",
        event:
          "Sari tertekan surat ancaman emosional Bu Kartini agar melunasi utang Hendra Rp 18,5 juta, padahal tabungan Arif sudah terkuras Rp 68 juta. Sari menyembunyikan map utangnya di lemari kamar tamu sebelum Bu Endang datang.",
      },
      {
        time: "Sabtu 14 Nov, 10:30 WIB",
        event:
          "Saat Sari ke pasar induk bersama Bi Marni, Lina yang mampir mengantar kue lapis nanas memanggil tukang kunci keliling dan menggandakan kunci lemari jati kamar tamu (disaksikan sekilas oleh Raka). Sobekan kuitansi terkena noda selai nanas di dalam tas kain batiknya.",
      },
      {
        time: "Sabtu 14 Nov, 16:45 WIB",
        event:
          "Bu Kartini dan Hendra baru tiba dari luar kota naik bus antarkota—mustahil mereka mencetak kunci duplikat pagi harinya.",
      },
      {
        time: "Minggu 15 Nov, 13:35 WIB",
        event:
          "Saat Bu Endang salat Zuhur di musala (13:20–13:45), Lina menyelinap ke kamar tamu, mengambil uang Rp 45 juta memakai kunci duplikat, menjatuhkan sobekan kuitansi di bawah taplak renda, lalu membawa tas kain batik ke bagasi mobilnya—terlihat jelas oleh Raka.",
      },
      {
        time: "Minggu 15 Nov, 13:45 – 13:55 WIB",
        event:
          "Sari masuk kamar tamu memakai kunci cadangan asli rumah untuk mengambil map utangnya, mendapati tas uang sudah kosong, lalu difitnah Lina sebagai pencuri.",
      },
    ],
    keyDeductions: [
      {
        title: "1. Jam Kuitansi Sabtu 10:30 WIB Mengeliminasi Bu Kartini & Hendra",
        explanation:
          "Tiket bus membuktikan Bu Kartini dan Hendra baru tiba Sabtu sore pukul 16:45 WIB. Sabtu pagi pukul 10:00–12:00 di rumah hanya ada Raka dan Lina Kartika.",
      },
      {
        title: "2. Noda Selai Nanas & Kesaksian Raka Pukul 13:35 WIB",
        explanation:
          "Bercak selai nanas pada sobekan kuitansi di bawah taplak meja rias cocok dengan kue lapis nanas hantaran Lina. Raka melihat Lina keluar kamar tamu saat Bu Endang salat Zuhur menuju garasi mobil.",
      },
      {
        title: "3. Motif Rp 40 Juta & Temuan Bagasi Mobil",
        explanation:
          "Surat peringatan gagal bayar usaha suami Lina Rp 40 juta (jatuh tempo Senin besok), uang tunai Rp 45 juta bersegel bank, dan kunci duplikat kuningan baru ditemukan langsung di bagasi mobil Lina.",
      },
    ],
  },
};
