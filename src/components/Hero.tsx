"use client";

import React from "react";
import {
  ArrowRight,
  Download,
  Mail,
  Sparkles,
  ChevronDown,
  GraduationCap
} from "lucide-react";
import { LinkedInIcon, GitHubIcon, InstagramIcon, WhatsAppIcon, FigmaIcon } from "@/components/Icons";
import { Reveal } from "@/components/MotionPrimitives";

interface HeroProps {
  onOpenCvModal: () => void;
}

export default function Hero({ onOpenCvModal }: HeroProps) {
  const emailAddress = "fatihmirza50@gmail.com";

  const handleScrollToProjects = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById("proyek");
    if (el) {
      const navHeight = 72;
      window.scrollTo({
        top: el.offsetTop - navHeight,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="beranda"
      className="relative min-h-[100dvh] pt-20 sm:pt-32 pb-10 sm:pb-16 flex items-center justify-center overflow-hidden"
    >
      {/* Figma-style decorative background canvas grid & spotlights */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] sm:w-[700px] lg:w-[850px] h-[300px] sm:h-[450px] bg-gradient-radial from-cyan-500/15 via-purple-600/10 to-transparent blur-3xl opacity-80" />
        <div className="absolute top-10 right-5 sm:right-20 w-56 sm:w-72 h-56 sm:h-72 bg-purple-600/10 blur-[100px] rounded-full" />
        <div className="absolute bottom-20 left-5 sm:left-20 w-64 sm:w-80 h-64 sm:h-80 bg-cyan-600/10 blur-[100px] rounded-full" />

        <div
          className="absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage: `radial-gradient(circle, #38BDF8 1px, transparent 1px)`,
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10 w-full">
        {/* Availability Badge */}
        <Reveal variant="scale-in" delay={0}>
          <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-[11px] sm:text-xs font-semibold tracking-wide mb-4 sm:mb-6 shadow-sm hover:border-emerald-400/50 transition-colors">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>Terbuka untuk Magang UI/UX Design</span>
          </div>
        </Reveal>

        {/* Sapaan Utama */}
        <Reveal variant="fade-up" delay={70}>
          <h1 className="text-[2.2rem] leading-[1.12] sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight mb-3 sm:mb-4">
            Halo, saya{" "}
            <span className="relative inline-block">
              <span className="text-white">Muhammad</span>
              <span className="text-cyan-400">.</span>
              <span className="hidden sm:inline-block absolute -top-1 -right-3 w-2 h-2 border border-cyan-400 bg-navy-950" />
              <span className="hidden sm:inline-block absolute -bottom-1 -left-3 w-2 h-2 border border-cyan-400 bg-navy-950" />
            </span>
          </h1>
        </Reveal>

        {/* Headline Utama */}
        <Reveal variant="fade-up" delay={140}>
          <div className="flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-2.5 gap-y-1 text-[14px] sm:text-xl md:text-2xl font-bold tracking-tight mb-4 sm:mb-6">
            <span className="w-full sm:w-auto text-slate-200">Mahasiswa Sistem Informasi</span>
            <span className="hidden sm:inline text-slate-500 font-light" aria-hidden="true">|</span>
            <span className="bg-gradient-to-r from-cyan-400 via-cyan-300 to-cyan-500 bg-clip-text text-transparent">
              UI/UX Designer
            </span>
            <span className="text-slate-500 font-light" aria-hidden="true">|</span>
            <span className="bg-gradient-to-r from-purple-400 via-purple-300 to-amber-300 bg-clip-text text-transparent">
              Finalis Gayatama 5
            </span>
          </div>
        </Reveal>

        {/* Kalimat Nilai */}
        <Reveal variant="fade-up" delay={210}>
          <p className="max-w-[36ch] sm:max-w-2xl mx-auto text-[13px] sm:text-lg md:text-xl text-slate-300 font-normal leading-relaxed mb-6 sm:mb-8 px-1">
            Berpengalaman merancang <span className="text-white font-semibold">antarmuka web dan mobile multi-peran</span>, alur pengguna, wireframe, dan prototipe interaktif di <span className="text-cyan-300 font-semibold">Figma</span>, dengan dukungan implementasi front-end dan analitik pemasaran digital.
          </p>
        </Reveal>

        {/* Recruiter Quick Info Pills */}
        <Reveal variant="fade-up" delay={260}>
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-3 text-[11px] sm:text-sm text-slate-300 mb-7 sm:mb-9">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg bg-navy-900/80 border border-slate-800 text-slate-300">
              <GraduationCap className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span>S1 Sistem Informasi UNESA</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg bg-navy-900/80 border border-slate-800 text-slate-300">
              <Sparkles className="w-3.5 h-3.5 text-purple-400 shrink-0" />
              <span>Finalis Gayatama 5 (Okt 2026)</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg bg-navy-900/80 border border-slate-800 text-slate-300">
              <FigmaIcon className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Figma &amp; Prototyping</span>
            </div>
          </div>
        </Reveal>

        {/* Dua Tombol CTA Utama dengan Button Squeeze (#1) */}
        <Reveal variant="fade-up" delay={320}>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 sm:gap-4 mb-8 sm:mb-11 w-full max-w-[330px] sm:max-w-none mx-auto">
            <a
              href="#proyek"
              onClick={handleScrollToProjects}
              className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl font-bold text-sm text-navy-950 bg-gradient-to-r from-cyan-400 to-cyan-500 hover:from-cyan-300 hover:to-cyan-400 shadow-cyan-glow hover:shadow-cyan-400/60 cursor-pointer group btn-squeeze min-h-[44px]"
            >
              <span>Lihat Proyek</span>
              <ArrowRight className="w-4 h-4 text-navy-950 group-hover:translate-x-1 transition-transform" />
            </a>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onOpenCvModal}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl font-semibold text-sm text-slate-200 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 hover:border-cyan-500/40 group shadow-sm btn-squeeze min-h-[44px]"
                title="Buka Pratinjau CV"
              >
                <Download className="w-4 h-4 text-cyan-400 group-hover:translate-y-0.5 transition-transform" />
                <span>Unduh CV</span>
              </button>
              <a
                href="/CV_Muhammad_Mirza_Fatih.pdf"
                download="CV_Muhammad_Mirza_Fatih.pdf"
                className="px-3.5 py-3 sm:p-3.5 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-slate-300 hover:text-cyan-400 transition-colors btn-squeeze min-h-[44px] flex items-center justify-center"
                title="Unduh langsung PDF"
                aria-label="Unduh langsung berkas PDF CV Muhammad Mirza Fatih"
              >
                <span className="text-xs font-mono font-bold">.PDF</span>
              </a>
            </div>
          </div>
        </Reveal>

        {/* Ikon Tautan Sosial */}
        <Reveal variant="fade-up" delay={380}>
          <div className="flex flex-col items-center gap-3">
            <span className="text-xs text-slate-500 uppercase tracking-widest font-semibold">
              Terhubung Langsung
            </span>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href="https://www.linkedin.com/in/muhammadmirzafatih/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-slate-900/90 hover:bg-cyan-950/60 border border-slate-800 hover:border-cyan-500/40 text-slate-400 hover:text-cyan-400 group btn-squeeze min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="Profil LinkedIn Muhammad Mirza Fatih"
                title="LinkedIn: Muhammad Mirza Fatih"
              >
                <LinkedInIcon className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>

              <a
                href="https://github.com/MuhammadMirzaFatih"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white group btn-squeeze min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="Profil GitHub Muhammad Mirza Fatih"
                title="GitHub: MuhammadMirzaFatih"
              >
                <GitHubIcon className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>

              <a
                href="https://www.instagram.com/madshahab_"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-slate-900/90 hover:bg-purple-950/60 border border-slate-800 hover:border-purple-500/40 text-slate-400 hover:text-purple-400 group btn-squeeze min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="Profil Instagram Muhammad Mirza Fatih"
                title="Instagram: @madshahab_"
              >
                <InstagramIcon className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>

              <a
                href="https://wa.me/6282332451097"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-slate-900/90 hover:bg-emerald-950/60 border border-slate-800 hover:border-emerald-500/40 text-slate-400 hover:text-emerald-400 group btn-squeeze min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="WhatsApp Muhammad Mirza Fatih"
                title="WhatsApp: 0823-3245-1097"
              >
                <WhatsAppIcon className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>

              <a
                href={`mailto:${emailAddress}?subject=Peluang%20Magang%20UI/UX%20Design%20-%20Muhammad%20Mirza%20Fatih`}
                className="p-3 rounded-xl bg-slate-900/90 hover:bg-cyan-950/60 border border-slate-800 hover:border-cyan-500/40 text-slate-400 hover:text-cyan-400 group btn-squeeze min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label={`Kirim email ke ${emailAddress}`}
                title={`Email: ${emailAddress}`}
              >
                <Mail className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>
        </Reveal>

        {/* Gentle scroll indicator */}
        <div className="mt-12 hidden sm:flex flex-col items-center justify-center animate-bounce opacity-50">
          <a
            href="#tentang"
            onClick={(e) => {
              e.preventDefault();
              const el = document.getElementById("tentang");
              if (el) window.scrollTo({ top: el.offsetTop - 72, behavior: "smooth" });
            }}
            className="text-slate-500 hover:text-cyan-400 transition-colors p-2"
            aria-label="Gulir ke bagian Tentang"
          >
            <ChevronDown className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
