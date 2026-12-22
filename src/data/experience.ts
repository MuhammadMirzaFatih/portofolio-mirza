export interface ExperienceMetric {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  type: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
  metrics?: ExperienceMetric[];
  skills: string[];
  accentColor: "cyan" | "purple";
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  period: string;
  credentialId: string;
  badge?: string;
  highlightNumber?: number;
  highlightSuffix?: string;
  category: "uiux" | "vinix7" | "dicoding";
  pdfUrl: string;
  verifyUrl?: string;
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
      "Proyek utama, PlusFood (marketplace makanan surplus untuk mahasiswa dan UMKM kuliner sekitar kampus): merancang sekitar 50% layar final di Figma, menjalankan UX Research & Usability Testing (Think-Aloud + Microsoft Clarity pada 3 penguji dengan Task Success Rate 100% & SEQ 6,0/7), berkontribusi di back-end Laravel/Vue.js dibantu Antigravity, serta pengujian QA.",
      "Proyek akhir, VINIX7 Academy (platform mini-course & penilaian interaktif 10 modul): berperan sebagai Frontend Specialist menyusun design system, slicing UI di React, Vite, dan Tailwind CSS v4 dibantu Antigravity, serta meninjau dan menguji alur fungsional."
    ],
    metrics: [
      { value: 100, suffix: "%", label: "Task Success PlusFood" },
      { value: 6.0, decimals: 1, suffix: " / 7", label: "Skor SEQ PlusFood" },
      { value: 10, label: "Modul VINIX7 Academy" },
    ],
    skills: ["Figma", "UX Research", "Microsoft Clarity", "React", "Tailwind CSS", "Antigravity"],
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
    metrics: [
      { value: 22000, suffix: "+", label: "Total Impressions" },
      { value: 8630, label: "Impressions Carousel Terbaik" },
      { value: 4.07, decimals: 2, suffix: "%", label: "Engagement Rate Terbaik" },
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
    metrics: [
      { value: 16, label: "Sesi Perkuliahan" },
      { value: 35, label: "Mahasiswa Dibimbing" },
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
    metrics: [
      { value: 15, label: "Siswa Dibimbing" },
    ],
    skills: ["Dasar UI/UX", "Flowchart", "Aset Visual", "Dokumentasi Desain"],
    accentColor: "cyan",
  },
];

export const certificationsData: CertificationItem[] = [
  {
    id: "cert-gayatama",
    title: "Finalis, International UI/UX Competition (Gayatama 5)",
    issuer: "Universitas Negeri Surabaya (UNESA)",
    period: "13 Oktober 2026",
    credentialId: "156902/UN38.5/PM.05.02/2026",
    badge: "Finalis Internasional",
    category: "uiux",
    pdfUrl: "/certificates/gayatama-5-unesa.pdf",
  },
  {
    id: "cert-myskill",
    title: "UI-UX Research and Design: Fullstack Intensive Bootcamp (Batch 27)",
    issuer: "MySkill",
    period: "1 Juli 2026",
    credentialId: "MS-1/7/2026-7N2PPqiFc6e8STdXg08q",
    category: "uiux",
    pdfUrl: "/certificates/myskill-uiux-bootcamp.pdf",
  },
  {
    id: "cert-specialskill",
    title: "Sertifikat Kompetensi Bootcamp UI/UX Design",
    issuer: "Special Skill Indonesia",
    period: "5 Februari 2026",
    credentialId: "SSB36E014",
    badge: "Predikat Excellent",
    category: "uiux",
    pdfUrl: "/certificates/special-skill-uiux.pdf",
    verifyUrl: "https://specialskill.id/sertifikat",
  },
  {
    id: "cert-vinix-msib",
    title: "Studi Independen MSIB Batch 5 — Divisi Web & UI/UX Developer",
    issuer: "PT VINIX Seven Aurum",
    period: "23 Agu – 31 Des 2026",
    credentialId: "0548/CERT/VINIX7/XII/2026",
    badge: "Predikat Sangat Baik",
    category: "vinix7",
    pdfUrl: "/certificates/vinix7-msib-batch5.pdf",
  },
  {
    id: "cert-vinix-proyek-berdampak",
    title: "Sertifikat Proyek Berdampak — Divisi Web & UI/UX Developer",
    issuer: "PT VINIX Seven Aurum",
    period: "18 Desember 2026",
    credentialId: "1390/CERT/VINIX7/XII/2026",
    highlightNumber: 95,
    highlightSuffix: " / 100",
    category: "vinix7",
    pdfUrl: "/certificates/vinix7-proyek-berdampak.pdf",
  },
  {
    id: "cert-vinix-ft-uiux",
    title: "Magang Fast Track 2026 (UI/UX Designer)",
    issuer: "PT VINIX Seven Aurum",
    period: "6 Mei – 6 Juni 2026",
    credentialId: "007/Batch-V-MSIB/VINIX7",
    badge: "Predikat Sangat Baik",
    category: "vinix7",
    pdfUrl: "/certificates/vinix7-fasttrack-mei-juni.pdf",
  },
  {
    id: "cert-vinix-ft-smm",
    title: "Magang Fast Track 2026 (Social Media Marketing)",
    issuer: "PT VINIX Seven Aurum",
    period: "6 Juli – 6 Agustus 2026",
    credentialId: "007/Batch-V-MSIB/VINIX7",
    badge: "Predikat Sangat Baik",
    category: "vinix7",
    pdfUrl: "/certificates/vinix7-fasttrack-juli-agustus.pdf",
  },
  {
    id: "cert-dicoding-pm",
    title: "Belajar Dasar Manajemen Proyek",
    issuer: "Dicoding Indonesia",
    period: "23 Agustus 2026",
    credentialId: "72ZDM2L0JZYW",
    category: "dicoding",
    pdfUrl: "/certificates/dicoding-manajemen-proyek.pdf",
    verifyUrl: "https://www.dicoding.com/certificates/72ZDM2L0JZYW",
  },
  {
    id: "cert-dicoding-web",
    title: "Belajar Dasar Pemrograman Web",
    issuer: "Dicoding Indonesia",
    period: "19 Agustus 2026",
    credentialId: "2VX3VN2K4PYQ",
    category: "dicoding",
    pdfUrl: "/certificates/dicoding-pemrograman-web.pdf",
    verifyUrl: "https://www.dicoding.com/certificates/2VX3VN2K4PYQ",
  },
  {
    id: "cert-dicoding-fe",
    title: "Belajar Membuat Front-End Web untuk Pemula",
    issuer: "Dicoding Indonesia",
    period: "23 Agustus 2026",
    credentialId: "0LZ0JD7RQX65",
    category: "dicoding",
    pdfUrl: "/certificates/dicoding-frontend-pemula.pdf",
    verifyUrl: "https://www.dicoding.com/certificates/0LZ0JD7RQX65",
  },
  {
    id: "cert-dicoding-react",
    title: "Belajar Membuat Aplikasi Web dengan React",
    issuer: "Dicoding Indonesia",
    period: "19 Agustus 2026",
    credentialId: "1OP87DLG8ZQK",
    category: "dicoding",
    pdfUrl: "/certificates/dicoding-react.pdf",
    verifyUrl: "https://www.dicoding.com/certificates/1OP87DLG8ZQK",
  },
];
