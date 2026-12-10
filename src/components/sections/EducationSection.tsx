"use client";

import { useState } from "react";
import { Award, GraduationCap } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { profile } from "@/data/profile";
import { getTranslations } from "@/data/translations";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function EducationSection() {
  const { locale } = useLanguage();
  const t = getTranslations(locale);
  const reducedMotion = usePrefersReducedMotion();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section id="education" className="editorial-section border-b border-[#4b2028]/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#8f001a]">
            {t.education.index}
          </p>
          <h2 className="font-display text-3xl font-bold leading-tight text-[#4b2028] sm:text-4xl lg:text-5xl">
            {t.education.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#72575a] sm:text-lg">
            {t.education.subtitle}
          </p>
        </div>

        {/* Layered Interactive Timeline Cards */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {profile.educationTimeline.map((entry) => {
            const isEducation = entry.kind === "education";
            const isHovered = hoveredId === entry.id;

            return (
              <div
                key={entry.id}
                onPointerEnter={() => !reducedMotion && setHoveredId(entry.id)}
                onPointerLeave={() => setHoveredId(null)}
                className="relative"
              >
                {/* Layered backing sheet */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 rounded-2xl border transition-transform duration-300 ${
                    isEducation
                      ? "border-[#8f001a]/25 bg-[#8f001a]/5"
                      : "border-[#a35d64]/25 bg-[#a35d64]/5"
                  } ${
                    isHovered && !reducedMotion
                      ? "translate-x-2 translate-y-2"
                      : "translate-x-1.5 translate-y-1.5"
                  }`}
                />

                <article
                  className={`relative flex h-full flex-col justify-between rounded-2xl border border-[#4b2028]/12 bg-[#e9e1cb] p-6 transition-transform duration-300 sm:p-8 ${
                    isHovered && !reducedMotion ? "-translate-y-0.5" : ""
                  }`}
                >
                  <div>
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                      <span
                        className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs font-medium ${
                          isEducation
                            ? "border-[#8f001a]/35 bg-[#8f001a]/12 text-[#8f001a]"
                            : "border-[#a35d64]/35 bg-[#a35d64]/12 text-[#a35d64]"
                        }`}
                      >
                        {isEducation ? (
                          <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <Award className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        <span>
                          {isEducation
                            ? t.education.educationBadge
                            : t.education.leadershipBadge}
                        </span>
                      </span>

                      <span className="font-mono text-xs text-[#72575a]">
                        {entry.period[locale]}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-bold text-[#4b2028]">
                      {entry.institution[locale]}
                    </h3>
                    <p className="mt-1.5 text-base font-semibold text-[#8f001a]">
                      {entry.title[locale]}
                    </p>
                    <p className="mt-1 font-mono text-xs text-[#a35d64]">
                      {entry.status[locale]}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-[#4b2028]/10 pt-5">
                      {entry.highlights[locale].map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#72575a]"
                        >
                          <span
                            aria-hidden="true"
                            className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                              isEducation ? "bg-[#8f001a]" : "bg-[#a35d64]"
                            }`}
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
