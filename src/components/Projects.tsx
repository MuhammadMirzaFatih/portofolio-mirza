"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ExternalLink,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  ArrowRight,
  BookOpen,
} from "lucide-react";
import { GitHubIcon } from "@/components/Icons";
import { projectsData, ProjectItem, ProjectScreenshot } from "@/data/projects";
import {
  CountUpNumber,
  GrowBar,
  Reveal,
  ShimmerImage,
  SlidingTabOption,
  SlidingTabs,
  useFlipGrid,
} from "@/components/MotionPrimitives";

type ProjectFilter = "all" | "uiux" | "dev";

function ProjectMedia({
  project,
  onOpenLightbox,
  compact = false,
}: {
  project: ProjectItem;
  onOpenLightbox: (project: ProjectItem, index: number) => void;
  compact?: boolean;
}) {
  const images: ProjectScreenshot[] =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : [{ src: project.coverImage, label: project.title }];

  const [currentIndex, setCurrentIndex] = useState(0);
  const current = images[currentIndex];
  const hasMultiple = images.length > 1;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div
      onClick={() => onOpenLightbox(project, currentIndex)}
      className={`relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-paper-100 border border-rule-200 group-hover:border-rule-300 transition-colors cursor-pointer ${
        compact ? "mb-5" : ""
      }`}
      title={`Klik untuk memperbesar tampilan ${project.title}`}
    >
      <ShimmerImage
        key={current.src}
        src={current.src}
        alt={`Tampilan ${project.title} - ${current.label}`}
        fill
        sizes="(max-width: 1024px) 100vw, 560px"
        loading="lazy"
        className={
          (current.fit ?? project.mediaFit) === "contain"
            ? "object-contain p-2.5 transition-transform duration-500 group-hover:scale-[1.01]"
            : "object-cover object-top transition-transform duration-500 group-hover:scale-[1.01]"
        }
      />

      {/* Screen caption & expand hint */}
      <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 pointer-events-none">
        {hasMultiple ? (
          <span className="px-2.5 py-1 rounded-md bg-white/92 backdrop-blur-sm border border-rule-200 text-[11px] font-medium text-ink-900 truncate max-w-[78%] shadow-sm">
            {currentIndex + 1}/{images.length} · {current.label}
          </span>
        ) : (
          <span />
        )}
        <span className="p-1.5 rounded-md bg-white/92 backdrop-blur-sm border border-rule-200 text-ink-700 opacity-85 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity shadow-sm">
          <Maximize2 className="w-3.5 h-3.5" />
        </span>
      </div>

      {/* Left/Right Controls */}
      {hasMultiple && (
        <>
          <button
            type="button"
            onClick={handlePrev}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/92 hover:bg-white border border-rule-200 text-ink-900 flex items-center justify-center opacity-95 sm:opacity-0 sm:group-hover:opacity-100 transition-all shadow-sm btn-squeeze"
            aria-label={`Layar sebelumnya untuk ${project.title}`}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/92 hover:bg-white border border-rule-200 text-ink-900 flex items-center justify-center opacity-95 sm:opacity-0 sm:group-hover:opacity-100 transition-all shadow-sm btn-squeeze"
            aria-label={`Layar berikutnya untuk ${project.title}`}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </>
      )}

      {/* Bottom dot bar */}
      {hasMultiple && (
        <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/92 backdrop-blur-sm border border-rule-200 shadow-sm">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setCurrentIndex(i);
              }}
              className={`h-1.5 rounded-full transition-all ${
                i === currentIndex ? "w-4 bg-ink-900" : "w-1.5 bg-rule-300 hover:bg-ink-500"
              }`}
              aria-label={`Lihat layar ${i + 1}: ${img.label}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("all");
  const [lightbox, setLightbox] = useState<{ project: ProjectItem; index: number } | null>(null);
  const [lightboxClosing, setLightboxClosing] = useState(false);

  const featuredProjects = projectsData.filter((p) => p.featured);
  const secondaryProjects = projectsData.filter((p) => !p.featured);

  const { registerItem, capturePositions } = useFlipGrid(activeFilter);

  const tabs: SlidingTabOption<ProjectFilter>[] = [
    { id: "all", label: "Semua", count: secondaryProjects.length },
    {
      id: "uiux",
      label: "UI/UX Design",
      count: secondaryProjects.filter((p) => p.filterGroups.includes("uiux")).length,
    },
    {
      id: "dev",
      label: "Web & Mobile",
      count: secondaryProjects.filter((p) => p.filterGroups.includes("dev")).length,
    },
  ];

  const visibleSecondary =
    activeFilter === "all"
      ? secondaryProjects
      : secondaryProjects.filter((p) => p.filterGroups.includes(activeFilter));

  const handleFilterChange = (next: ProjectFilter) => {
    if (next === activeFilter) return;
    capturePositions();
    setActiveFilter(next);
  };

  const closeLightbox = () => {
    if (!lightbox || lightboxClosing) return;
    setLightboxClosing(true);
    setTimeout(() => {
      setLightbox(null);
      setLightboxClosing(false);
    }, 170);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightbox) return;
      const images =
        lightbox.project.gallery && lightbox.project.gallery.length > 0
          ? lightbox.project.gallery
          : [{ src: lightbox.project.coverImage, label: lightbox.project.title }];

      if (e.key === "Escape") {
        closeLightbox();
      } else if (e.key === "ArrowLeft" && images.length > 1) {
        setLightbox({
          project: lightbox.project,
          index: lightbox.index === 0 ? images.length - 1 : lightbox.index - 1,
        });
      } else if (e.key === "ArrowRight" && images.length > 1) {
        setLightbox({
          project: lightbox.project,
          index: lightbox.index === images.length - 1 ? 0 : lightbox.index + 1,
        });
      }
    };

    if (lightbox) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  });

  const lightboxImages = lightbox
    ? lightbox.project.gallery && lightbox.project.gallery.length > 0
      ? lightbox.project.gallery
      : [{ src: lightbox.project.coverImage, label: lightbox.project.title }]
    : [];

  return (
    <section id="proyek" className="py-16 sm:py-24 border-b border-rule-200 overflow-x-clip">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <Reveal variant="fade-up">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-10 sm:mb-12 border-b border-rule-200">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-studio-600 font-semibold block mb-2">
                02 / Studi Kasus &amp; Karya
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink-900 tracking-tight">
                Studi Kasus Unggulan
              </h2>
            </div>
            <p className="text-sm text-ink-700 max-w-md">
              Tiga karya UI/UX inti dilengkapi halaman studi kasus terstruktur mengenai masalah, keputusan desain, alur peran, dan hasil evaluasi.
            </p>
          </div>
        </Reveal>

        {/* Featured Case Studies (SkillSwap, EduTrack.id, PlusFood) */}
        <div className="space-y-6 sm:space-y-8 mb-20">
          {featuredProjects.map((project, idx) => (
            <Reveal key={project.id} variant="fade-up" delay={idx * 60}>
              <article className="group rounded-2xl bg-white border border-rule-200 hover:border-rule-300 shadow-editorial hover:shadow-editorial-hover p-5 sm:p-7 lg:p-8 spring-card">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                  {/* Visual Preview (#4 Split Screen Slide-in) */}
                  <Reveal variant="split-left" delay={60} className="lg:col-span-6">
                    <ProjectMedia
                      project={project}
                      onOpenLightbox={(proj, i) => setLightbox({ project: proj, index: i })}
                    />
                  </Reveal>

                  {/* Case Study Details (#4 Split Screen Slide-in) */}
                  <Reveal variant="split-right" delay={120} className="lg:col-span-6 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="text-xs font-mono font-semibold text-studio-600">
                          {project.indexLabel} · {project.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-mono text-ink-500">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{project.period}</span>
                        </span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-extrabold text-ink-900 tracking-tight mb-2">
                        {project.title}
                      </h3>

                      {/* Peran Saya clearly visible */}
                      <div className="mb-4 px-3.5 py-2.5 rounded-xl bg-paper-50 border border-rule-200 text-xs sm:text-sm">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-ink-500 block mb-0.5">
                          Peran Saya
                        </span>
                        <span className="font-semibold text-ink-900">{project.role}</span>
                      </div>

                      <p className="text-sm text-ink-700 leading-relaxed mb-5">
                        {project.summary}
                      </p>

                      {/* Verified Metrics (PlusFood) with #11 Chart Grow */}
                      {project.metrics && project.metrics.length > 0 && (
                        <div className="grid grid-cols-3 gap-2.5 p-3.5 rounded-xl bg-paper-50 border border-rule-200 mb-5">
                          {project.metrics.map((metric, mIdx) => {
                            const barPercent =
                              metric.suffix === "%"
                                ? metric.value
                                : metric.suffix?.includes("/ 7")
                                ? (metric.value / 7) * 100
                                : null;
                            return (
                              <div key={metric.label} className="text-center px-1 flex flex-col justify-between">
                                <div>
                                  <div className="text-sm sm:text-base font-extrabold text-ink-900">
                                    <CountUpNumber
                                      end={metric.value}
                                      decimals={metric.decimals ?? 0}
                                      prefix={metric.prefix}
                                      suffix={metric.suffix}
                                    />
                                  </div>
                                  <div className="text-[10px] sm:text-[11px] text-ink-500 leading-tight mt-0.5">
                                    {metric.label}
                                  </div>
                                </div>
                                {barPercent !== null && (
                                  <div className="mt-2">
                                    <GrowBar
                                      percent={barPercent}
                                      delay={mIdx * 90}
                                      heightClassName="h-1"
                                      barClassName="bg-studio-600"
                                    />
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {/* Tools */}
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {project.tools.map((tool) => (
                          <span
                            key={tool}
                            className="px-2.5 py-1 rounded-md bg-paper-50 border border-rule-200 text-ink-700 font-mono text-[11px]"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-rule-200">
                      {project.caseStudySlug && (
                        <Link
                          href={`/proyek/${project.caseStudySlug}`}
                          className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-ink-900 hover:bg-studio-700 transition-colors btn-squeeze min-h-[42px]"
                        >
                          <BookOpen className="w-4 h-4" />
                          <span>Baca Studi Kasus</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      )}

                      {project.prototypeUrl && (
                        <a
                          href={project.prototypeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-ink-900 bg-white hover:bg-paper-100 border border-rule-200 hover:border-rule-300 transition-colors btn-squeeze min-h-[42px]"
                          aria-label={`Lihat prototipe ${project.title} di tab baru`}
                        >
                          <span>Lihat Prototipe</span>
                          <ExternalLink className="w-3.5 h-3.5 text-ink-500" />
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-ink-900 bg-white hover:bg-paper-100 border border-rule-200 hover:border-rule-300 transition-colors btn-squeeze min-h-[42px]"
                          aria-label={`Lihat repositori GitHub ${project.title} di tab baru`}
                        >
                          <GitHubIcon className="w-3.5 h-3.5" />
                          <span>Lihat GitHub</span>
                          <ExternalLink className="w-3 h-3 text-ink-500" />
                        </a>
                      )}
                    </div>
                  </Reveal>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Supporting Projects Sub-section */}
        <div>
          <Reveal variant="fade-up">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-ink-500 block mb-1.5">
                  Proyek Pendukung
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-ink-900 tracking-tight">
                  Eksplorasi Desain &amp; Implementasi Teknis
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-ink-500 max-w-sm">
                Karya pendukung UI/UX serta pengembangan web &amp; mobile yang memperkuat pemahaman implementasi produk.
              </p>
            </div>
          </Reveal>

          <Reveal variant="fade-up" delay={60}>
            <SlidingTabs
              tabs={tabs}
              activeTab={activeFilter}
              onChange={handleFilterChange}
              ariaLabel="Filter proyek pendukung"
            />
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {visibleSecondary.map((project, idx) => (
              <div
                key={project.id}
                ref={registerItem(project.id)}
                className="flex"
              >
                <Reveal
                  variant="fade-up"
                  delay={Math.min(idx * 60, 240)}
                  className="w-full flex"
                >
                  <article className="w-full group rounded-2xl bg-white border border-rule-200 hover:border-rule-300 shadow-editorial p-5 sm:p-6 flex flex-col justify-between spring-card">
                    <div>
                      <div className="mb-4 px-3.5 py-2.5 rounded-xl bg-paper-50 border border-rule-200">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-ink-500 block mb-0.5">
                          Peran Saya
                        </span>
                        <p className="text-xs sm:text-sm font-semibold text-ink-900 leading-snug">
                          {project.role}
                        </p>
                      </div>

                      <ProjectMedia
                        project={project}
                        onOpenLightbox={(proj, i) => setLightbox({ project: proj, index: i })}
                        compact
                      />

                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="text-[11px] font-mono text-studio-600 font-semibold">
                          {project.indexLabel} · {project.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-mono text-ink-500">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{project.period}</span>
                        </span>
                      </div>

                      <h4 className="text-xl font-bold text-ink-900 mb-2.5">
                        {project.title}
                      </h4>

                      <p className="text-xs sm:text-sm text-ink-700 leading-relaxed mb-4">
                        {project.summary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-rule-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {project.tools.map((tool) => (
                          <span
                            key={tool}
                            className="px-2 py-0.5 rounded bg-paper-50 border border-rule-200 text-ink-700 font-mono text-[11px]"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto shrink-0">
                        {project.prototypeUrl && (
                          <a
                            href={project.prototypeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-ink-900 hover:bg-studio-700 transition-colors btn-squeeze min-h-[38px]"
                            aria-label={`Lihat prototipe ${project.title} di tab baru`}
                          >
                            <span>Lihat Prototipe</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-ink-900 bg-white hover:bg-paper-100 border border-rule-200 transition-colors btn-squeeze min-h-[38px]"
                            aria-label={`Lihat repositori GitHub ${project.title} di tab baru`}
                          >
                            <GitHubIcon className="w-3.5 h-3.5" />
                            <span>Lihat GitHub</span>
                            <ExternalLink className="w-3 h-3 text-ink-500" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightbox && (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-ink-950/75 backdrop-blur-sm transition-opacity duration-200 ${
            lightboxClosing ? "opacity-0" : "opacity-100"
          }`}
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau gambar ${lightbox.project.title}`}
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
                  {lightbox.project.title}
                </span>
                <span className="text-xs text-ink-500 block truncate">
                  {lightbox.index + 1} / {lightboxImages.length} ·{" "}
                  {lightboxImages[lightbox.index]?.label}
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
                key={lightboxImages[lightbox.index]?.src}
                src={lightboxImages[lightbox.index]?.src || lightbox.project.coverImage}
                alt={`Tampilan ${lightbox.project.title} - ${
                  lightboxImages[lightbox.index]?.label || ""
                }`}
                fill
                sizes="100vw"
                className="object-contain p-2 sm:p-4"
              />

              {lightboxImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox({
                        project: lightbox.project,
                        index:
                          lightbox.index === 0
                            ? lightboxImages.length - 1
                            : lightbox.index - 1,
                      })
                    }
                    className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white hover:bg-paper-50 border border-rule-200 text-ink-900 flex items-center justify-center shadow-md btn-squeeze"
                    aria-label="Layar sebelumnya"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox({
                        project: lightbox.project,
                        index:
                          lightbox.index === lightboxImages.length - 1
                            ? 0
                            : lightbox.index + 1,
                      })
                    }
                    className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white hover:bg-paper-50 border border-rule-200 text-ink-900 flex items-center justify-center shadow-md btn-squeeze"
                    aria-label="Layar berikutnya"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {lightboxImages.length > 1 && (
              <div className="px-4 py-3 bg-paper-50 border-t border-rule-200 flex items-center gap-2 overflow-x-auto no-scrollbar">
                {lightboxImages.map((img, i) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setLightbox({ project: lightbox.project, index: i })}
                    className={`px-3 py-1.5 rounded-lg text-xs whitespace-nowrap transition-colors btn-squeeze ${
                      i === lightbox.index
                        ? "bg-ink-900 text-white font-semibold"
                        : "bg-white text-ink-700 hover:text-ink-900 border border-rule-200"
                    }`}
                  >
                    {i + 1}. {img.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
