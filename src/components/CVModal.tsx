"use client";

import React, { useEffect } from "react";
import {
  X,
  Download,
  FileText,
  Mail,
  MapPin,
  GraduationCap,
  Briefcase,
  Layers,
  Award,
  Sparkles,
  Phone,
  Globe
} from "lucide-react";
import { LinkedInIcon } from "@/components/Icons";
import { experiencesData, certificationsData } from "@/data/experience";
import { projectsData } from "@/data/projects";

interface CVModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CVModal({ isOpen, onClose }: CVModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-navy-950/85 backdrop-blur-md overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[92vh] flex flex-col rounded-2xl bg-navy-900 border border-slate-700 shadow-2xl overflow-hidden my-auto animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-navy-950/90 border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-cyan-400" />
            <h2 id="cv-modal-title" className="text-sm font-bold text-white">
              Curriculum Vitae — Muhammad Mirza Fatih
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="/CV_Muhammad_Mirza_Fatih.pdf"
              download="CV_Muhammad_Mirza_Fatih.pdf"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-navy-950 bg-cyan-400 hover:bg-cyan-300 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Unduh PDF</span>
            </a>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors"
              aria-label="Tutup jendela CV"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable CV Document View */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-6 text-slate-300 text-xs sm:text-sm">
          {/* Header of Resume */}
          <div className="border-b border-slate-800 pb-6 text-center sm:text-left">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white mb-1">
              Muhammad Mirza Fatih
            </h1>
            <p className="text-cyan-400 font-semibold text-sm sm:text-base mb-3">
              Mahasiswa Sistem Informasi | UI/UX Designer | Finalis Gayatama 5
            </p>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-2 text-xs text-slate-400">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-500" /> Sidoarjo, Jawa Timur, Indonesia
              </span>
              <a
                href="mailto:fatihmirza50@gmail.com"
                className="flex items-center gap-1 hover:text-cyan-400 transition-colors underline decoration-slate-600 underline-offset-2"
              >
                <Mail className="w-3.5 h-3.5 text-slate-500" /> fatihmirza50@gmail.com
              </a>
              <a
                href="https://wa.me/6282332451097"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-emerald-400 transition-colors underline decoration-slate-600 underline-offset-2"
              >
                <Phone className="w-3.5 h-3.5 text-slate-500" /> 0823-3245-1097 (WhatsApp)
              </a>
              <a
                href="https://www.linkedin.com/in/muhammadmirzafatih/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-cyan-400 transition-colors underline decoration-slate-600 underline-offset-2"
              >
                <LinkedInIcon className="w-3.5 h-3.5 text-slate-500" /> linkedin.com/in/muhammadmirzafatih
              </a>
              <a
                href="https://portofolio-muhammad.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-cyan-400 transition-colors underline decoration-slate-600 underline-offset-2"
              >
                <Globe className="w-3.5 h-3.5 text-slate-500" /> portofolio-muhammad.vercel.app
              </a>
            </div>
          </div>

          {/* Ringkasan */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold mb-2 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ringkasan</span>
            </h3>
            <p className="text-slate-300 leading-relaxed text-xs sm:text-sm">
              Mahasiswa Sistem Informasi Universitas Negeri Surabaya dan finalis International UI/UX Competition (Gayatama 5) yang mencari magang UI/UX Design. Berpengalaman merancang antarmuka web dan mobile multi-peran, alur pengguna, wireframe, dan prototipe interaktif di Figma, dengan latar belakang pendukung di implementasi front-end dan analitik pemasaran digital.
            </p>
          </div>

          {/* Pendidikan */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold mb-3 flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Pendidikan</span>
            </h3>
            <div className="p-3.5 rounded-xl bg-navy-950 border border-slate-800">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                <h4 className="font-bold text-white text-sm">Universitas Negeri Surabaya (UNESA)</h4>
                <span className="text-xs font-mono text-cyan-300">IPK 3,61 / 4,00</span>
              </div>
              <p className="text-cyan-400 text-xs font-semibold">
                Sarjana (S1) Sistem Informasi
              </p>
            </div>
          </div>

          {/* Pengalaman */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold mb-3 flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5" />
              <span>Pengalaman</span>
            </h3>
            <div className="space-y-3">
              {experiencesData.map((exp) => (
                <div key={exp.id} className="p-3.5 rounded-xl bg-navy-950 border border-slate-800">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                    <h4 className="font-bold text-white text-sm">
                      {exp.role} — {exp.company}
                    </h4>
                    <span className="text-xs font-mono text-slate-400">{exp.period}</span>
                  </div>
                  <ul className="list-disc list-inside space-y-1 text-xs text-slate-300 mt-2">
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
            <h3 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold mb-3 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" />
              <span>Proyek</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {projectsData.map((proj) => (
                <div key={proj.id} className="p-3 rounded-xl bg-navy-950 border border-slate-800">
                  <span className="font-bold text-white block">{proj.title}</span>
                  <span className="text-cyan-400 block text-[11px] mb-1">{proj.period}</span>
                  <span className="text-slate-400 block text-[11px]">{proj.role}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Keahlian & Sertifikasi */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold mb-2 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5" />
              <span>Keahlian &amp; Sertifikasi</span>
            </h3>
            <div className="flex flex-wrap gap-1.5 text-xs mb-4">
              {[
                "UI/UX Design",
                "Wireframing",
                "Prototyping",
                "User Flow",
                "Information Architecture",
                "Design System",
                "Figma",
                "FigJam",
                "Canva",
                "Affinity",
                "HTML & CSS",
                "React",
                "Tailwind CSS",
                "Next.js",
                "Express.js",
                "TypeScript",
                "Prisma",
                "MySQL",
                "Flutter",
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 rounded-md bg-slate-800/80 text-slate-300 border border-slate-700/60 font-mono text-[11px]"
                >
                  {skill}
                </span>
              ))}
            </div>

            <ul className="space-y-1.5 text-xs text-slate-300">
              {certificationsData.map((cert) => (
                <li key={cert.title}>
                  • <span className="text-white font-medium">{cert.title}</span> — {cert.issuer}
                  {cert.period ? ` (${cert.period})` : ""}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Modal Bottom Actions */}
        <div className="px-6 py-4 bg-navy-950 border-t border-slate-800 flex items-center justify-between shrink-0">
          <span className="text-xs text-slate-400">
            CV_Muhammad_Mirza_Fatih.pdf
          </span>
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-slate-800 transition-colors"
            >
              Tutup
            </button>
            <a
              href="/CV_Muhammad_Mirza_Fatih.pdf"
              download="CV_Muhammad_Mirza_Fatih.pdf"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-navy-950 bg-cyan-400 hover:bg-cyan-300 transition-colors shadow-cyan-glow"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Unduh Berkas (.PDF)</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
