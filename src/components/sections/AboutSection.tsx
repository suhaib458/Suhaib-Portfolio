"use client";

import { MapPin, GraduationCap, Cpu } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { profile } from "@/data/profile";
import { getTranslations } from "@/data/translations";
import { CodePortraitReveal } from "@/components/interactive/CodePortraitReveal";

export function AboutSection() {
  const { locale } = useLanguage();
  const t = getTranslations(locale);

  return (
    <section
      id="about"
      className="border-b border-[#f6f8ff]/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Copy */}
          <div className="min-w-0 lg:col-span-7">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#55e4e0]">
              {t.about.index}
            </p>
            <h2 className="font-display text-3xl font-bold leading-tight text-[#f6f8ff] sm:text-4xl lg:text-5xl">
              {t.about.heading}
            </h2>

            <div className="mt-7 space-y-5 text-base leading-relaxed text-[#a7b1c5] sm:text-lg sm:leading-8">
              {profile.aboutParagraphs[locale].map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Technical Annotations */}
            <div className="mt-9 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-[#f6f8ff]/10 bg-[#111827]/70 p-4">
                <div className="mb-2 flex items-center gap-2 text-[#55e4e0]">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  <span className="font-mono text-[11px] uppercase tracking-wider">
                    {t.about.universityLabel}
                  </span>
                </div>
                <p className="text-sm font-medium text-[#f6f8ff]">
                  {profile.university[locale]}
                </p>
              </div>

              <div className="rounded-xl border border-[#f6f8ff]/10 bg-[#111827]/70 p-4">
                <div className="mb-2 flex items-center gap-2 text-[#a58bff]">
                  <Cpu className="h-4 w-4" aria-hidden="true" />
                  <span className="font-mono text-[11px] uppercase tracking-wider">
                    {t.about.standingLabel}
                  </span>
                </div>
                <p className="text-sm font-medium text-[#f6f8ff]">
                  {profile.academicYear[locale]}
                </p>
              </div>

              <div className="rounded-xl border border-[#f6f8ff]/10 bg-[#111827]/70 p-4">
                <div className="mb-2 flex items-center gap-2 text-[#55e4e0]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span className="font-mono text-[11px] uppercase tracking-wider">
                    {t.about.locationLabel}
                  </span>
                </div>
                <p className="text-sm font-medium text-[#f6f8ff]">
                  {profile.country[locale]}
                </p>
              </div>
            </div>
          </div>

          {/* Code-Formed Portrait Reveal */}
          <div className="min-w-0 lg:col-span-5">
            <CodePortraitReveal />
          </div>
        </div>
      </div>
    </section>
  );
}
