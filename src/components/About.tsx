"use client";

import React from "react";
import { GraduationCap, Award, CheckCircle2 } from "lucide-react";
import { Reveal, ShimmerImage } from "@/components/MotionPrimitives";

export default function About() {
  const designSkills = [
    "UI/UX Design",
    "UX Research",
    "Wireframing",
    "Prototyping",
    "User Flow",
    "Information Architecture",
    "Design System",
  ];

  const designTools = ["Figma", "FigJam", "Canva", "Affinity", "Microsoft Clarity"];

  const devSkills = [
    "HTML & CSS",
    "React",
    "Vite",
    "Tailwind CSS",
    "Next.js",
    "Laravel",
    "Vue.js",
    "Inertia.js",
    "Express.js",
    "TypeScript",
    "Prisma",
    "MySQL",
    "Supabase",
    "Flutter",
    "Antigravity",
  ];

  return (
    <section id="tentang" className="py-16 sm:py-24 border-b border-rule-200 overflow-x-clip">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal variant="fade-up">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-10 sm:mb-12 border-b border-rule-200">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-ink-500 block mb-2">
                01 / Tentang Saya
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink-900 tracking-tight">
                Latar Belakang &amp; Keahlian
              </h2>
            </div>
            <p className="text-sm text-ink-700 max-w-md">
              Berfokus pada perancangan UI/UX yang rapi dan terstruktur, dilengkapi pemahaman teknis front-end dan analitik media sosial.
            </p>
          </div>
        </Reveal>

        {/* Top Grid: Clean Editorial Photo Frame + Bio & Education */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start mb-16">
          {/* Clean Editorial Portrait Frame (#4 Split Screen Slide-in Left) */}
          <Reveal variant="split-left" className="md:col-span-5">
            <div className="max-w-sm mx-auto md:mx-0">
              <div className="rounded-2xl bg-white border border-rule-200 p-3 shadow-editorial spring-card">
                <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden bg-paper-100">
                  <ShimmerImage
                    src="/mirza.jpg"
                    alt="Foto Muhammad Mirza Fatih, Mahasiswa Sistem Informasi UNESA & UI/UX Designer"
                    width={480}
                    height={600}
                    priority
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="pt-3.5 pb-1 px-1 flex items-center justify-between gap-3 text-xs">
                  <div>
                    <span className="font-bold text-ink-900 block">
                      Muhammad Mirza Fatih
                    </span>
                    <span className="text-ink-500">S1 Sistem Informasi · UNESA</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-medium shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                    Siap Magang
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Bio + Education (#4 Split Screen Slide-in Right) */}
          <Reveal variant="split-right" delay={80} className="md:col-span-7 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-white border border-rule-200 shadow-editorial">
              <h3 className="text-xs font-mono uppercase tracking-wider text-studio-600 font-semibold mb-3">
                Profil Singkat
              </h3>
              <p className="text-ink-900 text-base sm:text-lg leading-relaxed font-normal mb-4">
                Mahasiswa Sistem Informasi Universitas Negeri Surabaya dan finalis{" "}
                <span className="font-semibold">
                  International UI/UX Competition (Gayatama 5)
                </span>{" "}
                yang fokus mencari kesempatan magang UI/UX Design.
              </p>
              <p className="text-ink-700 text-sm sm:text-base leading-relaxed">
                Terbiasa merancang antarmuka web dan mobile multi-peran mulai dari penyusunan kebutuhan fungsional, alur pengguna, wireframe, hingga prototipe interaktif di Figma. Pengalaman di pengembangan front-end dan pemasaran media sosial membantu saya menerjemahkan desain menjadi produk yang realistis untuk dibangun tim engineer.
              </p>
            </div>

            {/* Education Card */}
            <div className="p-6 sm:p-7 rounded-2xl bg-white border border-rule-200 shadow-editorial">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-paper-100 border border-rule-200 text-ink-900 shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-ink-500 block mb-1">
                    Pendidikan Tinggi
                  </span>
                  <h4 className="text-lg font-bold text-ink-900">
                    Universitas Negeri Surabaya (UNESA)
                  </h4>
                  <p className="text-studio-600 font-semibold text-sm mb-3">
                    Sarjana (S1) Sistem Informasi
                  </p>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-paper-50 border border-rule-200 text-ink-700 text-xs">
                    <Award className="w-3.5 h-3.5 text-studio-600 shrink-0" />
                    <span>Finalis International UI/UX Competition (Gayatama 5) · Okt 2026</span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Skills Matrix */}
        <div>
          <Reveal variant="fade-up">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
              <h3 className="text-xl sm:text-2xl font-bold text-ink-900 tracking-tight">
                Keahlian &amp; Perangkat Kerja
              </h3>
              <p className="text-xs sm:text-sm text-ink-500">
                Kompetensi inti desain produk dan pendukung teknis
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Skill 1 (#10 Bento Build) */}
            <Reveal variant="bento" delay={0} className="h-full">
              <div className="h-full p-6 rounded-2xl bg-white border border-rule-200 hover:border-rule-300 shadow-editorial spring-card flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-rule-200">
                    <span className="text-xs font-mono text-studio-600 font-semibold">01 / INTI</span>
                    <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-studio-50 text-studio-700 border border-studio-200">
                      Desain
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-ink-900 mb-2">
                    Desain &amp; Riset UI/UX
                  </h4>
                  <p className="text-ink-700 text-xs sm:text-sm leading-relaxed mb-4">
                    Merancang antarmuka web dan mobile multi-peran dari analisis kebutuhan hingga sistem komponen.
                  </p>
                  <ul className="space-y-2 text-xs text-ink-700">
                    {designSkills.map((skill) => (
                      <li key={skill} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-studio-600 shrink-0" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            {/* Skill 2 (#10 Bento Build) */}
            <Reveal variant="bento" delay={85} className="h-full">
              <div className="h-full p-6 rounded-2xl bg-white border border-rule-200 hover:border-rule-300 shadow-editorial spring-card flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-rule-200">
                    <span className="text-xs font-mono text-ink-500 font-semibold">02 / ALAT</span>
                    <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-paper-100 text-ink-700 border border-rule-200">
                      Perangkat
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-ink-900 mb-2">
                    Tools Desain &amp; Evaluasi
                  </h4>
                  <p className="text-ink-700 text-xs sm:text-sm leading-relaxed mb-4">
                    Perangkat desain antarmuka, pemetaan alur, dan pencatatan perilaku pengguna lewat heatmap &amp; session recording.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {designTools.map((tool) => (
                      <span
                        key={tool}
                        className="px-3 py-1.5 rounded-lg bg-paper-50 border border-rule-200 text-ink-900 text-xs font-medium"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="pt-3 border-t border-rule-200 text-xs text-ink-500">
                  Pendukung: Strategi Konten (PAS/AIDA) &amp; Analitik Media Sosial
                </div>
              </div>
            </Reveal>

            {/* Skill 3 (#10 Bento Build) */}
            <Reveal variant="bento" delay={170} className="h-full">
              <div className="h-full p-6 rounded-2xl bg-white border border-rule-200 hover:border-rule-300 shadow-editorial spring-card flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-rule-200">
                    <span className="text-xs font-mono text-ink-500 font-semibold">03 / TEKNIS</span>
                    <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-paper-100 text-ink-700 border border-rule-200">
                      Antigravity
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-ink-900 mb-2">
                    Pengembangan Produk
                  </h4>
                  <p className="text-ink-700 text-xs sm:text-sm leading-relaxed mb-4">
                    Memahami implementasi front-end &amp; struktur data untuk memudahkan kolaborasi serah terima desain ke tim developer.
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {devSkills.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-paper-50 border border-rule-200 text-ink-700 font-mono text-[11px]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
