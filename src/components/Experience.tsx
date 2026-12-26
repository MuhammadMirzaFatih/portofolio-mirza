"use client";

import React, { useState } from "react";
import {
  Calendar,
  MapPin,
  CheckCircle2,
  Award,
  FileText,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import { experiencesData, certificationsData } from "@/data/experience";
import {
  CountUpNumber,
  GrowBar,
  Reveal,
  SlidingTabOption,
  SlidingTabs,
  useFlipGrid,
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
    <section id="pengalaman" className="py-16 sm:py-24 border-b border-rule-200 overflow-x-clip">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal variant="fade-up">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-12 sm:mb-14 border-b border-rule-200">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-ink-500 block mb-2">
                03 / Pengalaman &amp; Kredensial
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink-900 tracking-tight">
                Pengalaman &amp; Sertifikasi
              </h2>
            </div>
            <p className="text-sm text-ink-700 max-w-md">
              Rekam jejak magang, studi independen, asistensi pengajaran, dan 11 sertifikasi resmi yang dapat langsung ditinjau.
            </p>
          </div>
        </Reveal>

        {/* Timeline Container */}
        <div className="relative border-l-2 border-rule-200 ml-3 sm:ml-6 pl-6 sm:pl-10 space-y-8 sm:space-y-10 mb-20">
          {experiencesData.map((exp, idx) => (
            <Reveal key={exp.id} variant="fade-up" delay={Math.min(idx * 65, 260)}>
              <div className="relative group">
                {/* Timeline Dot Marker */}
                <div className="absolute -left-[37px] sm:-left-[53px] top-1.5 w-6 h-6 rounded-full bg-paper-50 border-2 border-ink-900 flex items-center justify-center transition-transform group-hover:scale-110 duration-200">
                  <span className="w-2 h-2 rounded-full bg-studio-600" />
                </div>

                {/* Experience Card */}
                <div className="rounded-2xl bg-white border border-rule-200 hover:border-rule-300 shadow-editorial p-5 sm:p-7 spring-card">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-paper-100 text-ink-900 border border-rule-200">
                          {exp.type}
                        </span>
                        <span className="text-xs text-ink-500 flex items-center gap-1 font-mono">
                          <MapPin className="w-3 h-3" />
                          {exp.location}
                        </span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-ink-900">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-semibold text-studio-600">
                        {exp.company}
                      </p>
                    </div>

                    <div className="inline-flex items-center gap-1.5 text-xs font-mono text-ink-700 bg-paper-50 px-3 py-1.5 rounded-lg border border-rule-200 self-start shrink-0">
                      <Calendar className="w-3.5 h-3.5 text-ink-500" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  <p className="text-ink-700 text-xs sm:text-sm leading-relaxed mb-5">
                    {exp.description}
                  </p>

                  {/* Metrics (#10 Bento + #11 Chart Grow on ratio metrics) */}
                  {exp.metrics && exp.metrics.length > 0 && (
                    <div
                      className={`grid grid-cols-1 ${
                        exp.metrics.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"
                      } gap-2.5 mb-5`}
                    >
                      {exp.metrics.map((m, mIdx) => {
                        const growRatio =
                          m.suffix === "%" && m.value <= 100
                            ? m.value
                            : m.suffix?.includes("/ 7")
                            ? (m.value / 7) * 100
                            : null;
                        return (
                          <div
                            key={m.label}
                            className="px-3.5 py-2.5 rounded-xl bg-paper-50 border border-rule-200 flex flex-col justify-between gap-1.5"
                          >
                            <div className="flex sm:flex-col items-center sm:items-start justify-between gap-2 w-full">
                              <span className="text-base sm:text-lg font-extrabold text-ink-900">
                                <CountUpNumber
                                  end={m.value}
                                  decimals={m.decimals ?? 0}
                                  prefix={m.prefix}
                                  suffix={m.suffix}
                                />
                              </span>
                              <span className="text-[11px] text-ink-500">{m.label}</span>
                            </div>
                            {growRatio !== null && (
                              <GrowBar
                                percent={growRatio}
                                delay={mIdx * 90}
                                heightClassName="h-1"
                                barClassName="bg-studio-600"
                              />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Highlights */}
                  <ul className="space-y-2 mb-5">
                    {exp.highlights.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-700">
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-studio-600" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Skills Tags */}
                  <div className="pt-4 border-t border-rule-200 flex flex-wrap items-center gap-1.5">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-md bg-paper-50 text-ink-700 font-mono text-[11px] border border-rule-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Sertifikasi Terverifikasi */}
        <div id="sertifikasi">
          <Reveal variant="fade-up">
            <div className="text-center mb-8">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-ink-900 tracking-tight mb-2">
                Sertifikasi Terverifikasi
              </h3>
              <p className="text-ink-500 text-xs sm:text-sm">
                Klik tombol Lihat Sertifikat atau Verifikasi untuk mengecek dokumen aslinya.
              </p>
            </div>
          </Reveal>

          <Reveal variant="fade-up" delay={50}>
            <SlidingTabs
              tabs={certTabs}
              activeTab={certFilter}
              onChange={handleCertFilterChange}
              ariaLabel="Filter kategori sertifikat"
            />
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {visibleCerts.map((cert, idx) => (
              <div key={cert.id} ref={registerItem(cert.id)} className="flex">
                <Reveal
                  variant="bento"
                  delay={Math.min(idx * 45, 220)}
                  className="w-full flex"
                >
                  <div className="w-full p-5 rounded-2xl bg-white border border-rule-200 hover:border-rule-300 shadow-editorial flex flex-col justify-between gap-4 spring-card">
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="p-2 rounded-lg bg-paper-100 border border-rule-200 text-ink-900 shrink-0">
                          <Award className="w-4 h-4" />
                        </div>
                        {cert.highlightNumber ? (
                          <span className="px-2.5 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-mono font-bold">
                            Skor{" "}
                            <CountUpNumber
                              end={cert.highlightNumber}
                              suffix={cert.highlightSuffix}
                            />
                          </span>
                        ) : (
                          cert.badge && (
                            <span className="px-2.5 py-1 rounded-md bg-studio-50 border border-studio-200 text-studio-700 text-[11px] font-semibold">
                              {cert.badge}
                            </span>
                          )
                        )}
                      </div>

                      <h4 className="text-sm sm:text-base font-bold text-ink-900 leading-snug mb-1.5">
                        {cert.title}
                      </h4>
                      <p className="text-xs text-studio-600 font-semibold mb-1">
                        {cert.issuer}
                      </p>
                      <p className="text-[11px] text-ink-500 font-mono">
                        {cert.period}
                      </p>
                      <p className="text-[10px] text-ink-400 font-mono mt-1 break-all">
                        ID: {cert.credentialId}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-rule-200 flex flex-wrap items-center gap-2">
                      <a
                        href={cert.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-white bg-ink-900 hover:bg-studio-700 transition-colors btn-squeeze min-h-[38px]"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Lihat Sertifikat</span>
                      </a>

                      {cert.verifyUrl && (
                        <a
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-lg text-xs font-medium text-ink-700 hover:text-ink-900 bg-paper-50 hover:bg-paper-100 border border-rule-200 transition-colors btn-squeeze min-h-[38px]"
                          title="Verifikasi resmi online"
                        >
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Verifikasi</span>
                          <ExternalLink className="w-3 h-3" />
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
