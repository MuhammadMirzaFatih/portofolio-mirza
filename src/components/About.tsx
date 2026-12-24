"use client";

import React from "react";
import {
  GraduationCap,
  Code2,
  Wrench,
  CheckCircle2,
  Sparkles,
  Award
} from "lucide-react";
import { FigmaIcon } from "@/components/Icons";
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
    <section id="tentang" className="py-16 sm:py-24 lg:py-28 relative overflow-x-clip">
      {/* Background accents */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-purple-600/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-cyan-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal variant="fade-up">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Mengenal Lebih Dekat</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
              Tentang Saya
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Fokus utama di perancangan UI/UX, didukung pemahaman front-end dan analitik pemasaran digital.
            </p>
          </div>
        </Reveal>

        {/* Top Grid: Photo Card & Short Bio + Education */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-16">
          {/* Profile Photo Card (5 cols on lg, 5 cols on md) */}
          <Reveal variant="slide-left" className="md:col-span-5 flex flex-col items-center">
            <div className="relative group w-full max-w-sm">
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-cyan-500 via-purple-600 to-amber-500 opacity-30 group-hover:opacity-60 blur-xl transition-opacity duration-500" />

              <div className="relative rounded-2xl bg-navy-900 border border-slate-800 p-4 shadow-2xl overflow-hidden spring-card">
                {/* Figma Canvas Header */}
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800 text-xs text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                    <span className="ml-2 font-mono text-[11px] text-slate-500">profile_mirza.fig</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-purple-950/70 border border-purple-500/30 text-purple-300 font-mono text-[10px]">
                    100% Zoom
                  </span>
                </div>

                {/* Portrait Image with Shimmer (#2) */}
                <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden bg-navy-950 border border-slate-800/80 flex items-center justify-center">
                  <ShimmerImage
                    src="/mirza.jpg"
                    alt="Foto Muhammad Mirza Fatih, Mahasiswa Sistem Informasi UNESA & UI/UX Designer"
                    width={480}
                    height={600}
                    priority
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Status bar under photo */}
                <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs gap-2">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2 shrink-0">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <span className="text-emerald-400 font-medium text-[11px]">Siap Magang UI/UX</span>
                  </div>
                  <span className="text-slate-400 text-[11px] truncate">Sidoarjo / Surabaya</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Bio Paragraph & Education (7 cols) */}
          <Reveal variant="slide-right" delay={100} className="md:col-span-7 flex flex-col justify-center space-y-6">
            {/* Bio Paragraph */}
            <div className="p-5 sm:p-6 rounded-2xl bg-navy-900/60 border border-slate-800 backdrop-blur-sm relative spring-card">
              <div className="absolute top-4 right-4 text-slate-700 font-mono text-xs hidden sm:block">
                #ringkasan
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                Muhammad Mirza Fatih
              </h3>
              <p className="text-slate-200 text-sm sm:text-base md:text-lg leading-relaxed font-normal">
                Mahasiswa Sistem Informasi Universitas Negeri Surabaya dan finalis International UI/UX Competition (Gayatama 5) yang mencari magang UI/UX Design. Berpengalaman merancang antarmuka web dan mobile multi-peran, alur pengguna, wireframe, dan prototipe interaktif di Figma, dengan latar belakang pendukung di implementasi front-end dan analitik pemasaran digital.
              </p>
            </div>

            {/* Education Card (No IPK) */}
            <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-navy-900/90 to-navy-850/80 border border-slate-800/90 hover:border-cyan-500/30 spring-card">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-cyan-950/70 border border-cyan-500/30 text-cyan-400 shrink-0">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                      Pendidikan
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-white">
                    Universitas Negeri Surabaya (UNESA)
                  </h4>
                  <p className="text-cyan-400 font-medium text-sm mb-3">
                    Sarjana (S1) Sistem Informasi
                  </p>
                  <div className="flex flex-wrap gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-950/40 text-amber-300 border border-amber-500/30">
                      <Award className="w-3.5 h-3.5 shrink-0" />
                      <span>Finalis International UI/UX Competition (Gayatama 5) · Oktober 2026</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Keahlian (Skills Section with Staggered Reveal) */}
        <div>
          <Reveal variant="fade-up">
            <div className="text-center mb-8">
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Keahlian &amp; Perangkat
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm mt-1">
                Kompetensi desain UI/UX sebagai inti, dilengkapi kemampuan pengembangan dibantu Antigravity.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Skill 1: Desain & Riset UI/UX */}
            <Reveal variant="fade-up" delay={0} className="h-full">
              <div className="h-full p-6 rounded-2xl bg-navy-900/70 border border-slate-800 hover:border-cyan-500/40 hover:shadow-cyan-glow/20 group flex flex-col justify-between spring-card">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-cyan-950/80 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-5 group-hover:scale-105 transition-transform">
                    <FigmaIcon className="w-6 h-6" />
                  </div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h4 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                      Desain &amp; Riset UI/UX
                    </h4>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shrink-0">
                      Utama
                    </span>
                  </div>
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-4">
                    Merancang struktur antarmuka web dan mobile multi-peran dari riset pengguna, penyusunan alur, hingga sistem komponen.
                  </p>
                  <ul className="space-y-2 text-xs text-slate-300">
                    {designSkills.map((skill) => (
                      <li key={skill} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            {/* Skill 2: Tools Desain & Analitik */}
            <Reveal variant="fade-up" delay={110} className="h-full">
              <div className="h-full p-6 rounded-2xl bg-navy-900/70 border border-slate-800 hover:border-purple-500/40 hover:shadow-purple-glow/20 group flex flex-col justify-between spring-card">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-purple-950/80 border border-purple-500/30 flex items-center justify-center text-purple-400 mb-5 group-hover:scale-105 transition-transform">
                    <Wrench className="w-6 h-6" />
                  </div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h4 className="text-lg font-bold text-white group-hover:text-purple-300 transition-colors">
                      Tools Desain &amp; Uji
                    </h4>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-purple-500/10 text-purple-400 border border-purple-500/20 shrink-0">
                      Perangkat
                    </span>
                  </div>
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-4">
                    Perangkat lunak desain antarmuka, pemetaan alur, aset visual, serta evaluasi perilaku pengguna lewat rekaman sesi &amp; heatmap.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {designTools.map((tool) => (
                      <span
                        key={tool}
                        className="px-3 py-1.5 rounded-lg bg-navy-950 border border-slate-800 text-slate-200 text-xs font-medium"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="pt-3 border-t border-slate-800 text-xs text-slate-400">
                  Pendukung: Strategi Konten (PAS/AIDA) &amp; Analitik Media Sosial
                </div>
              </div>
            </Reveal>

            {/* Skill 3: Pengembangan (Dibantu Antigravity) */}
            <Reveal variant="fade-up" delay={220} className="h-full">
              <div className="h-full p-6 rounded-2xl bg-navy-900/70 border border-slate-800 hover:border-amber-500/40 group flex flex-col justify-between spring-card">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-amber-950/80 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-5 group-hover:scale-105 transition-transform">
                    <Code2 className="w-6 h-6" />
                  </div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h4 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                      Pengembangan
                    </h4>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 shrink-0">
                      Antigravity
                    </span>
                  </div>
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-4">
                    Memahami implementasi teknis antarmuka dan alur sistem untuk memudahkan kolaborasi serta serah terima desain ke developer.
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {devSkills.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-navy-950 border border-slate-800 text-slate-300 font-mono text-[11px]"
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
