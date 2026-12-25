"use client";

import React, { useEffect, useState } from "react";
import {
  X,
  Download,
  GraduationCap,
  Briefcase,
  Award,
  Mail,
  MapPin,
  Phone,
  Globe,
  Layers,
} from "lucide-react";
import { LinkedInIcon } from "@/components/Icons";
import { experiencesData, certificationsData } from "@/data/experience";
import { projectsData } from "@/data/projects";

interface CVModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CVModal({ isOpen, onClose }: CVModalProps) {
  const [closing, setClosing] = useState(false);

  const handleClose = () => {
    if (closing) return;
    setClosing(true);
    setTimeout(() => {
      setClosing(false);
      onClose();
    }, 160);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  });

  if (!isOpen) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-ink-950/60 backdrop-blur-sm transition-opacity duration-200 ${
        closing ? "opacity-0" : "opacity-100"
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={handleClose}
    >
      <div
        className={`relative w-full max-w-3xl max-h-[90dvh] flex flex-col rounded-2xl bg-white border border-rule-200 shadow-2xl overflow-hidden ${
          closing ? "modal-exit" : "modal-enter"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 sm:py-4 bg-paper-50 border-b border-rule-200 shrink-0 gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-2 h-2 rounded-full bg-studio-600 shrink-0" />
            <h2 id="cv-modal-title" className="text-sm font-bold text-ink-900 truncate">
              Curriculum Vitae — Muhammad Mirza Fatih
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="/CV_Muhammad_Mirza_Fatih.pdf"
              download="CV_Muhammad_Mirza_Fatih.pdf"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-white bg-ink-900 hover:bg-studio-700 transition-colors btn-squeeze min-h-[38px]"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Unduh PDF</span>
              <span className="sm:hidden">PDF</span>
            </a>

            <button
              type="button"
              onClick={handleClose}
              className="p-2 rounded-lg text-ink-700 hover:text-ink-900 bg-white border border-rule-200 transition-colors btn-squeeze min-h-[38px] min-w-[38px] flex items-center justify-center"
              aria-label="Tutup Pratinjau CV"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable CV Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-8 space-y-7 text-ink-700 text-sm">
          {/* Header Block */}
          <div className="border-b border-rule-200 pb-6">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-900 tracking-tight mb-1">
              Muhammad Mirza Fatih
            </h1>
            <p className="text-studio-600 font-semibold text-sm sm:text-base mb-4">
              Mahasiswa Sistem Informasi | UI/UX Designer | Finalis Gayatama 5
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-ink-500">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" /> Sidoarjo, Jawa Timur
              </span>
              <a
                href="mailto:fatihmirza50@gmail.com"
                className="flex items-center gap-1 hover:text-studio-600 transition-colors"
              >
                <Mail className="w-3.5 h-3.5" /> fatihmirza50@gmail.com
              </a>
              <a
                href="https://wa.me/6282332451097"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-studio-600 transition-colors"
              >
                <Phone className="w-3.5 h-3.5" /> 0823-3245-1097
              </a>
              <a
                href="https://www.linkedin.com/in/muhammadmirzafatih/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-studio-600 transition-colors underline decoration-rule-300 underline-offset-2"
              >
                <LinkedInIcon className="w-3.5 h-3.5" /> linkedin.com/in/muhammadmirzafatih
              </a>
              <a
                href="https://portofolio-muhammad.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-studio-600 transition-colors underline decoration-rule-300 underline-offset-2"
              >
                <Globe className="w-3.5 h-3.5" /> portofolio-muhammad.vercel.app
              </a>
            </div>
          </div>

          {/* Ringkasan */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-studio-600 font-bold mb-2">
              Ringkasan
            </h3>
            <p className="text-ink-700 leading-relaxed text-xs sm:text-sm">
              Mahasiswa Sistem Informasi Universitas Negeri Surabaya dan finalis International UI/UX Competition (Gayatama 5) yang mencari magang UI/UX Design. Berpengalaman merancang antarmuka web dan mobile multi-peran, alur pengguna, wireframe, dan prototipe interaktif di Figma, dengan latar belakang pendukung di implementasi front-end dan analitik pemasaran digital. Terbiasa bekerja dalam tim dan memiliki dasar analisis sistem yang kuat.
            </p>
          </div>

          {/* Pendidikan */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-studio-600 font-bold mb-3 flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Pendidikan</span>
            </h3>
            <div className="p-4 rounded-xl bg-paper-50 border border-rule-200">
              <h4 className="font-bold text-ink-900 text-sm mb-0.5">
                Universitas Negeri Surabaya (UNESA)
              </h4>
              <p className="text-studio-600 text-xs font-semibold">
                Sarjana (S1) Sistem Informasi
              </p>
            </div>
          </div>

          {/* Pengalaman */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-studio-600 font-bold mb-3 flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5" />
              <span>Pengalaman</span>
            </h3>
            <div className="space-y-3">
              {experiencesData.map((exp) => (
                <div key={exp.id} className="p-4 rounded-xl bg-paper-50 border border-rule-200">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                    <h4 className="font-bold text-ink-900 text-sm">
                      {exp.role} — {exp.company}
                    </h4>
                    <span className="text-xs font-mono text-ink-500">{exp.period}</span>
                  </div>
                  <ul className="list-disc list-inside space-y-1 text-xs text-ink-700 mt-2">
                    {exp.highlights.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Proyek */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-studio-600 font-bold mb-3 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" />
              <span>Proyek</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {projectsData.map((proj) => (
                <div key={proj.id} className="p-3.5 rounded-xl bg-paper-50 border border-rule-200">
                  <span className="font-bold text-ink-900 block">{proj.title}</span>
                  <span className="text-studio-600 block text-[11px] font-medium mb-1">
                    {proj.period}
                  </span>
                  <span className="text-ink-500 block text-[11px]">{proj.role}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Keahlian & Sertifikasi */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-studio-600 font-bold mb-2 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5" />
              <span>Keahlian &amp; Sertifikasi</span>
            </h3>
            <div className="flex flex-wrap gap-1.5 text-xs mb-4">
              {[
                "UI/UX Design",
                "UX Research",
                "Wireframing",
                "Prototyping",
                "User Flow",
                "Information Architecture",
                "Design System",
                "Design Thinking",
                "Figma",
                "FigJam",
                "Canva",
                "Affinity",
                "Microsoft Clarity",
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
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 rounded-md bg-paper-50 text-ink-700 border border-rule-200 font-mono text-[11px]"
                >
                  {skill}
                </span>
              ))}
            </div>

            <ul className="space-y-1.5 text-xs text-ink-700">
              {certificationsData.map((cert) => (
                <li key={cert.id}>
                  • <span className="text-ink-900 font-medium">{cert.title}</span> — {cert.issuer} (
                  {cert.period})
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Modal Bottom Actions */}
        <div className="px-4 sm:px-6 py-3.5 bg-paper-50 border-t border-rule-200 flex items-center justify-between gap-2 shrink-0">
          <span className="text-xs text-ink-500 truncate hidden sm:inline">
            CV_Muhammad_Mirza_Fatih.pdf
          </span>
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2 rounded-lg text-xs font-medium text-ink-700 hover:text-ink-900 bg-white border border-rule-200 btn-squeeze min-h-[38px]"
            >
              Tutup
            </button>
            <a
              href="/CV_Muhammad_Mirza_Fatih.pdf"
              download="CV_Muhammad_Mirza_Fatih.pdf"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-ink-900 hover:bg-studio-700 transition-colors btn-squeeze min-h-[38px]"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Unduh Versi PDF</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
