import { CasePack } from "@/types/game";

export const deceptiveDemiseCase: CasePack = {
  id: "case-01-deceptive-demise",
  slug: "deceptive-demise",
  title: "Misteri Kematian Palsu (Deceptive Demise)",
  originalTitle: "Free Murder Mystery - Deceptive Demise",
  tagline:
    "Aktris utama ditemukan tewas tercekik di ruang rias lokasi syuting tertutup. Hanya 3 orang yang masuk area tersebut.",
  genre: "Murder Mystery",
  difficulty: "easy",
  difficultyLabel: "Rookie (Easy)",
  estimatedMinutes: 25,
  minPlayers: 1,
  maxPlayers: 6,
  requiresLogin: false,
  available: true,
  coverGradient: "from-amber-950 via-zinc-900 to-red-950",
  coverImage: "/images/cases/case-01-deceptive-demise.jpg",
  attribution: {
    originalTitle: "Free Murder Mystery - Deceptive Demise",
    copyrightHolder: "PrintMysteries.com",
    websiteUrl: "https://printmysteries.com",
    websiteLabel: "printmysteries.com",
    messageId:
      "Permainan ini merupakan adaptasi dari karya berhak cipta milik PrintMysteries.com. Kami sangat mengapresiasi pembuatan skenario aslinya dan merasa terhormat dapat mengembangkannya dalam bentuk aplikasi mobile web interaktif berbahasa Indonesia.",
  },
  briefing: {
    caseNumber: "KASUS #001-NOLA",
    headline: "Tragedi di Balik Layar Film 'Deceptive Demise'",
    intro:
      "Anda dan tim diminta membantu Detektif James Mitchell memecahkan kasus kelas kakap. Aktris Olivia Bennett ditemukan tewas tercekik di ruang riasnya di lokasi syuting tertutup. Hanya ada 3 tersangka di sekitar area pada waktu kematian (20:00 – 21:00). Baca setiap berkas dengan teliti—tidak semuanya seperti yang terlihat.",
    victimName: "Olivia Bennett (32 tahun)",
    victimInfo: "Aktris Utama Film 'Deceptive Demise'",
    location: "42 Crescent Avenue, New Orleans (Set Film Tertutup)",
    timeOfIncident: "2 September 2023, sekitar pukul 20:30",
  },
  roles: [
    {
      id: "role-forensic",
      name: "Analis Forensik & Peta",
      shortTitle: "Forensik & Peta",
      description:
        "Memegang Laporan Kejadian, Log Akses Keycard, Denah Lokasi Syuting, dan Hasil Lab Forensik.",
      accentColor: "text-amber-400 border-amber-500/40 bg-amber-500/10",
    },
    {
      id: "role-interrogator",
      name: "Tim Interogator",
      shortTitle: "Interogator",
      description:
        "Memegang seluruh transkrip wawancara polisi dengan Emily West, Victor Stone, dan Robert Hastings.",
      accentColor: "text-sky-400 border-sky-500/40 bg-sky-500/10",
    },
    {
      id: "role-intel",
      name: "Analis Intelijen & Dokumen",
      shortTitle: "Intelijen",
      description:
        "Memegang Email Sutradara, Halaman Buku Harian (Diary) bersandi, dan Jadwal Syuting.",
      accentColor: "text-emerald-400 border-emerald-500/40 bg-emerald-500/10",
    },
  ],
  suspects: [
    {
      id: "robert",
      name: "Robert Hastings",
      role: "Sutradara (Director)",
      initials: "RH",
      avatarColor: "bg-slate-700 text-amber-200",
      avatarUrl: "/images/suspects/robert.jpg",
      shortBio:
        "Sutradara film yang menemukan jasad Olivia pada pukul 22:00. Mengaku menyegel Set Design Workshop jam 20:05 karena kabel rusak.",
    },
    {
      id: "emily",
      name: "Emily West",
      role: "Lawan Main (Co-Star)",
      initials: "EW",
      avatarColor: "bg-rose-900 text-rose-100",
      avatarUrl: "/images/suspects/emily.jpg",
      shortBio:
        "Aktris lawan main Olivia. Mengaku berada di Set Design Workshop antara pukul 20:00 – 21:00 sendirian.",
    },
    {
      id: "victor",
      name: "Victor Stone",
      role: "Kepala Properti (Prop Master)",
      initials: "VS",
      avatarColor: "bg-indigo-900 text-indigo-100",
      avatarUrl: "/images/suspects/victor.jpg",
      shortBio:
        "Bertanggung jawab atas properti syuting. Mengaku berada di Studio 4 pada pukul 20:00 – 21:00 dan kehilangan kartu aksesnya setelah keluar dari Ruang Make-Up.",
    },
  ],
  evidence: [
    {
      id: "ev-incident",
      phase: 1,
      title: "Laporan Kejadian Polisi",
      subtitle: "Incident Report — Detektif James Mitchell",
      category: "incident",
      roleId: "role-forensic",
      metadata: [
        { label: "Tanggal Laporan", value: "5 September 2023" },
        { label: "Petugas Investigasi", value: "Detektif Mitchell" },
        { label: "Waktu Kejadian", value: "2 September 2023, ± 20:30" },
        { label: "Lokasi", value: "42 Crescent Avenue, New Orleans" },
        { label: "Korban", value: "Olivia Bennett, 32 Tahun, Aktris" },
      ],
      paragraphs: [
        "DESKRIPSI TKP: Di lokasi syuting tertutup untuk film blockbuster 'Deceptive Demise', Olivia Bennett ditemukan tewas di ruang riasnya (Dressing Room). Jasad korban ditemukan oleh sutradara film, Robert Hastings, yang datang untuk membahas adegan penting bersama Olivia. Korban terbaring tak bernyawa di lantai dengan mengenakan kostum karakternya.",
        "KONDISI KORBAN: Olivia Bennett diduga kuat tewas dicekik menggunakan sabuk (ikat pinggang), yang ditemukan polisi terlempar di luar trailer. Sabuk tersebut diyakini milik Olivia sendiri. Laporan awal memperkirakan kematian terjadi sekitar pukul 20:30. Korban baru ditemukan pukul 22:00 dan polisi segera dipanggil.",
        "KONTROL AKSES: Lokasi syuting memiliki akses ketat. Hanya TIGA orang yang mengakses area terhubung ke ruang rias Olivia pada rentang waktu krusial (20:00 – 21:00): (1) Robert Hastings — Sutradara, (2) Emily West — Lawan Main, dan (3) Victor Stone — Prop Master.",
        "KERAHASIAAN KASUS: Polisi BELUM mengungkapkan senjata pembunuh, metode kematian, maupun detail kasus lainnya kepada para pemain, kru, maupun media. Kasus profil tinggi ini dijaga kerahasiaannya secara ketat.",
      ],
    },
    {
      id: "ev-interview-emily-1",
      phase: 1,
      title: "Interogasi #1: Emily West",
      subtitle: "Co-Star — 3 September 2023",
      category: "interview",
      roleId: "role-interrogator",
      metadata: [
        { label: "Terperiksa", value: "Ms. Emily West" },
        { label: "Tanggal", value: "3 September 2023" },
        { label: "Lokasi", value: "Kepolisian New Orleans" },
      ],
      interview: [
        {
          id: "em1-1",
          speaker: "Detektif Mitchell",
          text: "Bagaimana hubungan Anda dengan Olivia Bennett? Apakah ada perselisihan selama produksi film?",
        },
        {
          id: "em1-2",
          speaker: "Emily West",
          text: "Kami rekan main di film Deceptive Demise. Hubungan kami murni profesional. Ada perbedaan kreatif biasa antar aktor, tapi tidak ada yang luar biasa.",
        },
        {
          id: "em1-3",
          speaker: "Detektif Mitchell",
          text: "Di mana Anda berada pada malam itu, khususnya antara pukul 20:00 hingga 21:00?",
        },
        {
          id: "em1-4",
          speaker: "Emily West",
          text: "Saya berada di Set Design Workshop. Saya ingin melihat beberapa properti untuk adegan berikutnya. Tidak ada yang melihat saya karena saya sendirian di sana.",
          isKeyClue: true,
        },
        {
          id: "em1-5",
          speaker: "Detektif Mitchell",
          text: "Apakah Anda masuk ke ruang rias Olivia malam itu?",
        },
        {
          id: "em1-6",
          speaker: "Emily West",
          text: "Tidak. Saya sempat ingin membahas perubahan dialog, tapi Victor bilang Olivia mabuk berat lagi, dan Robert akan syuting dengan pemeran pengganti (stunt double) saja. Akhir-akhir ini Olivia sering mabuk sampai mengganggu jadwal syuting.",
        },
        {
          id: "em1-7",
          speaker: "Detektif Mitchell",
          text: "Apakah Anda tahu masalah Olivia dengan orang lain, atau mendengar suara aneh malam itu?",
        },
        {
          id: "em1-8",
          speaker: "Emily West",
          text: "Dia sering mengeluhkan kualitas properti ke Victor Stone, seolah itu salah Victor padahal anggaran kita ketat. Malam itu semuanya terasa normal, tidak ada suara aneh atau keributan.",
        },
      ],
    },
    {
      id: "ev-interview-victor-1",
      phase: 1,
      title: "Interogasi #1: Victor Stone",
      subtitle: "Prop Master — 3 September 2023",
      category: "interview",
      roleId: "role-interrogator",
      metadata: [
        { label: "Terperiksa", value: "Mr. Victor Stone" },
        { label: "Tanggal", value: "3 September 2023" },
        { label: "Lokasi", value: "Kepolisian New Orleans" },
      ],
      interview: [
        {
          id: "vc1-1",
          speaker: "Detektif Mitchell",
          text: "Apa tugas Anda sebagai Prop Master, dan apakah ada konflik dengan Olivia?",
        },
        {
          id: "vc1-2",
          speaker: "Victor Stone",
          text: "Saya menyiapkan dan memindahkan semua properti yang dipakai aktor. Ya, Olivia bermasalah besar dengan properti kami, tapi itu hal wajar di industri film.",
        },
        {
          id: "vc1-3",
          speaker: "Detektif Mitchell",
          text: "Di mana Anda berada malam itu antara pukul 20:00 hingga 21:00?",
        },
        {
          id: "vc1-4",
          speaker: "Victor Stone",
          text: "Saya di Studio 4, menyiapkan properti untuk adegan besok. Kru lain yang harusnya membantu sudah dipulangkan oleh Robert setelah Olivia datang dalam keadaan mabuk lagi.",
          isKeyClue: true,
        },
        {
          id: "vc1-5",
          speaker: "Detektif Mitchell",
          text: "Apakah Anda masuk ke ruang rias Olivia malam itu?",
        },
        {
          id: "vc1-6",
          speaker: "Victor Stone",
          text: "Hanya untuk mengantarnya saat dia baru tiba sambil sempoyongan. Setelah itu saya tidak kembali lagi.",
        },
        {
          id: "vc1-7",
          speaker: "Detektif Mitchell",
          text: "Jadi Anda tidak kembali ke ruang riasnya lagi malam itu?",
        },
        {
          id: "vc1-8",
          speaker: "Victor Stone",
          text: "Tidak, saya bahkan tidak bisa masuk kalaupun mau! Saya sadar kartu akses (keycard) saya hilang tepat setelah keluar dari Ruang Make-Up dan masuk ke Studio 1. Saya memakainya untuk scan keluar, tapi mungkin jatuh dari baju saya. Saat polisi datang, saya sedang bicara dengan sekuriti untuk minta kartu baru.",
          isKeyClue: true,
        },
        {
          id: "vc1-9",
          speaker: "Detektif Mitchell",
          text: "Apakah Anda mendengar suara aneh malam itu?",
        },
        {
          id: "vc1-10",
          speaker: "Victor Stone",
          text: "Tidak. Tapi saya tahu Emily dan Olivia sering bertengkar hebat karena Olivia selalu telat dan sulit diajak kerja sama.",
        },
      ],
    },
    {
      id: "ev-interview-robert-1",
      phase: 1,
      title: "Interogasi #1: Robert Hastings",
      subtitle: "Sutradara — 3 September 2023",
      category: "interview",
      roleId: "role-interrogator",
      metadata: [
        { label: "Terperiksa", value: "Mr. Robert Hastings" },
        { label: "Tanggal", value: "3 September 2023" },
        { label: "Lokasi", value: "Kepolisian New Orleans" },
      ],
      interview: [
        {
          id: "rb1-1",
          speaker: "Detektif Mitchell",
          text: "Bagaimana hubungan kerja Anda dengan Olivia, dan di mana Anda berada antara pukul 20:00 hingga 21:00?",
        },
        {
          id: "rb1-2",
          speaker: "Robert Hastings",
          text: "Dia aktris utama saya, tapi kebiasaan minumnya membuat jadwal syuting mundur jauh. Antara jam 20:00–21:00, ada korsleting kabel di Set Design Workshop. Saya menyegel ruangan itu sekitar pukul 20:05 agar tidak ada yang masuk sebelum teknisi datang memeriksa.",
          isKeyClue: true,
        },
        {
          id: "rb1-3",
          speaker: "Detektif Mitchell",
          text: "Apakah Anda masuk ke ruang rias Olivia malam itu?",
        },
        {
          id: "rb1-4",
          speaker: "Robert Hastings",
          text: "Tidak sebelum jam 22:00. Dia datang telat jam 19:30 dalam keadaan sangat mabuk, jadi saya batalkan adegannya dan fokus ke bagian film lain.",
        },
        {
          id: "rb1-5",
          speaker: "Detektif Mitchell",
          text: "Apakah Anda mendengar atau melihat sesuatu yang tidak biasa malam itu?",
        },
        {
          id: "rb1-6",
          speaker: "Robert Hastings",
          text: "Sebenarnya ada... Sekitar lewat pukul 20:30, saat saya berjalan menuju Screening Room, saya mendengar seperti suara wanita menjerit. Saya malu mengakuinya, tapi saya tidak mengeceknya karena saya kira Olivia hanya sedang tantrum lagi.",
          isKeyClue: true,
        },
      ],
    },
    {
      id: "ev-director-email",
      phase: 1,
      title: "Email Sutradara ke Seluruh Kru",
      subtitle: "Dari: Robert Hastings — Sehari Sebelum Pembunuhan",
      category: "document",
      roleId: "role-intel",
      metadata: [
        { label: "Pengirim", value: "Robert Hastings (Director)" },
        { label: "Penerima", value: "Seluruh Cast & Crew" },
        { label: "Perihal", value: "Update Keamanan, Jadwal & Prosedur Set" },
      ],
      paragraphs: [
        "1. UPDATE CALL SHEET: Ada penyesuaian jadwal syuting minggu depan. Harap cek email masing-masing untuk detail adegan.",
        "2. PINTU AKSES KEAMANAN BARU: Kami memasang pintu keamanan baru di kompleks studio. TANDA HIJAU pada denah adalah pintu biasa. TANDA MERAH pada denah adalah pintu mantrap khusus yang WAJIB menggunakan KEYCARD (hanya 1 orang per sekali scan; jika memaksa tanpa kartu atau berdua, pintu akan terkunci otomatis).",
        "3. KOSTUM & WARDROBE: Harap kembalikan seluruh kostum dan aksesoris pinjaman tepat waktu agar inventaris rapi.",
        "4. PERSIAPAN PIROTEKNIK (ADegan LEDAKAN): Pada tanggal 2 September, kami menyiapkan bahan peledak piroteknik di Studio 2. Demi keselamatan, STUDIO 2 DISEGEL TOTAL DARI PUKUL 14:00 HINGGA 22:00. Tidak seorang pun—termasuk saya—boleh mengakses Studio 2 pada jam tersebut.",
        "5. WAJIB MENGGUNAKAN SARUNG TANGAN: Pastikan Anda SELALU memakai sarung tangan saat menangani piroteknik, bahan kimia, dan SEMUA PROPERTI (props). Persediaan sarung tangan tersedia lengkap di Art Department demi keselamatan kerja.",
      ],
    },
    {
      id: "ev-map-logs",
      phase: 1,
      title: "Log Akses Keycard & Denah Studio",
      subtitle: "Data Keamanan + Peta Interaktif Lokasi Syuting",
      category: "map_logs",
      roleId: "role-forensic",
      metadata: [
        { label: "Filter Log", value: "Emily West, Olivia Bennett, Robert Hastings, Victor Stone" },
        { label: "Legenda Pintu", value: "Hijau = Pintu Biasa | Merah = Pintu Keycard (Mantrap)" },
      ],
      accessLogs: [
        { entranceTime: "15:00", room: "Pintu Ruang Make-Up", name: "Emily West", exitTime: "16:00" },
        { entranceTime: "15:01", room: "Pintu Ruang Make-Up", name: "Victor Stone", exitTime: "15:15" },
        { entranceTime: "15:05", room: "Pintu Ruang Make-Up", name: "Robert Hastings", exitTime: "15:35" },
        { entranceTime: "15:36", room: "Pintu Studio 3", name: "Robert Hastings", exitTime: "19:10" },
        { entranceTime: "15:40", room: "Pintu Studio 3", name: "Victor Stone", exitTime: "19:00" },
        { entranceTime: "15:45", room: "Pintu Control Room", name: "Victor Stone", exitTime: "16:56" },
        { entranceTime: "15:46", room: "Pintu Control Room", name: "Robert Hastings", exitTime: "16:56" },
        { entranceTime: "16:10", room: "Pintu Studio 3", name: "Emily West", exitTime: "19:30" },
        { entranceTime: "19:35", room: "Pintu Ruang Make-Up", name: "Olivia Bennett", exitTime: "—" },
        { entranceTime: "19:35", room: "Pintu Ruang Make-Up", name: "Victor Stone", exitTime: "19:40" },
        { entranceTime: "19:50", room: "Pintu Ruang Make-Up", name: "Robert Hastings", exitTime: "22:15" },
        { entranceTime: "20:00", room: "Pintu Ruang Make-Up", name: "Victor Stone", exitTime: "20:35" },
        { entranceTime: "20:20", room: "Pintu Ruang Make-Up", name: "Emily West", exitTime: "20:44" },
      ],
      mapRooms: [
        {
          id: "dressing-room",
          name: "Dressing Room / Trailer",
          isCrimeScene: true,
          statusNote: "TKP: Jasad Olivia Bennett ditemukan di sini pukul 22:00.",
          connectedDoors: [{ to: "Screening Room", type: "green" }],
        },
        {
          id: "screening-room",
          name: "Screening Room",
          statusNote: "Robert mendengar jeritan wanita sekitar pukul 20:30 saat berjalan ke sini.",
          connectedDoors: [
            { to: "Dressing Room", type: "green" },
            { to: "Art Department", type: "green" },
            { to: "Set Design Workshop", type: "green" },
          ],
        },
        {
          id: "art-dept",
          name: "Art Department",
          statusNote: "Tempat penyimpanan stok SARUNG TANGAN untuk properti & kru.",
          connectedDoors: [
            { to: "Director's Office", type: "green" },
            { to: "Screening Room", type: "green" },
            { to: "Makeup & Wardrobe", type: "green" },
          ],
        },
        {
          id: "directors-office",
          name: "Director's Office",
          connectedDoors: [{ to: "Art Department", type: "green" }],
        },
        {
          id: "makeup-wardrobe",
          name: "Makeup & Wardrobe",
          statusNote: "Pintu masuk utama (MERAH / Keycard) dari Studio 1 menuju area Dressing Room.",
          connectedDoors: [
            { to: "Art Department", type: "green" },
            { to: "Set Design Workshop", type: "green" },
            { to: "Studio 1", type: "red", note: "Wajib Keycard (Pintu Ruang Make-Up)" },
          ],
        },
        {
          id: "workshop",
          name: "Set Design Workshop",
          isSealed: true,
          statusNote: "DISEGEL Robert sejak 20:05 karena korsleting kabel!",
          connectedDoors: [
            { to: "Makeup & Wardrobe", type: "green" },
            { to: "Screening Room", type: "green" },
          ],
        },
        {
          id: "security",
          name: "Security",
          connectedDoors: [{ to: "Studio 1", type: "green" }],
        },
        {
          id: "studio-1",
          name: "Studio 1",
          statusNote: "Victor mengaku kehilangan keycard tepat setelah keluar dari Makeup Room ke sini.",
          connectedDoors: [
            { to: "Security", type: "green" },
            { to: "Makeup & Wardrobe", type: "red", note: "Wajib Keycard" },
            { to: "Studio 2", type: "green", note: "Studio 2 DISEGEL 14:00–22:00!" },
            { to: "Studio 3", type: "red", note: "Wajib Keycard (Pintu Studio 3)" },
          ],
        },
        {
          id: "studio-2",
          name: "Studio 2",
          isSealed: true,
          statusNote: "DISEGEL TOTAL 14:00 – 22:00 (Persiapan Piroteknik Ledakan).",
          connectedDoors: [
            { to: "Studio 1", type: "green" },
            { to: "Studio 3", type: "green" },
          ],
        },
        {
          id: "studio-3",
          name: "Studio 3",
          statusNote: "Satu-satunya jalur aktif ke Studio 4 saat Studio 2 disegel—wajib lewat Pintu Merah!",
          connectedDoors: [
            { to: "Studio 1", type: "red", note: "Wajib Keycard" },
            { to: "Studio 2", type: "green" },
            { to: "Studio 4", type: "green" },
          ],
        },
        {
          id: "studio-4",
          name: "Studio 4",
          statusNote: "Lokasi klaim alibi Victor (20:00–21:00) untuk persiapan properti.",
          connectedDoors: [
            { to: "Studio 3", type: "green" },
            { to: "Lunch Room", type: "green" },
            { to: "Control Room", type: "red", note: "Wajib Keycard" },
          ],
        },
        {
          id: "control-room",
          name: "Control Room",
          connectedDoors: [{ to: "Studio 4", type: "red", note: "Wajib Keycard" }],
        },
      ],
    },
    {
      id: "ev-diary",
      phase: 1,
      title: "Halaman Buku Harian Emily",
      subtitle: "Catatan Pribadi Bersandi — 25 Agustus 2023",
      category: "diary",
      roleId: "role-intel",
      cipherNote: {
        date: "25 Agustus 2023",
        salutation: "Dear Diary,",
        lines: [
          "Aku tak percaya harus melakukan ini, tapi rasanya ini satu-satunya cara menyelamatkan sisa produksi film ini.",
          "Awalnya Olivia luar biasa, tapi sesuatu berubah. Dia jadi tidak menentu, menuntut lebih banyak jam tayang, bahkan merendahkan kru. Seolah-olah dia sengaja menyabotase film ini.",
          "Aku sudah mencoba bicara baik-baik, tapi dia malah menuduhku ingin mengalahkannya. Kami tidak bisa membiarkan perilakunya menghancurkan masa depan semua orang di proyek ini.",
          "Jadi, aku mengambil keputusan nekat.",
          "Aku terpaksa [16 15 9 19 15 14] dia. Sedikit saja.",
          "Cukup untuk membuatnya [19 9 3 11].",
          "Harapanku dia mau mengundurkan diri dari film ini secara sukarela. Aku tahu ini salah, tapi aku harus melindungi film ini dan penghidupan semua orang di sini.",
        ],
        signature: "Emily",
        encodedTokens: [
          { code: "16 15 9 19 15 14", hintLabel: "Kata Sandi #1 (6 huruf, Bahasa Inggris)" },
          { code: "19 9 3 11", hintLabel: "Kata Sandi #2 (4 huruf, Bahasa Inggris)" },
        ],
      },
    },
    {
      id: "ev-schedule",
      phase: 1,
      title: "Jadwal Syuting & Persiapan",
      subtitle: "Filming Schedule — 2 September 2023",
      category: "schedule",
      roleId: "role-intel",
      schedule: [
        {
          date: "02-Sep-23",
          time: "15:00 – 18:00",
          scene: "Adegan Kecelakaan (DIBATALKAN)",
          castCrew: "Olivia Bennett, Emily West",
          location: "Studio 3",
          cancelled: true,
        },
        {
          date: "02-Sep-23",
          time: "15:00 – 18:00",
          scene: "Adegan Rumah Sakit (DIBATALKAN)",
          castCrew: "Olivia Bennett, Emily West",
          location: "Studio 1",
          cancelled: true,
        },
        {
          date: "02-Sep-23",
          time: "18:00",
          scene: "Adegan Kejar-kejaran",
          castCrew: "Isa Winterbourne, Penelope Sterling (Stunt Actors)",
          location: "Studio 3",
        },
        {
          date: "02-Sep-23",
          time: "20:00",
          scene: "Persiapan Properti untuk Besok",
          castCrew: "Special Effects Tech, Prop Master, Grip",
          location: "Studio 4",
        },
        {
          date: "02-Sep-23",
          time: "22:30",
          scene: "Adegan Ledakan",
          castCrew: "Isa Winterbourne, Penelope Sterling (Stunt Actors)",
          location: "Studio 2",
        },
      ],
    },
    // ================= PHASE 2 EVIDENCE =================
    {
      id: "ev-forensic-2",
      phase: 2,
      title: "Hasil Lab Forensik Terbaru",
      subtitle: "Update Bukti Fase 2 — Sidik Jari pada Senjata Pembunuh",
      category: "forensic",
      roleId: "role-forensic",
      metadata: [
        { label: "Status", value: "BARU MASUK (FASE 2)" },
        { label: "Objek Uji", value: "Sabuk (Senjata Pembunuh)" },
        { label: "Temuan", value: "Sidik Jari & DNA Cocok dengan Emily West & Olivia Bennett" },
      ],
      paragraphs: [
        "Kerja bagus, Detektif! Kita telah memastikan dua tersangka tidak berada di tempat yang mereka klaim. Keduanya sudah dipanggil kembali untuk interogasi lanjutan.",
        "TEMUAN FORENSIK: Laboratorium mencocokkan sidik jari pada senjata pembunuh (sabuk milik Olivia) dan hanya menemukan sidik jari milik Emily West dan Olivia Bennett. Tidak ditemukan sidik jari orang lain di sabuk tersebut.",
        "Namun jangan terburu-buru menyimpulkan! Periksa transkrip interogasi lanjutan keduanya dan kaitkan dengan seluruh bukti Fase 1.",
      ],
    },
    {
      id: "ev-interview-emily-2",
      phase: 2,
      title: "Interogasi #2: Emily West",
      subtitle: "Interogasi Lanjutan — 6 September 2023, 11:00",
      category: "interview",
      roleId: "role-interrogator",
      metadata: [
        { label: "Terperiksa", value: "Ms. Emily West" },
        { label: "Tanggal & Jam", value: "6 September 2023, 11:00" },
      ],
      interview: [
        {
          id: "em2-1",
          speaker: "Detektif Mitchell",
          text: "Ms. West, kami ingin membahas soal Anda meracuni Olivia Bennett. Mengapa Anda melakukannya?",
        },
        {
          id: "em2-2",
          speaker: "Emily West",
          text: "(Menangis) Saya cuma ingin dia mundur dari film! Dia membuat banyak masalah, saya pikir kalau dia sakit dia akan berhenti. Saya memakai sedikit Vyxotine dari ruang properti dan mencampurnya ke wiski di trailernya sejak beberapa minggu lalu.",
        },
        {
          id: "em2-3",
          speaker: "Detektif Mitchell",
          text: "Ceritakan apa yang terjadi malam itu.",
        },
        {
          id: "em2-4",
          speaker: "Emily West",
          text: "Dia datang sangat mabuk, saya kira dia meminum wiski yang sudah saya campur itu. Saya pergi mengecek ke trailernya, lalu saya menemukannya sudah tewas! Saya panik, MENJERIT, dan lari bersembunyi di ruang Makeup & Wardrobe. Saya kira itu salah saya...",
          isKeyClue: true,
        },
        {
          id: "em2-5",
          speaker: "Detektif Mitchell",
          text: "Olivia tidak meninggal karena racun, Emily. Tapi kami menemukan sidik jari dan DNA Anda di senjata pembunuh yang ditemukan di trailernya.",
        },
        {
          id: "em2-6",
          speaker: "Emily West",
          text: "(Terkejut) Apa senjata pembunuhnya? Saya sering masuk ke sana untuk latihan naskah dan gladi resik. Mungkin pembunuhnya memakai sarung tangan! Saya bersumpah bukan saya yang membunuhnya!",
          isKeyClue: true,
        },
        {
          id: "em2-7",
          speaker: "Detektif Mitchell",
          text: "Anda tetap akan kami tahan atas kasus percobaan peracunan terhadap Olivia Bennett.",
        },
      ],
    },
    {
      id: "ev-interview-victor-2",
      phase: 2,
      title: "Interogasi #2: Victor Stone",
      subtitle: "Interogasi Lanjutan — 6 September 2023, 10:00",
      category: "interview",
      roleId: "role-intel",
      metadata: [
        { label: "Terperiksa", value: "Mr. Victor Stone" },
        { label: "Tanggal & Jam", value: "6 September 2023, 10:00" },
      ],
      interview: [
        {
          id: "vc2-1",
          speaker: "Detektif Mitchell",
          text: "Mr. Stone, kami tahu pasti Anda tidak mungkin sampai ke Studio 4 tanpa kartu akses Anda. Sebenarnya Anda di mana antara jam 20:00 – 21:00?",
        },
        {
          id: "vc2-2",
          speaker: "Victor Stone",
          text: "Maaf, Detektif. Pikiran saya kacau sejak kejadian itu. Harusnya saya ke Studio 4, tapi saya teralihkan merapikan properti yang salah tempat di Studio 1. Saat saya selesai dan pergi minta kartu baru, polisi sudah datang.",
        },
        {
          id: "vc2-3",
          speaker: "Detektif Mitchell",
          text: "Apakah kartu akses Anda sudah ditemukan atau dipakai lagi?",
        },
        {
          id: "vc2-4",
          speaker: "Victor Stone",
          text: "Belum ditemukan, dan kata sekuriti kartu itu tidak pernah dipakai lagi sejak malam itu.",
        },
        {
          id: "vc2-5",
          speaker: "Detektif Mitchell",
          text: "Apakah ada orang lain yang menurut Anda ingin mencelakai Olivia?",
        },
        {
          id: "vc2-6",
          speaker: "Victor Stone",
          text: "Saya tidak kepikiran siapa-siapa, Detektif. Dia sering bertengkar dengan Emily, tapi saya rasa Emily tidak akan membunuhnya. Saya benar-benar berharap Anda menemukan siapa pun yang MENCEKIKNYA.",
          isKeyClue: true,
        },
      ],
    },
  ],
  objectives: [
    {
      id: "obj-1",
      phase: 1,
      title: "Objektif 1: Bongkar Alibi Palsu",
      question: "Siapa saja yang BERBOHONG tentang keberadaan mereka (20:00 – 21:00)?",
      instruction:
        "Cocokkan pernyataan interogasi, log akses keycard, denah pintu merah/hijau, dan email sutradara. Pilih SEMUA tersangka yang berbohong.",
      type: "multi_suspect",
      correctSuspectIds: ["emily", "victor"],
      hints: [
        {
          level: 1,
          title: "Petunjuk 1 — Cek Status Ruangan & Sandi Diary",
          text: "Periksa pernyataan Robert tentang Set Design Workshop (disegel 20:05) dan Email Sutradara tentang Studio 2 (disegel 14:00–22:00). Untuk angka misterius di Diary Emily, coba konversi urutan huruf alfabet (A=1, B=2, ..., Z=26).",
        },
        {
          level: 2,
          title: "Petunjuk 2 — Terjemahan Sandi Diary & Jalur Denah",
          text: "Sandi di Diary Emily: [16 15 9 19 15 14] = POISON (Meracuni) dan [19 9 3 11] = SICK (Sakit). Sementara soal alibi: Emily mengaku di Workshop yang sudah disegel, dan Victor mengaku ke Studio 4 tanpa keycard padahal Studio 2 disegel!",
        },
        {
          level: 3,
          title: "Petunjuk 3 — Jawaban Parsial",
          text: "Ada DUA orang yang berbohong (Emily & Victor). Alibi Robert Hastings cocok dengan log akses (masuk 19:50, keluar 22:15).",
        },
      ],
      successHeadline: "ALIBI TERBONGKAR! FASE 2 TERBUKA",
      successMessage:
        "Tepat! Baik Emily West maupun Victor Stone berbohong tentang lokasi mereka. Polisi baru saja membawa keduanya untuk interogasi lanjutan dan merilis hasil lab forensik terbaru!",
    },
    {
      id: "obj-2",
      phase: 2,
      title: "Objektif 2: Tangkap Pembunuhnya",
      question: "Siapa pembunuh Olivia Bennett, dan pilih 2 BUKTI KUAT (selain berbohong soal alibi)?",
      instruction:
        "Pilih 1 tersangka sebagai pembunuh utama, lalu tempelkan 2 kartu bukti pendukung yang membuktikan keterlibatannya.",
      type: "killer_and_reasons",
      correctKillerId: "victor",
      requiredReasonCount: 2,
      reasonOptions: [
        {
          id: "reason-strangled",
          label: "Keceplosan Metode Pembunuhan ('Mencekik')",
          detail:
            "Di Interogasi #2, tersangka menyebut kata 'mencekiknya', padahal polisi merahasiakan penyebab kematian dari semua orang.",
        },
        {
          id: "reason-gloves",
          label: "Protokol Wajib Sarung Tangan Properti",
          detail:
            "Email sutradara mewajibkan kru properti memakai sarung tangan (tersedia di Art Dept), menjelaskan mengapa tidak ada sidik jarinya di senjata.",
        },
        {
          id: "reason-timeline",
          label: "Celah Waktu Krusial (20:00 – 20:35)",
          detail:
            "Log akses menunjukkan ia berada di area ruang rias tepat saat waktu kematian (±20:30), sesaat sebelum Emily menemukan jasad dan menjerit.",
        },
        {
          id: "reason-poison",
          label: "Mengaku Meracuni Wiski dengan Vyxotine",
          detail: "Tersangka menulis sandi POISON di buku hariannya dan mengaku menaruh racun di trailer.",
        },
        {
          id: "reason-fingerprints",
          label: "Sidik Jari Ditemukan di Sabuk Korban",
          detail: "Lab forensik hanya menemukan sidik jari tersangka tersebut dan korban di senjata pembunuh.",
        },
        {
          id: "reason-scream",
          label: "Mengabaikan Suara Jeritan Wanita",
          detail: "Tersangka mendengar jeritan setelah pukul 20:30 namun memilih tidak memeriksanya.",
        },
      ],
      validReasonIds: ["reason-strangled", "reason-gloves", "reason-timeline"],
      hints: [
        {
          level: 1,
          title: "Petunjuk 1 — Waspadai Jebakan (Red Herring)",
          text: "Emily memang meracuni Olivia, tetapi laporan polisi menyebut Olivia tewas DICEKIK, bukan diracun. Baca ulang dengan sangat teliti Interogasi #2 milik Victor.",
        },
        {
          level: 2,
          title: "Petunjuk 2 — Rahasia Polisi & Sidik Jari",
          text: "1) Di Incident Report, polisi merahasiakan cara Olivia dibunuh—siapa yang keceplosan tahu caranya? 2) Cek poin ke-5 di Email Sutradara tentang kenapa sidik jari pelaku tidak tertinggal.",
        },
        {
          level: 3,
          title: "Petunjuk 3 — Kunci Akhir",
          text: "Victor keceplosan menyebut 'mencekiknya' di Interogasi #2, dan sebagai Prop Master ia wajib memakai sarung tangan (tersedia di Art Dept dekat ruang rias) sehingga tidak meninggalkan sidik jari di sabuk.",
        },
      ],
      successHeadline: "KASUS TERPECAHKAN!",
      successMessage:
        "Luar biasa, Detektif! Victor Stone resmi ditangkap atas pembunuhan berencana terhadap Olivia Bennett.",
    },
  ],
  debrief: {
    killerName: "Victor Stone (Prop Master)",
    summary:
      "Victor Stone adalah pelaku pembunuhan Olivia Bennett. Ia memanfaatkan kekacauan di lokasi syuting, memakai sarung tangan properti agar tidak meninggalkan sidik jari, mencekik Olivia dengan sabuknya sendiri, lalu memanipulasi cerita kehilangan keycard.",
    timeline: [
      {
        time: "19:35",
        event:
          "Olivia tiba sangat mabuk. Victor mengantarnya ke Dressing Room lalu keluar pukul 19:40.",
      },
      {
        time: "19:50",
        event:
          "Robert Hastings masuk area Makeup/Workshop dan menyegel Set Design Workshop pukul 20:05 karena korsleting.",
      },
      {
        time: "20:00 – 20:35",
        event:
          "Victor kembali masuk area Makeup Room. Ia mengambil sarung tangan (dari Art Dept / protokol properti), mencekik Olivia di Dressing Room sekitar ±20:30, melempar sabuk ke luar trailer, lalu keluar pukul 20:35.",
      },
      {
        time: "20:20 – 20:44",
        event:
          "Emily masuk untuk mengecek kondisi Olivia (yang sempat ia racuni pelan-pelan). Setelah pukul 20:30, Emily menemukan Olivia sudah tewas, menjerit (terdengar oleh Robert), lalu panik dan bersembunyi.",
      },
      {
        time: "22:00",
        event:
          "Robert Hastings masuk ke Dressing Room dan menemukan jasad Olivia, lalu memanggil polisi.",
      },
    ],
    keyDeductions: [
      {
        title: "1. Keceplosan Informasi Rahasia (Guilty Knowledge)",
        explanation:
          "Di Laporan Kejadian, polisi menegaskan metode pembunuhan dirahasiakan dari semua kru. Namun di Interogasi #2, Victor tanpa sadar berkata: 'Saya harap Anda menemukan siapa pun yang MENCEKIKNYA.'",
      },
      {
        title: "2. Mengapa Tidak Ada Sidik Jari Victor?",
        explanation:
          "Email Sutradara poin #5 mewajibkan penggunaan sarung tangan untuk semua properti (tersedia di Art Department, tepat di sebelah ruang rias). Sementara sidik jari Emily ada di sabuk karena sering berlatih kostum/gladi resik bersama Olivia.",
      },
      {
        title: "3. Alibi Studio 4 yang Mustahil",
        explanation:
          "Victor mengaku kehilangan keycard di Studio 1 lalu bekerja di Studio 4. Padahal Studio 2 disegel (14:00–22:00) dan pintu Studio 1 → Studio 3 adalah Pintu Merah wajib keycard. Log juga membuktikan ia berada di area Makeup Room pukul 20:00–20:35.",
      },
    ],
  },
};
