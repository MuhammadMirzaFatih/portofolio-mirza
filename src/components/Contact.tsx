"use client";

import React, { useState } from "react";
import {
  Mail,
  Copy,
  Check,
  ArrowUpRight,
  Download,
  MapPin,
  FileText,
} from "lucide-react";
import { LinkedInIcon, WhatsAppIcon } from "@/components/Icons";
import { Reveal } from "@/components/MotionPrimitives";

interface ContactProps {
  onOpenCvModal: () => void;
}

export default function Contact({ onOpenCvModal }: ContactProps) {
  const [copied, setCopied] = useState(false);
  const email = "fatihmirza50@gmail.com";

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="kontak" className="py-16 sm:py-24 overflow-x-clip">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <Reveal variant="fade-up">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-10 sm:mb-12 border-b border-rule-200">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-studio-600 font-semibold block mb-2">
                04 / Kontak
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink-900 tracking-tight">
                Mari Terhubung &amp; Berkolaborasi
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold self-start sm:self-auto shrink-0">
              <span className="w-2 h-2 rounded-full bg-emerald-600" />
              <span>Terbuka untuk Magang UI/UX Design</span>
            </div>
          </div>
        </Reveal>

        {/* Contact Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
          {/* Card 1: Email */}
          <Reveal variant="fade-up" delay={0} className="h-full">
            <div className="h-full p-6 rounded-2xl bg-white border border-rule-200 hover:border-rule-300 shadow-editorial flex flex-col justify-between spring-card">
              <div>
                <div className="w-11 h-11 rounded-xl bg-paper-100 border border-rule-200 flex items-center justify-center text-ink-900 mb-4">
                  <Mail className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-ink-500 block mb-1">
                  Surel
                </span>
                <h3 className="text-base sm:text-lg font-bold text-ink-900 mb-2 break-all">
                  {email}
                </h3>
                <p className="text-xs text-ink-700 leading-relaxed mb-5">
                  Untuk undangan wawancara magang, tinjauan portofolio, atau diskusi peluang kerja sama.
                </p>
              </div>

              <div className="flex items-center gap-2 pt-3 border-t border-rule-200">
                <a
                  href={`mailto:${email}?subject=Peluang%20Magang%20UI/UX%20Design%20-%20Muhammad%20Mirza%20Fatih`}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg text-xs font-semibold text-white bg-ink-900 hover:bg-studio-700 transition-colors btn-squeeze min-h-[40px]"
                >
                  <span>Kirim Surel</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 py-2.5 px-3 rounded-lg text-xs font-medium text-ink-700 bg-paper-50 hover:bg-paper-100 border border-rule-200 transition-colors btn-squeeze min-h-[40px]"
                  title="Salin alamat surel"
                  aria-label="Salin alamat surel ke papan klip"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700 font-semibold">Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Salin</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </Reveal>

          {/* Card 2: WhatsApp */}
          <Reveal variant="fade-up" delay={70} className="h-full">
            <div className="h-full p-6 rounded-2xl bg-white border border-rule-200 hover:border-rule-300 shadow-editorial flex flex-col justify-between spring-card">
              <div>
                <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 mb-4">
                  <WhatsAppIcon className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-ink-500 block mb-1">
                  WhatsApp
                </span>
                <h3 className="text-base sm:text-lg font-bold text-ink-900 mb-2">
                  0823-3245-1097
                </h3>
                <p className="text-xs text-ink-700 leading-relaxed mb-5">
                  Komunikasi langsung dan cepat untuk penjadwalan wawancara maupun pertanyaan lanjutan.
                </p>
              </div>

              <div className="pt-3 border-t border-rule-200">
                <a
                  href="https://wa.me/6282332451097"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 transition-colors btn-squeeze min-h-[40px]"
                >
                  <span>Hubungi via WhatsApp</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Card 3: LinkedIn */}
          <Reveal variant="fade-up" delay={140} className="h-full md:col-span-2 lg:col-span-1">
            <div className="h-full p-6 rounded-2xl bg-white border border-rule-200 hover:border-rule-300 shadow-editorial flex flex-col justify-between spring-card">
              <div>
                <div className="w-11 h-11 rounded-xl bg-studio-50 border border-studio-200 flex items-center justify-center text-studio-700 mb-4">
                  <LinkedInIcon className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-ink-500 block mb-1">
                  LinkedIn
                </span>
                <h3 className="text-base sm:text-lg font-bold text-ink-900 mb-2 break-all sm:break-normal">
                  linkedin.com/in/muhammadmirzafatih
                </h3>
                <p className="text-xs text-ink-700 leading-relaxed mb-5">
                  Profil profesional, riwayat pendidikan, sertifikasi, dan aktivitas proyek desain.
                </p>
              </div>

              <div className="pt-3 border-t border-rule-200">
                <a
                  href="https://www.linkedin.com/in/muhammadmirzafatih/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-xs font-semibold text-white bg-studio-600 hover:bg-studio-700 transition-colors btn-squeeze min-h-[40px]"
                >
                  <span>Kunjungi LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Location & CV Download Bar */}
        <Reveal variant="fade-up" delay={160}>
          <div className="p-5 rounded-2xl bg-white border border-rule-200 shadow-editorial flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-700">
            <div className="flex items-center gap-2 text-center sm:text-left">
              <MapPin className="w-4 h-4 text-studio-600 shrink-0" />
              <span>Sidoarjo, Jawa Timur, Indonesia (Siap On-site / Remote)</span>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={onOpenCvModal}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-semibold text-ink-900 bg-paper-50 hover:bg-paper-100 border border-rule-200 transition-colors btn-squeeze min-h-[40px]"
              >
                <FileText className="w-3.5 h-3.5 text-ink-500" />
                <span>Pratinjau CV</span>
              </button>
              <a
                href="/CV_Muhammad_Mirza_Fatih.pdf"
                download="CV_Muhammad_Mirza_Fatih.pdf"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-semibold text-white bg-ink-900 hover:bg-studio-700 transition-colors btn-squeeze min-h-[40px]"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Unduh PDF</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
