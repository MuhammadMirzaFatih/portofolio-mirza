import { ProjectScreenshot } from "./projects";

export type CaseStudySlug = "skillswap" | "edutrack-id" | "plusfood";

export interface CaseStudyMetric {
  value: string;
  label: string;
  detail: string;
}

export interface CaseStudyRoleBlock {
  role: string;
  focus: string;
  capabilities: string[];
}

export interface CaseStudyFinding {
  id: string;
  severity: "Mayor" | "Minor";
  area: string;
  problem: string;
  solution: string;
}

export interface CaseStudyData {
  slug: CaseStudySlug;
  indexNumber: string;
  title: string;
  subtitle: string;
  contextBadge: string;
  period: string;
  myRole: string;
  teamContext: string;
  tools: string[];
  heroImage: string;
  heroFit?: "cover" | "contain";
  prototypeUrl?: string;
  githubUrl?: string;
  metrics?: CaseStudyMetric[];
  overview: string;
  problemTitle: string;
  problemPoints: {
    heading: string;
    description: string;
  }[];
  processTitle: string;
  processDescription: string;
  designRationale?: {
    title: string;
    summary: string;
    points: string[];
  };
  roleArchitecture?: CaseStudyRoleBlock[];
  flowSteps: {
    step: string;
    title: string;
    detail: string;
  }[];
  usabilityFindings?: {
    title: string;
    subtitle: string;
    items: CaseStudyFinding[];
  };
  qualityAudit?: {
    title: string;
    summary: string;
    scores: {
      metric: string;
      before: string;
      after: string;
    }[];
  };
  gallery: ProjectScreenshot[];
  honestScope: {
    whatDone: string[];
    limitations: string[];
    learnings: string[];
  };
}

export const caseStudiesData: Record<CaseStudySlug, CaseStudyData> = {
  skillswap: {
    slug: "skillswap",
    indexNumber: "01",
    title: "SkillSwap",
    subtitle:
      "Menjaga konsistensi visual dan pengalaman mahasiswa dalam ekosistem micro-volunteering berbasis TimeCoin.",
    contextBadge: "Finalis International UI/UX Competition (Gayatama 5)",
    period: "2026",
    myRole: "UI Designer — Peran Mahasiswa (Student) di Figma",
    teamContext: "Proyek tim kompetisi (3 peran ekosistem; poster ekosistem dikerjakan anggota tim).",
    tools: ["Figma", "Canva"],
    heroImage: "/projects/skillswap/01-onboarding-portfolio.png",
    heroFit: "contain",
    prototypeUrl:
      "https://www.figma.com/proto/2KWFxbPmWK6vQRAXCBtAqs/SKILLSWAP?node-id=248-2551&t=nCCyW0VvAtfPWZmr-1&scaling=min-zoom&content-scaling=fixed&page-id=112%3A4405&starting-point-node-id=389%3A2039&show-proto-sidebar=1",
    overview:
      "SkillSwap adalah rancangan aplikasi mobile ekosistem tiga peran — Mahasiswa, Mitra UMKM, dan Mentor Ahli — yang menggantikan transaksi uang dengan ekonomi TimeCoin untuk micro-volunteering dan barter keahlian, hingga portofolio mahasiswa terbentuk otomatis setelah menyelesaikan tugas.",
    problemTitle: "Tantangan: Menyatukan 3 Peran dalam Satu Alur TimeCoin yang Jelas",
    problemPoints: [
      {
        heading: "Kesenjangan Pengalaman Nyata Mahasiswa",
        description:
          "Mahasiswa butuh proyek mikro nyata untuk membangun portofolio terverifikasi sebelum lulus, namun sulit menembus kesempatan kerja penuh waktu.",
      },
      {
        heading: "Kebutuhan UMKM & Bimbingan Terarah",
        description:
          "Mitra UMKM membutuhkan bantuan keahlian digital/operasional ringan, sementara Mentor Ahli berperan meninjau kualitas hasil kerja mahasiswa.",
      },
      {
        heading: "Menjaga Kohesi Antarmuka Lintas Peran",
        description:
          "Karena dikerjakan secara tim dengan pembagian peran desain, tampilan POV Mahasiswa harus menyatu mulus dengan POV Mentor Ahli dan POV Mitra UMKM.",
      },
    ],
    processTitle: "Alur Kerja Mahasiswa End-to-End di Figma",
    processDescription:
      "Berfokus penuh pada perjalanan pengguna Mahasiswa (Student) dari pertama membuka aplikasi, memilih gig, bekerja di ruang sesi bersama mentor, hingga mendapatkan TimeCoin dan portofolio otomatis.",
    designRationale: {
      title: "Alasan Keputusan Desain: Menyelaraskan POV Mahasiswa ke POV Mentor & POV UMKM",
      summary:
        "Dalam pembagian kerja tim, rekan saya terlebih dahulu menyusun rancangan tampilan untuk POV Mentor Ahli dan POV Mitra UMKM. Tugas saya di sisi POV Mahasiswa adalah menerjemahkan bahasa visual tersebut agar seluruh aplikasi terasa dirancang sebagai satu produk yang utuh.",
      points: [
        "Mengikuti sistem warna, radius kartu, dan hierarki tipografi yang telah ditetapkan pada layar POV Mentor dan POV UMKM sehingga perpindahan antar-peran tetap konsisten.",
        "Menonjolkan status TimeCoin dan progres verifikasi mentor di layar utama Mahasiswa agar pengguna langsung paham imbal balik non-moneter dari setiap gig.",
        "Menutup perjalanan tugas dengan layar Auto-Portfolio & Reward Hub agar mahasiswa melihat hasil akhir kerja mereka langsung tersimpan sebagai bukti karya.",
      ],
    },
    roleArchitecture: [
      {
        role: "Mahasiswa (Fokus Desain Saya)",
        focus: "Menjelajahi gig, mengerjakan tugas di workspace, dan membangun portofolio otomatis.",
        capabilities: [
          "Onboarding menuju auto-portfolio",
          "Eksplorasi detail tugas & syarat",
          "Ruang sesi, kirim karya, dan reward TimeCoin",
        ],
      },
      {
        role: "Mitra UMKM (Rancangan Tim)",
        focus: "Mengajukan kebutuhan bantuan keahlian mikro berbasis TimeCoin.",
        capabilities: [
          "Pembuatan brief tugas untuk mahasiswa",
          "Peninjauan progres & penyelesaian transaksi TimeCoin",
        ],
      },
      {
        role: "Mentor Ahli (Rancangan Tim)",
        focus: "Mendampingi dan memvalidasi kualitas hasil kerja mahasiswa.",
        capabilities: [
          "Review hasil kerja di session workspace",
          "Validasi kualitas sebelum TimeCoin cair",
        ],
      },
    ],
    flowSteps: [
      {
        step: "01",
        title: "Onboarding Auto-Portfolio",
        detail:
          "Memperkenalkan konsep barter waktu & keahlian sejak layar pembuka dengan penekanan bahwa setiap tugas terverifikasi otomatis menjadi portofolio.",
      },
      {
        step: "02",
        title: "Gig Detail & Pengambilan Tugas",
        detail:
          "Menyajikan kebutuhan Mitra UMKM, estimasi TimeCoin, tenggat waktu, serta peran Mentor pendamping secara ringkas agar mudah diputuskan.",
      },
      {
        step: "03",
        title: "Session Workspace & Submit Work",
        detail:
          "Ruang kolaborasi terstruktur untuk mengunggah progres karya, menerima masukan Mentor, hingga pengiriman final.",
      },
      {
        step: "04",
        title: "Reward Hub & Transaksi TimeCoin",
        detail:
          "Konfirmasi pencairan TimeCoin yang transparan beserta riwayat kredit waktu yang dapat ditukarkan dengan sesi belajar atau layanan keahlian lain.",
      },
    ],
    gallery: [
      { src: "/projects/skillswap/01-onboarding-portfolio.png", label: "Onboarding Auto-Portfolio" },
      { src: "/projects/skillswap/02-gig-detail.png", label: "Detail Tugas (Student)" },
      { src: "/projects/skillswap/03-submit-work.png", label: "Kirim Hasil Kerja" },
      { src: "/projects/skillswap/04-reward-hub.png", label: "Reward Hub TimeCoin" },
      { src: "/projects/skillswap/05-session-workspace.png", label: "Ruang Sesi & Review" },
      { src: "/projects/skillswap/06-task-details.png", label: "Detail Pembuatan Tugas" },
      { src: "/projects/skillswap/07-payment-sent.png", label: "Transaksi TimeCoin" },
      { src: "/projects/skillswap/08-poster-ekosistem.jpg", label: "Poster Ekosistem" },
    ],
    honestScope: {
      whatDone: [
        "Merancang seluruh alur layar POV Mahasiswa (Student) dan prototipe interaktif di Figma.",
        "Menjaga kohesi komponen dan tata bahasa visual terhadap desain POV Mentor & POV UMKM dari anggota tim.",
        "Mengantarkan tim menjadi Finalis International UI/UX Competition (Gayatama 5) UNESA 2026.",
      ],
      limitations: [
        "Proyek diselesaikan dalam lingkup kompetisi tim tanpa sesi wawancara pengguna atau usability testing formal.",
        "Poster ekosistem dan layar untuk peran selain Mahasiswa dikerjakan oleh anggota tim lain.",
      ],
      learnings: [
        "Mendesain di dalam tim menuntut kepekaan membaca pola desain peran lain supaya sistem visual tidak terpecah.",
        "Menyederhanakan alur transaksi non-uang (TimeCoin) butuh feedback visual yang eksplisit di tiap transisi status.",
      ],
    },
  },

  "edutrack-id": {
    slug: "edutrack-id",
    indexNumber: "02",
    title: "EduTrack.id",
    subtitle:
      "Menyatukan pengelolaan tugas, penilaian guru, dan rapor digital siswa dalam satu portal web tiga peran.",
    contextBadge: "Magang UI/UX Designer Intern · VINIX7",
    period: "Mei – Juni 2026",
    myRole: "UI Designer, UX Designer, UX Researcher",
    teamContext: "Proyek magang UI/UX Design (fokus perancangan web portal hingga prototipe high-fidelity).",
    tools: ["Figma"],
    heroImage: "/projects/edutrack/02-dashboard-siswa.jpg",
    heroFit: "contain",
    overview:
      "EduTrack.id adalah portal web pendidikan yang dirancang untuk menyederhanakan alur pengelolaan tugas dan penilaian akademik bagi tiga peran utama — Admin, Guru, dan Siswa — dilengkapi fitur Rapor Digital yang transparan.",
    problemTitle: "Masalah Akademik yang Dihadapi Sekolah & Guru",
    problemPoints: [
      {
        heading: "Sistem Akademik Belum Terintegrasi",
        description:
          "Pengelolaan daftar kelas, pembagian tugas, hingga rekap nilai sering tersebar di alur yang terpisah sehingga menyulitkan koordinasi.",
      },
      {
        heading: "Antarmuka Portal Kurang Intuitif",
        description:
          "Banyak portal edukasi konvensional memiliki navigasi rumit yang membuat guru lambat memantau pengumpulan dan siswa bingung melihat nilai.",
      },
      {
        heading: "Kebutuhan Transparansi Penilaian",
        description:
          "Siswa dan guru membutuhkan tampilan ringkasan perkembangan nilai per semester yang mudah dibaca tanpa harus mengolah tabel manual.",
      },
    ],
    processTitle: "Struktur Perancangan UI/UX & Arsitektur 3 Peran",
    processDescription:
      "Dimulai dari merumuskan kebutuhan fungsional dan ruang lingkup, memetakan user flow antar-peran, menyusun arsitektur informasi dashboard, membuat wireframe, hingga merakit komponen reusable dan prototipe high-fidelity di Figma.",
    roleArchitecture: [
      {
        role: "Admin Sekolah",
        focus: "Pusat kendali data master dan pemantauan ringkasan sistem.",
        capabilities: [
          "Statistik ringkas total siswa, guru, dan kelas",
          "Kelola data siswa (tambah, edit, hapus)",
          "Kelola data guru, mata pelajaran, dan daftar kelas",
        ],
      },
      {
        role: "Guru",
        focus: "Efisiensi pembuatan tugas, pemantauan pengumpulan, dan penilaian.",
        capabilities: [
          "Monitoring kelas diajar, tugas aktif, dan tugas belum dinilai",
          "Form Buat Tugas Baru (judul, deskripsi, mapel, kelas, deadline)",
          "Daftar pengumpulan siswa & input nilai beserta feedback",
        ],
      },
      {
        role: "Siswa",
        focus: "Kejelasan tenggat tugas, jadwal pelajaran, dan Rapor Digital.",
        capabilities: [
          "Ringkasan tugas belum dikerjakan, terkumpul, & rata-rata nilai",
          "Jadwal pelajaran mingguan langsung di dashboard",
          "Rapor Digital dengan grafik perbandingan nilai antar-semester",
        ],
      },
    ],
    flowSteps: [
      {
        step: "01",
        title: "Login Berbasis Peran",
        detail:
          "Satu halaman masuk bersih untuk mengarahkan Admin, Guru, dan Siswa ke workspace masing-masing tanpa membingungkan navigasi.",
      },
      {
        step: "02",
        title: "Guru Membuat & Membagikan Tugas",
        detail:
          "Form terstruktur dengan mata pelajaran, kelas target, deadline, serta lampiran soal agar tugas langsung muncul di beranda siswa.",
      },
      {
        step: "03",
        title: "Pemantauan Pengumpulan & Penilaian",
        detail:
          "Guru melihat status pengumpulan siswa per tugas secara terpusat lalu memberikan nilai dan umpan balik langsung.",
      },
      {
        step: "04",
        title: "Rapor Digital Siswa",
        detail:
          "Menyajikan rata-rata nilai, nilai tertinggi/terendah, tabel per mata pelajaran, dan grafik perbandingan semester lalu vs semester ini.",
      },
    ],
    gallery: [
      { src: "/projects/edutrack/01-login.jpg", label: "Halaman Login Portal" },
      { src: "/projects/edutrack/02-dashboard-siswa.jpg", label: "Dashboard Siswa" },
      { src: "/projects/edutrack/03-rapor-digital-siswa.jpg", label: "Rapor Digital Siswa" },
      { src: "/projects/edutrack/04-dashboard-guru.jpg", label: "Dashboard Guru" },
      { src: "/projects/edutrack/05-manajemen-tugas-guru.png", label: "Manajemen Tugas Guru" },
      { src: "/projects/edutrack/06-buat-tugas-guru.png", label: "Buat Tugas Baru (Guru)" },
      { src: "/projects/edutrack/07-detail-tugas-guru.jpg", label: "Detail Tugas & Penilaian" },
      { src: "/projects/edutrack/08-admin-daftar-siswa.png", label: "Dashboard Admin · Data Siswa" },
      { src: "/projects/edutrack/09-admin-daftar-guru.png", label: "Dashboard Admin · Data Guru" },
      { src: "/projects/edutrack/10-admin-daftar-kelas.png", label: "Dashboard Admin · Data Kelas" },
    ],
    honestScope: {
      whatDone: [
        "Menyusun kebutuhan fungsional, alur pengguna (user flow), dan arsitektur informasi untuk Admin, Guru, serta Siswa.",
        "Merancang wireframe hingga 10 layar utama high-fidelity dan komponen reusable di Figma untuk menjaga konsistensi sidebar, kartu metrik, dan tabel.",
      ],
      limitations: [
        "Ruang lingkup proyek berhenti di tahap prototipe UI/UX (belum mencakup implementasi back-end, database, notifikasi real-time, maupun mobile-responsive build).",
        "Tidak dilakukan wawancara pengguna atau usability testing formal pada tahap ini.",
      ],
      learnings: [
        "Perbedaan peran (Admin vs Guru vs Siswa) membutuhkan porsi hierarki yang berbeda: Admin butuh tabel padat, Guru butuh aksi cepat menilai, Siswa butuh kejelasan tenggat.",
        "Menstandarkan komponen kartu metrik dan sidebar di Figma mempercepat perancangan lintas 10 layar.",
      ],
    },
  },

  plusfood: {
    slug: "plusfood",
    indexNumber: "03",
    title: "PlusFood",
    subtitle:
      "Marketplace makanan surplus kampus dengan arsitektur Dual-Perspective, riset lapangan, dan validasi Microsoft Clarity.",
    contextBadge: "Proyek Utama Studi Independen MSIB Batch 5 · VINIX7",
    period: "Agustus – Desember 2026",
    myRole: "UI/UX Drafter (~50% Layar Final di Figma), UX Researcher, Kontributor Back-End & QA",
    teamContext: "Proyek kolaboratif 10 minggu bersama rekan tim (Laravel 11/13, Vue.js 3, Inertia.js, Tailwind CSS, Supabase).",
    tools: [
      "Figma",
      "UX Research",
      "Microsoft Clarity",
      "Antigravity",
      "Laravel",
      "Vue.js",
      "Inertia.js",
      "Tailwind CSS",
      "Supabase",
    ],
    heroImage: "/projects/plusfood/01-beranda.jpg",
    heroFit: "cover",
    githubUrl: "https://github.com/arya27Q/PlusFood-app",
    metrics: [
      {
        value: "100%",
        label: "Task Success Rate",
        detail: "Seluruh 3 penguji lapangan menuntaskan skenario utama tanpa bimbingan.",
      },
      {
        value: "6,0 / 7",
        label: "Skor SEQ Rata-rata",
        detail: "Kategori Baik/Mudah (rincian penguji: 6/7, 5/7, dan 7/7).",
      },
      {
        value: "83 → 100",
        label: "Lighthouse Accessibility",
        detail: "Peningkatan aksesibilitas & SEO POV Mahasiswa mobile menjadi zona hijau.",
      },
    ],
    overview:
      "PlusFood menghubungkan mahasiswa hemat dengan UMKM kuliner sekitar kampus melalui flash-sale makanan surplus diskon 60%–80% dan mekanisme QR self-pickup, dibangun secara Dual-Perspective untuk kebutuhan pembeli mobile-first dan kasir UMKM.",
    problemTitle: "Dua Masalah Nyata & Insight Wawancara Lapangan",
    problemPoints: [
      {
        heading: "Krisis Mahasiswa Kos (Agus & Riko — Mahasiswa Rantau)",
        description:
          "Dengan anggaran makan ketat sekitar Rp11.000–Rp15.000/hari, mahasiswa sering menghabiskan 15–30 menit berkeliling malam hari tanpa kepastian stok makanan murah.",
      },
      {
        heading: "Kerugian Surplus UMKM (Mas Danu — Kantin Greenwood UNESA)",
        description:
          "Gerai UMKM menanggung estimasi kerugian ~Rp40.000/outlet/minggu akibat stok makanan tak terjual, sementara promo manual lewat IG Story lambat dan tanpa reservasi instan.",
      },
      {
        heading: "Solusi Terintegrasi (Triple Impact)",
        description:
          "Kepastian porsi lewat reservasi kunci stok & tiket QR untuk mahasiswa, pemulihan modal harian tanpa potongan komisi bagi UMKM, serta pengurangan food waste kampus.",
      },
    ],
    processTitle: "Arsitektur Dual-POV & Alur Self-Pickup",
    processDescription:
      "Merancang sekitar 50% layar final di Figma bersama tim untuk memisahkan pengalaman mobile-first mahasiswa dari dashboard kasir operasional Mitra UMKM.",
    roleArchitecture: [
      {
        role: "POV Mahasiswa (Mobile-First)",
        focus: "Jelajah cepat tanpa login paksa di awal hingga terbit tiket QR pickup.",
        capabilities: [
          "Filter radius zona kampus, harga, diet & catatan alergi",
          "Mode jelajah bebas login (browse-first) & lock stok instan",
          "Opsi wadah ramah lingkungan (bawa wadah sendiri Rp0) & QR Ticket",
        ],
      },
      {
        role: "POV Mitra UMKM (Kasir Desktop & Mobile)",
        focus: "Unggah surplus kilat (< 1 menit) dan validasi tiket anti-klaim ganda.",
        capabilities: [
          "Smart Recovery Assistant menghitung persentase balik modal",
          "Monitoring pesanan real-time tanpa reload halaman",
          "Scan QR kamera/input token 3 digit dengan proteksi double-claim",
        ],
      },
    ],
    flowSteps: [
      {
        step: "01",
        title: "Browse-First Tanpa Terhalang Login",
        detail:
          "Pada perangkat mobile, mahasiswa langsung masuk ke beranda katalog tanpa splash screen atau login wajib di awal untuk memangkas friksi.",
      },
      {
        step: "02",
        title: "Filter Zona Kampus & Catatan Alergi",
        detail:
          "Mahasiswa menyaring porsi berdasarkan kampus, harga hemat, preferensi diet, lalu memilih kemasan ramah lingkungan sebelum checkout.",
      },
      {
        step: "03",
        title: "Tiket QR & Token 3 Digit",
        detail:
          "Pemesanan mengunci kuota stok otomatis dan menerbitkan tiket QR unik untuk ditunjukkan saat penjemputan di kasir warung.",
      },
      {
        step: "04",
        title: "Validasi Kasir & Pelacak Pemulihan Modal",
        detail:
          "Mitra memindai QR (< 3 detik) dengan proteksi anti-klaim ganda; saldo pemulihan modal dan estimasi CO2e langsung terakumulasi.",
      },
    ],
    usabilityFindings: {
      title: "Temuan Usability Testing (Think-Aloud + Microsoft Clarity)",
      subtitle:
        "Diujikan tanpa bimbingan (No Guidance) kepada 3 penguji lapangan: Andika (Mahasiswa, 6/7), Raka (Mahasiswa, 5/7), dan Mas Danu (Mitra UMKM, 7/7) pada lingkungan deployment uji.",
      items: [
        {
          id: "U-01",
          severity: "Mayor",
          area: "Katalog & Kartu Menu (POV Mahasiswa)",
          problem:
            "Rekaman Microsoft Clarity mendeteksi 3 dead clicks (detik 1:28–1:34) karena penguji mengklik foto produk dan label harga, padahal hanya judul kartu yang bisa diklik.",
          solution:
            "Membungkus seluruh area kartu menu dalam satu area klik terpadu dengan efek hover dan indikator panah aksi yang jelas.",
        },
        {
          id: "U-02",
          severity: "Minor",
          area: "Detail Produk Mobile",
          problem:
            "Label Halal/Vegetarian sempat disangka tombol filter dan tampilan informasi detail di layar HP memicu scroll berlebihan.",
          solution:
            "Mengubah label menjadi badge statis non-interaktif dan merapikan informasi lewat chunking sehingga tinggi scroll berkurang >60%.",
        },
        {
          id: "U-03",
          severity: "Minor",
          area: "Onboarding Mobile",
          problem:
            "Splash screen awal di perangkat mobile terasa sempit dan pengguna harus masuk ulang setelah mendaftar.",
          solution:
            "Menghapus splash screen khusus mobile dan menggantinya dengan alur browse-first (frictionless UX) di mana login hanya diminta saat reservasi.",
        },
      ],
    },
    qualityAudit: {
      title: "Hasil Audit Chrome Lighthouse (POV Mahasiswa Mobile)",
      summary:
        "Selain usability testing, dilakukan optimasi performa gambar WebP (eager + fetchpriority='high'), penyesuaian rasio kontras warna >= 5,2:1, atribut aria-label, serta isolasi hak akses peran (RBAC). Portal POV Mitra UMKM mencapai skor 100 di seluruh parameter.",
      scores: [
        { metric: "Performance (Mobile)", before: "81", after: "91" },
        { metric: "Accessibility (Mobile)", before: "83", after: "100" },
        { metric: "SEO (Mobile)", before: "92", after: "100" },
        { metric: "Best Practices", before: "100", after: "100" },
      ],
    },
    gallery: [
      { src: "/projects/plusfood/01-beranda.jpg", label: "Beranda Mahasiswa" },
      { src: "/projects/plusfood/02-katalog.jpg", label: "Katalog Surplus" },
      { src: "/projects/plusfood/03-checkout.jpg", label: "Checkout & Jadwal Ambil" },
      { src: "/projects/plusfood/04-wadah-alergi.jpg", label: "Pilihan Wadah & Catatan Alergi" },
      { src: "/projects/plusfood/05-dashboard-mitra.jpg", label: "Dashboard Mitra UMKM" },
      { src: "/projects/plusfood/06-input-surplus.jpg", label: "Kelola & Input Surplus Kilat" },
      { src: "/projects/plusfood/07-scan-qr.jpg", label: "Scan QR Code Mahasiswa" },
      { src: "/projects/plusfood/08-validasi-sukses.jpg", label: "Validasi Tiket Kasir" },
    ],
    honestScope: {
      whatDone: [
        "Merancang sekitar 50% layar final di Figma bersama tim pada fase UI/UX, lalu melakukan wawancara kebutuhan pengguna dan Usability Testing (Think-Aloud + Microsoft Clarity).",
        "Membantu implementasi di stack Laravel, Vue.js, Inertia.js, Tailwind CSS dengan bantuan Antigravity serta pengujian QA dan audit RBAC.",
      ],
      limitations: [
        "Mekanisme pembayaran masih menggunakan Sandbox Payment Simulator (belum terhubung ke gateway QRIS/perbankan nyata).",
        "Pengujian lapangan dilakukan dalam skala uji coba terarah pada 3 penguji representatif sebelum paket hosting pengujian berakhir; source code diarsipkan lengkap di GitHub.",
      ],
      learnings: [
        "Session recording & heatmap Microsoft Clarity langsung membongkar masalah nyata (dead clicks pada gambar kartu) yang sering luput saat desainer mengetes desainnya sendiri.",
        "Alur tanpa splash screen di mobile terbukti memangkas hambatan pengguna sebelum mereka berniat membeli.",
      ],
    },
  },
};
