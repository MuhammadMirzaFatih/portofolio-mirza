"use client";

import React from "react";
import { ArrowRight, ArrowDown, Download, Mail } from "lucide-react";
import { LinkedInIcon, GitHubIcon, InstagramIcon, WhatsAppIcon } from "@/components/Icons";

interface HeroProps {
  onOpenCvModal: () => void;
}

export default function Hero({ onOpenCvModal }: HeroProps) {
  const emailAddress = "fatihmirza50@gmail.com";

  const handleScrollToProjects = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById("proyek");
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 72,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="beranda"
      className="relative pt-24 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 border-b border-rule-200 overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Availability Line (#8 Load-in Sequence Step 1) */}
        <div
          className="load-seq flex flex-wrap items-center justify-between gap-3 pb-6 sm:pb-8 mb-8 sm:mb-12 border-b border-rule-200"
          style={{ animationDelay: "0ms" }}
        >
          <div className="inline-flex items-center gap-2.5 text-xs font-medium text-ink-700">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
            </span>
            <span>Terbuka untuk Magang UI/UX Design</span>
          </div>
          <span className="text-xs font-mono text-ink-500 hidden sm:inline">
            Sidoarjo / Surabaya, Indonesia
          </span>
        </div>

        {/* Main Editorial Headline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-8">
            <div className="load-seq" style={{ animationDelay: "70ms" }}>
              <p className="text-xs sm:text-sm font-mono uppercase tracking-widest text-studio-600 font-semibold mb-3 sm:mb-4">
                Portofolio UI/UX Design
              </p>
              <h1 className="text-[2.45rem] leading-[1.08] sm:text-6xl lg:text-[4.25rem] font-extrabold text-ink-900 tracking-[-0.03em] mb-5">
                Halo, saya Muhammad<span className="text-studio-600">.</span>
              </h1>
            </div>

            <div className="load-seq" style={{ animationDelay: "140ms" }}>
              <p className="text-base sm:text-xl font-semibold text-ink-900 mb-4 leading-snug">
                Mahasiswa Sistem Informasi{" "}
                <span className="text-ink-400 font-normal mx-1">·</span>{" "}
                <span className="text-studio-600">UI/UX Designer</span>{" "}
                <span className="text-ink-400 font-normal mx-1">·</span>{" "}
                <span>Finalis Gayatama 5</span>
              </p>

              <p className="max-w-2xl text-sm sm:text-lg text-ink-700 leading-relaxed mb-7 sm:mb-8">
                Berpengalaman merancang{" "}
                <span className="text-ink-900 font-semibold">
                  antarmuka web dan mobile multi-peran
                </span>
                , alur pengguna, wireframe, dan prototipe interaktif di Figma, dengan
                dukungan implementasi front-end serta analitik pemasaran digital.
              </p>
            </div>

            {/* Primary Actions */}
            <div className="load-seq" style={{ animationDelay: "210ms" }}>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <a
                  href="#proyek"
                  onClick={handleScrollToProjects}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-white bg-ink-900 hover:bg-studio-700 cursor-pointer group btn-squeeze min-h-[46px]"
                >
                  <span>Lihat Studi Kasus</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </a>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onOpenCvModal}
                    className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm text-ink-900 bg-white hover:bg-paper-100 border border-rule-200 hover:border-rule-300 btn-squeeze min-h-[46px]"
                    title="Buka Pratinjau CV"
                  >
                    <Download className="w-4 h-4 text-ink-500" />
                    <span>Unduh CV</span>
                  </button>
                  <a
                    href="/CV_Muhammad_Mirza_Fatih.pdf"
                    download="CV_Muhammad_Mirza_Fatih.pdf"
                    className="px-3.5 py-3.5 rounded-xl bg-white hover:bg-paper-100 border border-rule-200 hover:border-rule-300 text-ink-700 hover:text-ink-900 transition-colors btn-squeeze min-h-[46px] flex items-center justify-center"
                    title="Unduh langsung file PDF"
                    aria-label="Unduh langsung berkas PDF CV Muhammad Mirza Fatih"
                  >
                    <span className="text-xs font-mono font-semibold">.PDF</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Fact Sheet + Social Row (#8 Sequence + #5 Dashboard Rise) */}
          <div className="lg:col-span-4">
            <div className="dashboard-rise" style={{ animationDelay: "260ms" }}>
              <div className="rounded-2xl bg-white border border-rule-200 p-5 sm:p-6 shadow-editorial">
                <div className="text-[11px] font-mono uppercase tracking-wider text-ink-500 pb-3 mb-4 border-b border-rule-200 flex items-center justify-between">
                  <span>Ringkasan Profil</span>
                  <span>2026</span>
                </div>

                <dl className="space-y-3.5 text-xs sm:text-sm mb-6">
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-ink-500 shrink-0">Pendidikan</dt>
                    <dd className="text-right font-semibold text-ink-900">
                      S1 Sistem Informasi UNESA
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4 pt-3 border-t border-rule-200/70">
                    <dt className="text-ink-500 shrink-0">Prestasi</dt>
                    <dd className="text-right font-semibold text-ink-900">
                      Finalis Gayatama 5 (2026)
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4 pt-3 border-t border-rule-200/70">
                    <dt className="text-ink-500 shrink-0">Perangkat Inti</dt>
                    <dd className="text-right font-semibold text-ink-900">
                      Figma, FigJam, Clarity
                    </dd>
                  </div>
                </dl>

                <div className="pt-4 border-t border-rule-200">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-ink-500 block mb-3">
                    Terhubung Langsung
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href="https://www.linkedin.com/in/muhammadmirzafatih/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-lg bg-paper-50 hover:bg-studio-50 border border-rule-200 hover:border-studio-200 text-ink-700 hover:text-studio-600 transition-colors btn-squeeze min-h-[42px] min-w-[42px] flex items-center justify-center"
                      aria-label="Profil LinkedIn Muhammad Mirza Fatih"
                      title="LinkedIn"
                    >
                      <LinkedInIcon className="w-4 h-4" />
                    </a>
                    <a
                      href="https://github.com/MuhammadMirzaFatih"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-lg bg-paper-50 hover:bg-studio-50 border border-rule-200 hover:border-studio-200 text-ink-700 hover:text-studio-600 transition-colors btn-squeeze min-h-[42px] min-w-[42px] flex items-center justify-center"
                      aria-label="Profil GitHub Muhammad Mirza Fatih"
                      title="GitHub"
                    >
                      <GitHubIcon className="w-4 h-4" />
                    </a>
                    <a
                      href="https://www.instagram.com/madshahab_"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-lg bg-paper-50 hover:bg-studio-50 border border-rule-200 hover:border-studio-200 text-ink-700 hover:text-studio-600 transition-colors btn-squeeze min-h-[42px] min-w-[42px] flex items-center justify-center"
                      aria-label="Profil Instagram Muhammad Mirza Fatih"
                      title="Instagram"
                    >
                      <InstagramIcon className="w-4 h-4" />
                    </a>
                    <a
                      href="https://wa.me/6282332451097"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-lg bg-paper-50 hover:bg-studio-50 border border-rule-200 hover:border-studio-200 text-ink-700 hover:text-studio-600 transition-colors btn-squeeze min-h-[42px] min-w-[42px] flex items-center justify-center"
                      aria-label="WhatsApp Muhammad Mirza Fatih"
                      title="WhatsApp: 0823-3245-1097"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                    </a>
                    <a
                      href={`mailto:${emailAddress}?subject=Peluang%20Magang%20UI/UX%20Design%20-%20Muhammad%20Mirza%20Fatih`}
                      className="p-2.5 rounded-lg bg-paper-50 hover:bg-studio-50 border border-rule-200 hover:border-studio-200 text-ink-700 hover:text-studio-600 transition-colors btn-squeeze min-h-[42px] min-w-[42px] flex items-center justify-center"
                      aria-label={`Kirim email ke ${emailAddress}`}
                      title={`Email: ${emailAddress}`}
                    >
                      <Mail className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Subtle Editorial Scroll Prompt */}
        <div className="mt-12 hidden sm:flex items-center justify-between pt-6 border-t border-rule-200/60 text-xs text-ink-500">
          <span>Scroll untuk melihat ringkasan &amp; studi kasus UI/UX</span>
          <a
            href="#tentang"
            onClick={(e) => {
              e.preventDefault();
              const el = document.getElementById("tentang");
              if (el) window.scrollTo({ top: el.offsetTop - 72, behavior: "smooth" });
            }}
            className="inline-flex items-center gap-1.5 font-medium text-ink-700 hover:text-studio-600 transition-colors"
            aria-label="Gulir ke bagian Tentang"
          >
            <span>Tentang Saya</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
