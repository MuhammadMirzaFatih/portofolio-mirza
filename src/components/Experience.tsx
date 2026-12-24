"use client";

import React, { useState } from "react";
import {
  Calendar,
  MapPin,
  Sparkles,
  CheckCircle2,
  Award,
  FileText,
  ExternalLink,
  ShieldCheck
} from "lucide-react";
import { experiencesData, certificationsData } from "@/data/experience";
import {
  CountUpNumber,
  Reveal,
  SlidingTabOption,
  SlidingTabs,
  useFlipGrid
} from "@/components/MotionPrimitives";

type CertFilter = "all" | "uiux" | "vinix7" | "dicoding";

export default function Experience() {
  const [certFilter, setCertFilter] = useState<CertFilter>("all");
  const { registerItem, capturePositions } = useFlipGrid(certFilter);

  const certTabs: SlidingTabOption<CertFilter>[] = [
    { id: "all", label: "Semua", count: certificationsData.length },
    {
      id: "uiux",
      label: "UI/UX & Lomba",
      count: certificationsData.filter((c) => c.category === "uiux").length,
    },
    {
      id: "vinix7",
      label: "VINIX7",
      count: certificationsData.filter((c) => c.category === "vinix7").length,
    },
    {
      id: "dicoding",
      label: "Dicoding",
      count: certificationsData.filter((c) => c.category === "dicoding").length,
    },
  ];

  const visibleCerts =
    certFilter === "all"
      ? certificationsData
      : certificationsData.filter((c) => c.category === certFilter);

  const handleCertFilterChange = (next: CertFilter) => {
    if (next === certFilter) return;
    capturePositions();
    setCertFilter(next);
  };

  return (
    <section id="pengalaman" className="py-16 sm:py-24 lg:py-28 relative overflow-x-clip">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-purple-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal variant="fade-up">
          <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Jejak Pengalaman</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
              Pengalaman &amp; Sertifikasi
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Rekam jejak magang, studi independen, asistensi pengajaran, dan sertifikasi terverifikasi yang mendukung kesiapan kerja di bidang UI/UX Design.
            </p>
          </div>
        </Reveal>

        {/* Timeline Container */}
        <div className="relative border-l-2 border-slate-800 ml-3 sm:ml-6 pl-6 sm:pl-10 space-y-8 sm:space-y-10 mb-20">
          {experiencesData.map((exp, idx) => {
            const isCyan = exp.accentColor === "cyan";

            return (
              <Reveal key={exp.id} variant="fade-up" delay={Math.min(idx * 80, 320)}>
                <div className="relative group">
                  {/* Timeline Dot Marker */}
                  <div
                    className={`absolute -left-[37px] sm:-left-[53px] top-1.5 w-6 h-6 rounded-full bg-navy-950 border-2 flex items-center justify-center transition-transform group-hover:scale-125 duration-300 ${
                      isCyan
                        ? "border-cyan-400 text-cyan-400 shadow-cyan-glow/50"
                        : "border-purple-400 text-purple-400 shadow-purple-glow/50"
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isCyan ? "bg-cyan-400" : "bg-purple-400"
                      }`}
                    />
                  </div>

                  {/* Experience Card */}
                  <div className="rounded-2xl bg-navy-900/80 border border-slate-800 hover:border-slate-700 p-5 sm:p-8 hover:shadow-xl spring-card">
                    {/* Header: Role, Company, Period */}
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <span
                            className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                              isCyan
                                ? "bg-cyan-500/10 text-cyan-300 border border-cyan-500/20"
                                : "bg-purple-500/10 text-purple-300 border border-purple-500/20"
                            }`}
                          >
                            {exp.type}
                          </span>
                          <span className="text-xs text-slate-400 flex items-center gap-1 font-mono">
                            <MapPin className="w-3 h-3 text-slate-500" />
                            {exp.location}
                          </span>
                        </div>
                        <h3 className="text-lg sm:text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                          {exp.role}
                        </h3>
                        <p className="text-sm sm:text-base font-semibold text-cyan-400">
                          {exp.company}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 text-xs font-mono text-slate-300 bg-navy-950 px-3 py-1.5 rounded-lg border border-slate-800 self-start shrink-0">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        <span>{exp.period}</span>
                      </div>
                    </div>

                    {/* Role Overview */}
                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-5 font-normal">
                      {exp.description}
                    </p>

                    {/* Verified Numeric Metrics with Count-Up (#7) */}
                    {exp.metrics && exp.metrics.length > 0 && (
                      <div
                        className={`grid grid-cols-1 ${
                          exp.metrics.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"
                        } gap-2.5 mb-5`}
                      >
                        {exp.metrics.map((m) => (
                          <div
                            key={m.label}
                            className="px-3.5 py-2.5 rounded-xl bg-navy-950/90 border border-slate-800 flex sm:flex-col items-center sm:items-start justify-between gap-2"
                          >
                            <span
                              className={`text-base sm:text-xl font-extrabold ${
                                isCyan ? "text-cyan-400" : "text-purple-400"
                              }`}
                            >
                              <CountUpNumber
                                end={m.value}
                                decimals={m.decimals ?? 0}
                                prefix={m.prefix}
                                suffix={m.suffix}
                              />
                            </span>
                            <span className="text-[11px] text-slate-400">{m.label}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Highlights */}
                    <ul className="space-y-2.5 mb-5">
                      {exp.highlights.map((item, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isCyan ? "text-cyan-400" : "text-purple-400"
                            }`}
                          />
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Skills Tags */}
                    <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center gap-1.5">
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 rounded-md bg-slate-800/90 text-slate-300 font-mono text-[11px] border border-slate-700/60"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Sertifikasi Terverifikasi with Sliding Tabs (#6) & FLIP Layout Animation (#15) */}
        <div id="sertifikasi">
          <Reveal variant="fade-up">
            <div className="text-center mb-8">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-2">
                Sertifikasi &amp; Pencapaian
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm">
                Klik tombol PDF atau tautan verifikasi untuk meninjau sertifikat asli secara langsung.
              </p>
            </div>
          </Reveal>

          <Reveal variant="fade-up" delay={70}>
            <SlidingTabs
              tabs={certTabs}
              activeTab={certFilter}
              onChange={handleCertFilterChange}
              ariaLabel="Filter kategori sertifikat"
            />
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {visibleCerts.map((cert, idx) => (
              <div
                key={cert.id}
                ref={registerItem(cert.id)}
                className="flex"
              >
                <Reveal
                  variant="fade-up"
                  delay={Math.min(idx * 55, 250)}
                  className="w-full flex"
                >
                  <div className="w-full p-5 rounded-2xl bg-navy-900/75 border border-slate-800 hover:border-amber-500/35 flex flex-col justify-between gap-4 spring-card">
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="p-2.5 rounded-xl bg-amber-950/60 border border-amber-500/30 text-amber-400 shrink-0">
                          <Award className="w-5 h-5" />
                        </div>
                        {cert.highlightNumber ? (
                          <span className="px-2.5 py-1 rounded-lg bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-xs font-mono font-bold">
                            Skor{" "}
                            <CountUpNumber
                              end={cert.highlightNumber}
                              suffix={cert.highlightSuffix}
                            />
                          </span>
                        ) : (
                          cert.badge && (
                            <span className="px-2.5 py-1 rounded-lg bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-[11px] font-semibold">
                              {cert.badge}
                            </span>
                          )
                        )}
                      </div>

                      <h4 className="text-sm sm:text-base font-bold text-white leading-snug mb-1.5">
                        {cert.title}
                      </h4>
                      <p className="text-xs text-cyan-400 font-medium mb-1">
                        {cert.issuer}
                      </p>
                      <p className="text-[11px] text-slate-400 font-mono">
                        {cert.period}
                      </p>
                      <p className="text-[10px] text-slate-500 font-mono mt-1 break-all">
                        ID: {cert.credentialId}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-800/80 flex flex-wrap items-center gap-2">
                      <a
                        href={cert.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-navy-950 bg-cyan-400 hover:bg-cyan-300 transition-colors btn-squeeze min-h-[38px]"
                        aria-label={`Lihat berkas PDF sertifikat ${cert.title}`}
                      >
                        <FileText className="w-3.5 h-3.5 shrink-0" />
                        <span>Lihat Sertifikat</span>
                      </a>

                      {cert.verifyUrl && (
                        <a
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors btn-squeeze min-h-[38px]"
                          aria-label={`Verifikasi resmi sertifikat ${cert.title}`}
                          title="Verifikasi keaslian di situs penerbit"
                        >
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>Verifikasi</span>
                          <ExternalLink className="w-3 h-3 text-slate-400" />
                        </a>
                      )}
                    </div>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
