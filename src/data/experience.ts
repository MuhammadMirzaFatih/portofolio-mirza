export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  type: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
  skills: string[];
  accentColor: "cyan" | "purple";
}

export interface CertificationItem {
  title: string;
  issuer: string;
  period?: string;
}

export const experiencesData: ExperienceItem[] = [
  {
    id: "vinix7-msib-batch5",
    role: "Web & UI/UX Developer",
    company: "VINIX7 (Studi Independen MSIB Batch 5)",
    type: "Studi Independen",
    period: "Agustus 2026 – Desember 2026",
    location: "Indonesia",
    description:
      "Mengembangkan proyek utama dan proyek akhir berbasis tim dan front-end untuk kebutuhan marketplace makanan surplus serta platform pembelajaran interaktif.",
    highlights: [
      "Proyek utama, PlusFood (marketplace makanan surplus untuk mahasiswa dan UMKM kuliner sekitar kampus): merancang sekitar 50% layar final di Figma, berkontribusi di back-end sebagai developer junior, dan menguji aplikasi sebagai QA.",
      "Proyek akhir, VINIX7 Academy (platform mini-course dan penilaian interaktif): membangun front-end dengan progressive gating, kuis per modul, dan umpan balik skor menggunakan React & Tailwind CSS (kode dibantu AI, saya menentukan kebutuhan fitur, meninjau, dan menguji hasilnya)."
    ],
    skills: ["Figma", "React", "Tailwind CSS", "QA Testing", "Junior Back-End"],
    accentColor: "cyan",
  },
  {
    id: "vinix7-smm-intern",
    role: "Social Media Marketing Intern",
    company: "VINIX7",
    type: "Magang",
    period: "Juli 2026 – Agustus 2026",
    location: "Indonesia",
    description:
      "Merancang strategi konten dan melakukan evaluasi performa berbasis data platform pada kanal Instagram dan TikTok.",
    highlights: [
      "Merancang dan menjalankan strategi konten dengan kerangka PAS dan AIDA di Instagram dan TikTok dengan jangkauan 22.000+ impressions.",
      "Memproduksi 11 aset Instagram (6 carousel, 5 Reels) dan 5 video TikTok; carousel terbaik mencapai 8.630 impressions, 3.145 reach, dan engagement rate 4,07%.",
      "Menganalisis data bawaan platform (carousel mengungguli Reels sebesar 96% dalam impressions) dan menjalankan A/B test pada hook serta durasi video untuk merekomendasikan video 8–15 detik dengan hook di awal."
    ],
    skills: ["Strategi Konten (PAS & AIDA)", "Instagram & TikTok", "A/B Testing", "Analitik Media Sosial"],
    accentColor: "purple",
  },
  {
    id: "vinix7-uiux-intern",
    role: "UI/UX Designer Intern",
    company: "VINIX7",
    type: "Magang",
    period: "Mei 2026 – Juni 2026",
    location: "Indonesia",
    description:
      "Merancang dan membuat prototipe portal web pendidikan EduTrack.id untuk tiga peran pengguna (Admin, Guru, Siswa) guna menyederhanakan alur penilaian dan tugas.",
    highlights: [
      "Berperan sebagai UI Designer, UX Designer, dan UX Researcher dalam menyusun kebutuhan fungsional, alur pengguna, arsitektur informasi dashboard, dan wireframe untuk pembuatan tugas serta pelaporan nilai.",
      "Membuat prototipe interaktif high-fidelity dan pustaka komponen yang dapat dipakai ulang di Figma agar tampilan konsisten di semua layar."
    ],
    skills: ["UI/UX Design", "Wireframing", "Information Architecture", "Prototyping", "Figma"],
    accentColor: "cyan",
  },
  {
    id: "unesa-ta-iss",
    role: "Teaching Assistant Information Systems Security",
    company: "Universitas Negeri Surabaya (UNESA)",
    type: "Posisi Kontrak",
    period: "Februari 2026 – Mei 2026",
    location: "Surabaya, Jawa Timur",
    description:
      "Mendampingi pelaksanaan perkuliahan mata kuliah Information Systems Security pada program studi Sistem Informasi.",
    highlights: [
      "Membantu dosen dalam 16 sesi perkuliahan untuk 35 mahasiswa (posisi kontrak)."
    ],
    skills: ["Asistensi Perkuliahan", "Information Systems Security", "Komunikasi Akademik"],
    accentColor: "purple",
  },
  {
    id: "sman3-ict-ta",
    role: "ICT Club Teaching Assistant",
    company: "SMA Negeri 3 Sidoarjo",
    type: "Asisten Pengajar",
    period: "Oktober 2023 – Desember 2023",
    location: "Sidoarjo, Jawa Timur",
    description:
      "Membimbing siswa ekstrakurikuler ICT Club dalam memahami dasar-dasar UI/UX Design serta perancangan alur sistem yang terstruktur.",
    highlights: [
      "Membimbing 15 siswa dalam dasar-dasar UI/UX, mengarahkan mereka mengubah logika sistem menjadi antarmuka, flowchart, dan aset visual yang jelas.",
      "Memfasilitasi sesi tinjauan navigasi dan tata letak untuk proyek siswa serta membuat dokumentasi desain dan diagram untuk pembelajaran."
    ],
    skills: ["Dasar UI/UX", "Flowchart", "Aset Visual", "Dokumentasi Desain"],
    accentColor: "cyan",
  },
];

export const certificationsData: CertificationItem[] = [
  {
    title: "Finalis, International UI/UX Competition (Gayatama 5)",
    issuer: "Universitas Negeri Surabaya (UNESA)",
    period: "Oktober 2026",
  },
  {
    title: "UI/UX Research & Design: Fullstack Intensive Bootcamp",
    issuer: "MySkill",
  },
  {
    title: "Certificate of Competence in UI/UX (Figma)",
    issuer: "Special Skill Indonesia",
  },
  {
    title: "WebDev & UI/UX Fast-Track Internship",
    issuer: "VINIX7",
  },
  {
    title: "Belajar Dasar Manajemen Proyek",
    issuer: "Dicoding Indonesia",
  },
];
