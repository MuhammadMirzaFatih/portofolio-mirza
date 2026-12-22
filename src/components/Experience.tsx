"use client";

import React from "react";
import {
  Calendar,
  MapPin,
  Sparkles,
  CheckCircle2,
  Award
} from "lucide-react";
import { experiencesData, certificationsData } from "@/data/experience";

export default function Experience() {
  return (
    <section id="pengalaman" className="py-20 sm:py-28 relative">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-purple-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Jejak Pengalaman</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Pengalaman &amp; Sertifikasi
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Rekam jejak magang, studi independen, asistensi pengajaran, dan sertifikasi yang mendukung kesiapan kerja di bidang UI/UX Design.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative border-l-2 border-slate-800 ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-10 mb-20">
          {experiencesData.map((exp) => {
            const isCyan = exp.accentColor === "cyan";

            return (
              <div key={exp.id} className="relative group">
                {/* Timeline Dot Marker */}
                <div
                  className={`absolute -left-[31px] sm:-left-[47px] top-1.5 w-6 h-6 rounded-full bg-navy-950 border-2 flex items-center justify-center transition-transform group-hover:scale-125 duration-300 ${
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
                <div className="rounded-2xl bg-navy-900/80 border border-slate-800 hover:border-slate-700 p-6 sm:p-8 transition-all duration-300 hover:shadow-xl">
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
                      <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">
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
                  <p className="text-slate-300 text-sm leading-relaxed mb-5 font-normal">
                    {exp.description}
                  </p>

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
            );
          })}
        </div>

        {/* Sertifikasi */}
        <div>
          <div className="text-center mb-8">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Sertifikasi &amp; Pencapaian
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {certificationsData.map((cert) => (
              <div
                key={cert.title}
                className="p-5 rounded-2xl bg-navy-900/70 border border-slate-800 hover:border-amber-500/30 transition-all flex items-start gap-3.5"
              >
                <div className="p-2.5 rounded-xl bg-amber-950/60 border border-amber-500/30 text-amber-400 shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white leading-snug mb-1">
                    {cert.title}
                  </h4>
                  <p className="text-xs text-slate-400">{cert.issuer}</p>
                  {cert.period && (
                    <span className="inline-block mt-1.5 text-[11px] font-mono text-amber-300">
                      {cert.period}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
