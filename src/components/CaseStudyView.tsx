"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Layers,
  UserCheck,
} from "lucide-react";
import { GitHubIcon } from "@/components/Icons";
import { CaseStudyData, caseStudiesData, CaseStudySlug } from "@/data/caseStudies";
import { GrowBar, Reveal, ShimmerImage } from "@/components/MotionPrimitives";

interface CaseStudyViewProps {
  study: CaseStudyData;
}

const orderedSlugs: CaseStudySlug[] = ["skillswap", "edutrack-id", "plusfood"];

export default function CaseStudyView({ study }: CaseStudyViewProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [lightboxClosing, setLightboxClosing] = useState(false);

  const currentIdx = orderedSlugs.indexOf(study.slug);
  const prevSlug = orderedSlugs[(currentIdx - 1 + orderedSlugs.length) % orderedSlugs.length];
  const nextSlug = orderedSlugs[(currentIdx + 1) % orderedSlugs.length];
  const prevStudy = caseStudiesData[prevSlug];
  const nextStudy = caseStudiesData[nextSlug];

  const closeLightbox = () => {
    if (lightboxIndex === null || lightboxClosing) return;
    setLightboxClosing(true);
    setTimeout(() => {
      setLightboxIndex(null);
      setLightboxClosing(false);
    }, 160);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") {
        closeLightbox();
      } else if (e.key === "ArrowLeft" && study.gallery.length > 1) {
        setLightboxIndex((prev) =>
          prev === null ? null : prev === 0 ? study.gallery.length - 1 : prev - 1
        );
      } else if (e.key === "ArrowRight" && study.gallery.length > 1) {
        setLightboxIndex((prev) =>
          prev === null ? null : prev === study.gallery.length - 1 ? 0 : prev + 1
        );
      }
    };

    if (lightboxIndex !== null) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", onKeyDown);
    };
  });

  return (
    <div className="min-h-screen bg-paper-50 text-ink-900 flex flex-col">
      {/* Top Sticky Case Study Navigation */}
      <header className="sticky top-0 z-40 bg-paper-50/92 backdrop-blur-md border-b border-rule-200 pt-[env(safe-area-inset-top)]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <Link
            href="/#proyek"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-ink-700 hover:text-ink-900 transition-colors btn-squeeze"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Portofolio</span>
          </Link>

          <div className="flex items-center gap-2">
            {study.prototypeUrl && (
              <a
                href={study.prototypeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-white bg-ink-900 hover:bg-studio-700 transition-colors btn-squeeze"
              >
                <span>Buka Prototipe</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {study.githubUrl && (
              <a
                href={study.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-ink-900 bg-white hover:bg-paper-100 border border-rule-200 transition-colors btn-squeeze"
              >
                <GitHubIcon className="w-3.5 h-3.5" />
                <span>GitHub</span>
                <ExternalLink className="w-3 h-3 text-ink-500" />
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 py-10 sm:py-16">
        <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 sm:space-y-16">
          {/* Editorial Hero Header (#8 Load-in Sequence) */}
          <section className="border-b border-rule-200 pb-10 sm:pb-12">
            <div className="load-seq flex flex-wrap items-center gap-2.5 text-xs font-mono text-studio-600 font-semibold mb-4" style={{ animationDelay: "0ms" }}>
              <span>STUDI KASUS {study.indexNumber}</span>
              <span className="text-rule-300">/</span>
              <span className="text-ink-700">{study.contextBadge}</span>
            </div>

            <div className="load-seq" style={{ animationDelay: "60ms" }}>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-ink-900 tracking-tight mb-4">
                {study.title}
              </h1>
              <p className="text-base sm:text-xl text-ink-700 leading-relaxed max-w-3xl mb-8">
                {study.subtitle}
              </p>
            </div>

            {/* Metadata Cards (#10 Bento Build) */}
            <div className="load-seq grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8" style={{ animationDelay: "130ms" }}>
              <div className="p-4 rounded-xl bg-white border border-rule-200 shadow-editorial">
                <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-ink-500 mb-1.5">
                  <UserCheck className="w-3.5 h-3.5 text-studio-600" />
                  <span>Peran Saya</span>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-ink-900 leading-snug">
                  {study.myRole}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white border border-rule-200 shadow-editorial">
                <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-ink-500 mb-1.5">
                  <Calendar className="w-3.5 h-3.5 text-studio-600" />
                  <span>Periode &amp; Tim</span>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-ink-900 leading-snug">
                  {study.period}
                </p>
                <p className="text-[11px] text-ink-500 mt-1 leading-snug">
                  {study.teamContext}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white border border-rule-200 shadow-editorial">
                <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-ink-500 mb-2">
                  <Layers className="w-3.5 h-3.5 text-studio-600" />
                  <span>Perangkat &amp; Stack</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {study.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-2 py-0.5 rounded bg-paper-50 border border-rule-200 font-mono text-[11px] text-ink-700"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Lead Cover Screenshot (#5 Dashboard Rise) */}
            <div
              onClick={() => setLightboxIndex(0)}
              style={{ animationDelay: "200ms" }}
              className="dashboard-rise group relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-paper-100 border border-rule-200 shadow-editorial hover:shadow-editorial-hover cursor-pointer transition-shadow"
              title="Klik untuk memperbesar tampilan"
            >
              <ShimmerImage
                src={study.heroImage}
                alt={`Tampilan utama ${study.title}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 960px"
                className={
                  study.heroFit === "contain"
                    ? "object-contain p-4 sm:p-6"
                    : "object-cover object-top"
                }
              />
              <span className="absolute top-3 right-3 px-2.5 py-1.5 rounded-lg bg-white/92 backdrop-blur-sm border border-rule-200 text-xs font-medium text-ink-700 flex items-center gap-1.5 shadow-sm">
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Perbesar</span>
              </span>
            </div>
          </section>

          {/* Optional Metrics (PlusFood) with #10 Bento + #11 Chart Grow */}
          {study.metrics && study.metrics.length > 0 && (
            <section>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {study.metrics.map((m, idx) => {
                  const pct = m.value.includes("100")
                    ? 100
                    : m.value.includes("6,0")
                    ? (6.0 / 7) * 100
                    : 95;
                  return (
                    <Reveal key={m.label} variant="bento" delay={idx * 70} className="h-full">
                      <div className="h-full p-5 sm:p-6 rounded-2xl bg-white border border-rule-200 shadow-editorial flex flex-col justify-between gap-4">
                        <div>
                          <div className="text-2xl sm:text-3xl font-extrabold text-studio-600 mb-1">
                            {m.value}
                          </div>
                          <div className="text-sm font-bold text-ink-900 mb-1">
                            {m.label}
                          </div>
                          <p className="text-xs text-ink-500 leading-relaxed">{m.detail}</p>
                        </div>
                        <GrowBar
                          percent={pct}
                          delay={idx * 100}
                          heightClassName="h-1.5"
                          barClassName="bg-studio-600"
                        />
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </section>
          )}

          {/* Overview & Problem (#10 Bento Build) */}
          <section className="space-y-6">
            <Reveal variant="fade-up">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-studio-600 font-semibold block mb-2">
                  01 / Latar Belakang &amp; Masalah
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-ink-900 tracking-tight mb-3">
                  {study.problemTitle}
                </h2>
                <p className="text-sm sm:text-base text-ink-700 leading-relaxed max-w-3xl">
                  {study.overview}
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {study.problemPoints.map((pt, i) => (
                <Reveal key={pt.heading} variant="bento" delay={i * 75} className="h-full">
                  <div className="h-full p-5 rounded-2xl bg-white border border-rule-200 shadow-editorial">
                    <span className="text-xs font-mono text-ink-400 block mb-2">
                      0{i + 1}
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-ink-900 mb-2">
                      {pt.heading}
                    </h3>
                    <p className="text-xs sm:text-sm text-ink-700 leading-relaxed">
                      {pt.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          {/* Design Rationale Callout (SkillSwap Mentor/UMKM alignment) */}
          {study.designRationale && (
            <section className="p-6 sm:p-8 rounded-2xl bg-studio-50/70 border border-studio-200">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-studio-700 font-bold mb-2">
                <Sparkles className="w-4 h-4" />
                <span>Keputusan Desain</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-ink-900 mb-3">
                {study.designRationale.title}
              </h2>
              <p className="text-sm text-ink-700 leading-relaxed mb-5">
                {study.designRationale.summary}
              </p>
              <ul className="space-y-2.5">
                {study.designRationale.points.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-900"
                  >
                    <CheckCircle2 className="w-4 h-4 text-studio-600 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{pt}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Role Architecture */}
          {study.roleArchitecture && study.roleArchitecture.length > 0 && (
            <section className="space-y-6">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-studio-600 font-semibold block mb-2">
                  02 / Arsitektur Peran
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-ink-900 tracking-tight mb-2">
                  {study.processTitle}
                </h2>
                <p className="text-sm sm:text-base text-ink-700 leading-relaxed max-w-3xl">
                  {study.processDescription}
                </p>
              </div>

              <div
                className={`grid grid-cols-1 ${
                  study.roleArchitecture.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
                } gap-4`}
              >
                {study.roleArchitecture.map((blk, idx) => (
                  <Reveal key={blk.role} variant="bento" delay={idx * 75} className="h-full">
                    <div className="h-full p-5 sm:p-6 rounded-2xl bg-white border border-rule-200 shadow-editorial">
                      <h3 className="text-base font-bold text-ink-900 mb-1.5">
                        {blk.role}
                      </h3>
                      <p className="text-xs text-ink-500 leading-relaxed mb-4 pb-3 border-b border-rule-200">
                        {blk.focus}
                      </p>
                      <ul className="space-y-2">
                        {blk.capabilities.map((cap) => (
                          <li
                            key={cap}
                            className="flex items-start gap-2 text-xs sm:text-sm text-ink-700"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-studio-600 shrink-0 mt-0.5" />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                ))}
              </div>
            </section>
          )}

          {/* User Flow Steps */}
          <section className="space-y-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-studio-600 font-semibold block mb-2">
                03 / Alur Pengguna (User Flow)
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-ink-900 tracking-tight">
                Tahapan Utama Pengalaman Pengguna
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {study.flowSteps.map((step, idx) => (
                <Reveal key={step.step} variant="bento" delay={idx * 70} className="h-full">
                  <div className="h-full p-5 sm:p-6 rounded-2xl bg-white border border-rule-200 shadow-editorial">
                    <span className="inline-block px-2 py-0.5 rounded bg-paper-100 border border-rule-200 text-xs font-mono font-semibold text-studio-600 mb-3">
                      STEP {step.step}
                    </span>
                    <h3 className="text-base font-bold text-ink-900 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-ink-700 leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          {/* Usability Testing Findings & Lighthouse (PlusFood) */}
          {study.usabilityFindings && (
            <section className="space-y-6">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-studio-600 font-semibold block mb-2">
                  04 / Validasi &amp; Iterasi Desain
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-ink-900 tracking-tight mb-2">
                  {study.usabilityFindings.title}
                </h2>
                <p className="text-sm text-ink-700 leading-relaxed max-w-3xl">
                  {study.usabilityFindings.subtitle}
                </p>
              </div>

              <div className="space-y-3">
                {study.usabilityFindings.items.map((item) => (
                  <div
                    key={item.id}
                    className="p-5 sm:p-6 rounded-2xl bg-white border border-rule-200 shadow-editorial"
                  >
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="font-mono text-xs font-bold text-ink-900">
                        {item.id}
                      </span>
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded ${
                          item.severity === "Mayor"
                            ? "bg-amber-50 text-amber-800 border border-amber-200"
                            : "bg-paper-100 text-ink-700 border border-rule-200"
                        }`}
                      >
                        {item.severity}
                      </span>
                      <span className="text-xs font-semibold text-studio-600">
                        {item.area}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
                      <div className="p-3.5 rounded-xl bg-paper-50 border border-rule-200">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-ink-500 block mb-1">
                          Masalah Terdeteksi
                        </span>
                        <p className="text-ink-700 leading-relaxed">{item.problem}</p>
                      </div>
                      <div className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-200">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-800 block mb-1">
                          Solusi Perbaikan
                        </span>
                        <p className="text-ink-900 leading-relaxed">{item.solution}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {study.qualityAudit && (
                <Reveal variant="fade-up">
                  <div className="p-6 rounded-2xl bg-white border border-rule-200 shadow-editorial">
                    <h3 className="text-base sm:text-lg font-bold text-ink-900 mb-2">
                      {study.qualityAudit.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-ink-700 leading-relaxed mb-5">
                      {study.qualityAudit.summary}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      {study.qualityAudit.scores.map((s, sIdx) => {
                        const beforeNum = Number(s.before);
                        const afterNum = Number(s.after);
                        return (
                          <div
                            key={s.metric}
                            className="p-3.5 rounded-xl bg-paper-50 border border-rule-200 flex flex-col justify-between gap-2.5"
                          >
                            <div className="flex items-center justify-between gap-2 sm:block sm:text-center">
                              <div className="text-[11px] text-ink-500 sm:mb-1">{s.metric}</div>
                              <div className="text-sm sm:text-base font-extrabold text-ink-900">
                                {s.before === s.after ? (
                                  <span className="text-emerald-700">{s.after}</span>
                                ) : (
                                  <>
                                    <span className="text-ink-400 line-through font-normal mr-1.5">
                                      {s.before}
                                    </span>
                                    <span className="text-emerald-700">→ {s.after}</span>
                                  </>
                                )}
                              </div>
                            </div>
                            <GrowBar
                              percent={afterNum}
                              beforePercent={s.before !== s.after ? beforeNum : undefined}
                              delay={sIdx * 90}
                              heightClassName="h-1.5"
                              barClassName="bg-emerald-600"
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </Reveal>
              )}
            </section>
          )}

          {/* Complete Screen Gallery */}
          <section className="space-y-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-studio-600 font-semibold block mb-2">
                {study.usabilityFindings ? "05" : "04"} / Galeri Layar Lengkap
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-ink-900 tracking-tight mb-1">
                Eksplorasi Seluruh Tampilan ({study.gallery.length} Layar)
              </h2>
              <p className="text-xs sm:text-sm text-ink-500">
                Klik gambar mana saja untuk melihat pratinjau ukuran penuh.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {study.gallery.map((shot, idx) => (
                <button
                  key={shot.src}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group text-left rounded-2xl bg-white border border-rule-200 hover:border-rule-300 shadow-editorial p-3 transition-all spring-card"
                >
                  <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-paper-100 mb-3">
                    <ShimmerImage
                      src={shot.src}
                      alt={`${study.title} - ${shot.label}`}
                      fill
                      sizes="(max-width: 640px) 100vw, 480px"
                      className={
                        study.heroFit === "contain"
                          ? "object-contain p-2 transition-transform duration-300 group-hover:scale-[1.02]"
                          : "object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 px-1">
                    <span className="text-xs sm:text-sm font-semibold text-ink-900 truncate">
                      {idx + 1}. {shot.label}
                    </span>
                    <Maximize2 className="w-3.5 h-3.5 text-ink-400 group-hover:text-studio-600 shrink-0" />
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* Honest Scope & Learnings */}
          <section className="space-y-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-studio-600 font-semibold block mb-2">
                {study.usabilityFindings ? "06" : "05"} / Transparansi &amp; Refleksi
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-ink-900 tracking-tight">
                Ruang Lingkup Jujur &amp; Pelajaran
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-5 rounded-2xl bg-white border border-rule-200 shadow-editorial">
                <h3 className="text-sm font-bold text-ink-900 mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Yang Dikerjakan</span>
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-ink-700">
                  {study.honestScope.whatDone.map((item) => (
                    <li key={item} className="leading-relaxed">
                      • {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-rule-200 shadow-editorial">
                <h3 className="text-sm font-bold text-ink-900 mb-3 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-ink-500" />
                  <span>Batasan Proyek</span>
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-ink-700">
                  {study.honestScope.limitations.map((item) => (
                    <li key={item} className="leading-relaxed">
                      • {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-rule-200 shadow-editorial">
                <h3 className="text-sm font-bold text-ink-900 mb-3 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-studio-600" />
                  <span>Pelajaran Utama</span>
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-ink-700">
                  {study.honestScope.learnings.map((item) => (
                    <li key={item} className="leading-relaxed">
                      • {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Next / Prev Case Study Switcher */}
          <section className="pt-8 border-t border-rule-200">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link
                href={`/proyek/${prevStudy.slug}`}
                className="p-5 rounded-2xl bg-white border border-rule-200 hover:border-rule-300 shadow-editorial flex items-center justify-between gap-4 spring-card"
              >
                <div className="min-w-0">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-ink-500 flex items-center gap-1 mb-1">
                    <ArrowLeft className="w-3 h-3" />
                    Studi Kasus Sebelumnya
                  </span>
                  <span className="text-base font-bold text-ink-900 block truncate">
                    {prevStudy.title}
                  </span>
                </div>
              </Link>

              <Link
                href={`/proyek/${nextStudy.slug}`}
                className="p-5 rounded-2xl bg-white border border-rule-200 hover:border-rule-300 shadow-editorial flex items-center justify-between gap-4 text-right sm:justify-end spring-card"
              >
                <div className="min-w-0">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-ink-500 flex items-center sm:justify-end gap-1 mb-1">
                    Studi Kasus Berikutnya
                    <ArrowRight className="w-3 h-3" />
                  </span>
                  <span className="text-base font-bold text-ink-900 block truncate">
                    {nextStudy.title}
                  </span>
                </div>
              </Link>
            </div>
          </section>
        </article>
      </main>

      {/* Gallery Lightbox */}
      {lightboxIndex !== null && (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-ink-950/75 backdrop-blur-sm transition-opacity duration-200 ${
            lightboxClosing ? "opacity-0" : "opacity-100"
          }`}
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau ${study.title}`}
          onClick={closeLightbox}
        >
          <div
            className={`relative w-full max-w-5xl rounded-2xl bg-white border border-rule-200 shadow-2xl overflow-hidden ${
              lightboxClosing ? "modal-exit" : "modal-enter"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 sm:px-5 py-3.5 bg-paper-50 border-b border-rule-200 gap-3">
              <div className="min-w-0">
                <span className="text-sm font-bold text-ink-900 block truncate">
                  {study.title}
                </span>
                <span className="text-xs text-ink-500 block truncate">
                  {lightboxIndex + 1} / {study.gallery.length} ·{" "}
                  {study.gallery[lightboxIndex]?.label}
                </span>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                className="p-2 rounded-lg text-ink-700 hover:text-ink-900 bg-white border border-rule-200 btn-squeeze min-h-[38px] min-w-[38px] flex items-center justify-center shrink-0"
                aria-label="Tutup pratinjau"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative h-[58vh] sm:h-[70vh] bg-paper-100 flex items-center justify-center p-3 sm:p-6">
              <ShimmerImage
                key={study.gallery[lightboxIndex]?.src}
                src={study.gallery[lightboxIndex]?.src || study.heroImage}
                alt={`${study.title} - ${study.gallery[lightboxIndex]?.label || ""}`}
                fill
                sizes="100vw"
                className="object-contain p-2 sm:p-4"
              />

              {study.gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev === null ? 0 : prev === 0 ? study.gallery.length - 1 : prev - 1
                      )
                    }
                    className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white hover:bg-paper-50 border border-rule-200 text-ink-900 flex items-center justify-center shadow-md btn-squeeze"
                    aria-label="Layar sebelumnya"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev === null ? 0 : prev === study.gallery.length - 1 ? 0 : prev + 1
                      )
                    }
                    className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white hover:bg-paper-50 border border-rule-200 text-ink-900 flex items-center justify-center shadow-md btn-squeeze"
                    aria-label="Layar berikutnya"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
