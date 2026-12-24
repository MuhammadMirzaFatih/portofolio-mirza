"use client";

import React, { useEffect, useState } from "react";
import {
  ExternalLink,
  Sparkles,
  Calendar,
  UserCheck,
  ChevronLeft,
  ChevronRight,
  Expand,
  X
} from "lucide-react";
import { GitHubIcon } from "@/components/Icons";
import { projectsData, ProjectItem, ProjectScreenshot } from "@/data/projects";
import {
  CountUpNumber,
  Reveal,
  ShimmerImage,
  SlidingTabOption,
  SlidingTabs,
  useFlipGrid
} from "@/components/MotionPrimitives";

type ProjectFilter = "all" | "uiux" | "dev";

function ProjectMedia({
  project,
  onOpenLightbox,
}: {
  project: ProjectItem;
  onOpenLightbox: (project: ProjectItem, index: number) => void;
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
      className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-navy-950 border border-slate-800/80 mb-5 group-hover:border-cyan-500/30 transition-all duration-300 cursor-pointer"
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
            ? "object-contain p-2 transition-transform duration-500 group-hover:scale-[1.02]"
            : "object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
        }
      />

      {/* Screen caption & expand hint */}
      <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 pointer-events-none">
        {hasMultiple ? (
          <span className="px-2.5 py-1 rounded-lg bg-navy-950/85 backdrop-blur-sm border border-slate-700/80 text-[11px] font-medium text-slate-200 truncate max-w-[78%]">
            {currentIndex + 1}/{images.length} · {current.label}
          </span>
        ) : (
          <span />
        )}
        <span className="p-1.5 rounded-lg bg-navy-950/85 backdrop-blur-sm border border-slate-700/80 text-slate-200 opacity-85 group-hover:opacity-100 transition-opacity shrink-0">
          <Expand className="w-3.5 h-3.5" />
        </span>
      </div>

      {/* Carousel Controls */}
      {hasMultiple && (
        <>
          <button
            type="button"
            onClick={handlePrev}
            className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-navy-950/85 hover:bg-cyan-400 text-white hover:text-navy-950 border border-slate-700 shadow-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 btn-squeeze min-h-[36px] min-w-[36px] flex items-center justify-center"
            aria-label={`Tampilan ${project.title} sebelumnya`}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-navy-950/85 hover:bg-cyan-400 text-white hover:text-navy-950 border border-slate-700 shadow-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 btn-squeeze min-h-[36px] min-w-[36px] flex items-center justify-center"
            aria-label={`Tampilan ${project.title} berikutnya`}
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Dots */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-navy-950/85 backdrop-blur-sm border border-slate-800 max-w-[90%] overflow-x-auto"
          >
            {images.map((img, idx) => (
              <button
                key={img.src}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={`h-1.5 rounded-full transition-all shrink-0 ${
                  idx === currentIndex ? "w-4 bg-cyan-400" : "w-1.5 bg-slate-500 hover:bg-slate-300"
                }`}
                aria-label={`Pilih gambar ${idx + 1}: ${img.label}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("all");
  const [lightbox, setLightbox] = useState<{
    project: ProjectItem;
    index: number;
  } | null>(null);
  const [lightboxClosing, setLightboxClosing] = useState(false);

  const { registerItem, capturePositions } = useFlipGrid(activeFilter);

  const tabs: SlidingTabOption<ProjectFilter>[] = [
    { id: "all", label: "Semua", count: projectsData.length },
    {
      id: "uiux",
      label: "UI/UX Design",
      count: projectsData.filter((p) => p.filterGroups.includes("uiux")).length,
    },
    {
      id: "dev",
      label: "Web & Mobile",
      count: projectsData.filter((p) => p.filterGroups.includes("dev")).length,
    },
  ];

  const visibleProjects =
    activeFilter === "all"
      ? projectsData
      : projectsData.filter((p) => p.filterGroups.includes(activeFilter));

  const handleFilterChange = (nextFilter: ProjectFilter) => {
    if (nextFilter === activeFilter) return;
    capturePositions();
    setActiveFilter(nextFilter);
  };

  const closeLightbox = () => {
    if (!lightbox || lightboxClosing) return;
    setLightboxClosing(true);
    setTimeout(() => {
      setLightbox(null);
      setLightboxClosing(false);
    }, 180);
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
    <section id="proyek" className="py-16 sm:py-24 lg:py-28 relative overflow-x-clip">
      {/* Background radial glow */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-cyan-600/5 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/4 w-96 h-96 bg-purple-600/5 blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <Reveal variant="fade-up">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Karya Pilihan</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
              Proyek &amp; Prototipe
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Diurutkan dari karya UI/UX Design hingga proyek pengembangan web dan aplikasi mobile yang mendukung pemahaman teknis produk.
            </p>
          </div>
        </Reveal>

        {/* Sliding Tabs Filter (#6) */}
        <Reveal variant="fade-up" delay={80}>
          <SlidingTabs
            tabs={tabs}
            activeTab={activeFilter}
            onChange={handleFilterChange}
            ariaLabel="Filter kategori proyek"
          />
        </Reveal>

        {/* Project Cards Grid with FLIP Layout Animation (#15) & Staggered Reveal (#8, #14) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {visibleProjects.map((project, idx) => {
            const isCyan = project.accentColor === "cyan";
            const isPurple = project.accentColor === "purple";

            return (
              <div
                key={project.id}
                ref={registerItem(project.id)}
                className="flex"
              >
                <Reveal
                  variant="fade-up"
                  delay={Math.min(idx * 75, 300)}
                  className="w-full flex"
                >
                  <article className="w-full group relative rounded-2xl bg-navy-900/80 border border-slate-800 hover:border-slate-700 flex flex-col justify-between overflow-hidden hover:shadow-2xl hover:shadow-cyan-950/40 spring-card">
                    {/* Glow accent bar at top of card */}
                    <div
                      className={`h-1 w-full ${
                        isCyan
                          ? "bg-gradient-to-r from-cyan-400 to-cyan-600"
                          : isPurple
                          ? "bg-gradient-to-r from-purple-400 to-purple-600"
                          : "bg-gradient-to-r from-amber-400 to-amber-600"
                      }`}
                    />

                    <div className="p-5 sm:p-7 flex flex-col flex-1 justify-between">
                      <div>
                        {/* Peran Saya (Jelas di bagian paling atas kartu) */}
                        <div className="mb-4 p-3 rounded-xl bg-navy-950/90 border border-purple-500/25 flex items-start gap-2.5">
                          <UserCheck className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                          <div className="min-w-0">
                            <span className="text-[10px] font-mono uppercase tracking-wider text-purple-300 block">
                              Peran Saya
                            </span>
                            <p className="text-xs sm:text-sm font-semibold text-white leading-snug">
                              {project.role}
                            </p>
                          </div>
                        </div>

                        {/* Cover Image / Interactive Carousel */}
                        <ProjectMedia
                          project={project}
                          onOpenLightbox={(proj, i) => setLightbox({ project: proj, index: i })}
                        />

                        {/* Category & Period */}
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                          <span className="text-[11px] font-semibold tracking-wide px-2.5 py-0.5 rounded-full bg-slate-800 text-cyan-300 border border-slate-700">
                            {project.category}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs font-mono text-slate-400">
                            <Calendar className="w-3.5 h-3.5 text-slate-500" />
                            <span>{project.period}</span>
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                          {project.title}
                        </h3>

                        {/* Ringkasan */}
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                          {project.summary}
                        </p>

                        {/* Optional Verified Metrics with Count-Up (#7) */}
                        {project.metrics && project.metrics.length > 0 && (
                          <div className="grid grid-cols-3 gap-2 p-3 rounded-xl bg-navy-950/90 border border-slate-800 mb-5">
                            {project.metrics.map((metric) => (
                              <div key={metric.label} className="text-center px-1">
                                <div className="text-sm sm:text-base font-extrabold text-cyan-400">
                                  <CountUpNumber
                                    end={metric.value}
                                    decimals={metric.decimals ?? 0}
                                    prefix={metric.prefix}
                                    suffix={metric.suffix}
                                  />
                                </div>
                                <div className="text-[10px] sm:text-[11px] text-slate-400 leading-tight mt-0.5">
                                  {metric.label}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Card Footer: Tools & Action Buttons */}
                      <div className="pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {project.tools.map((tool) => (
                            <span
                              key={tool}
                              className="px-2.5 py-1 rounded-md bg-navy-950 border border-slate-800 text-slate-300 font-mono text-[11px]"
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
                              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-navy-950 bg-gradient-to-r from-cyan-400 to-cyan-500 hover:from-cyan-300 hover:to-cyan-400 shadow-sm shrink-0 focus:outline-none focus:ring-2 focus:ring-cyan-400 btn-squeeze min-h-[42px]"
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
                              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-200 bg-slate-800/90 hover:bg-slate-700 border border-slate-700 hover:border-cyan-500/40 shrink-0 focus:outline-none focus:ring-2 focus:ring-cyan-400 btn-squeeze min-h-[42px]"
                              aria-label={`Lihat repositori GitHub ${project.title} di tab baru`}
                            >
                              <GitHubIcon className="w-3.5 h-3.5" />
                              <span>Lihat GitHub</span>
                              <ExternalLink className="w-3 h-3 text-slate-400" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal with Spring Enter (#12), Exit Animation (#17), and Shimmer (#2) */}
      {lightbox && (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-navy-950/90 backdrop-blur-md transition-opacity duration-200 ${
            lightboxClosing ? "opacity-0" : "opacity-100"
          }`}
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau gambar ${lightbox.project.title}`}
          onClick={closeLightbox}
        >
          <div
            className={`relative w-full max-w-5xl rounded-2xl bg-navy-900 border border-slate-700 shadow-2xl overflow-hidden ${
              lightboxClosing ? "modal-exit" : "modal-enter"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 sm:px-5 py-3.5 bg-navy-950 border-b border-slate-800 gap-3">
              <div className="min-w-0">
                <span className="text-sm font-bold text-white block truncate">
                  {lightbox.project.title} — {lightboxImages[lightbox.index]?.label}
                </span>
                {lightboxImages.length > 1 && (
                  <span className="text-xs text-slate-400 font-mono">
                    Layar {lightbox.index + 1} dari {lightboxImages.length}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                className="p-2 rounded-lg text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors btn-squeeze min-h-[38px] min-w-[38px] flex items-center justify-center shrink-0"
                aria-label="Tutup pratinjau gambar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-[16/10] max-h-[76dvh] w-full bg-navy-950">
              <ShimmerImage
                key={lightboxImages[lightbox.index].src}
                src={lightboxImages[lightbox.index].src}
                alt={`${lightbox.project.title} - ${lightboxImages[lightbox.index].label}`}
                fill
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-contain"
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
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-navy-950/85 hover:bg-cyan-400 text-white hover:text-navy-950 border border-slate-700 btn-squeeze min-h-[42px] min-w-[42px] flex items-center justify-center"
                    aria-label="Gambar sebelumnya"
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
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-navy-950/85 hover:bg-cyan-400 text-white hover:text-navy-950 border border-slate-700 btn-squeeze min-h-[42px] min-w-[42px] flex items-center justify-center"
                    aria-label="Gambar berikutnya"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
