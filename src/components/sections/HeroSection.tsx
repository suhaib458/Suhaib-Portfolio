"use client";

import { ArrowDownRight, Download, Mail, Terminal } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { profile } from "@/data/profile";
import { getTranslations } from "@/data/translations";
import { DotMatrixBackdrop } from "@/components/interactive/DotMatrixBackdrop";
import { InteractiveWorkspace } from "@/components/interactive/InteractiveWorkspace";

export function HeroSection() {
  const { locale } = useLanguage();
  const t = getTranslations(locale);
  const nameLines = profile.heroNameLines[locale];

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-[#f6f8ff]/10 bg-editorial-grid py-14 sm:py-20 lg:py-24"
    >
      <DotMatrixBackdrop />

      {/* Subtle atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 start-1/4 h-72 w-72 rounded-full bg-[#55e4e0]/10 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 end-1/4 h-72 w-72 rounded-full bg-[#a58bff]/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Editorial index + metadata bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#55e4e0]/30 bg-[#111827]/80 px-3.5 py-1.5 backdrop-blur">
            <Terminal className="h-3.5 w-3.5 text-[#55e4e0]" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#55e4e0]">
              {t.hero.index}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#a7b1c5]">
            <span className="rounded-md border border-[#f6f8ff]/10 bg-[#111827]/70 px-2.5 py-1">
              {profile.university[locale]}
            </span>
            <span className="rounded-md border border-[#a58bff]/30 bg-[#a58bff]/10 px-2.5 py-1 text-[#a58bff]">
              {profile.country[locale]}
            </span>
          </div>
        </div>

        {/* Oversized Editorial Nameplate */}
        <div className="mb-10 lg:mb-14">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.22em] text-[#a58bff] sm:text-sm">
            {profile.role[locale]} · {profile.academicYear[locale]}
          </p>

          <h1 className="font-display text-[clamp(2.55rem,9.2vw,6.75rem)] font-extrabold leading-[0.95] tracking-tight text-[#f6f8ff]">
            <span className="block">{nameLines[0]}</span>
            <span className="text-accent-gradient block">{nameLines[1]}</span>
          </h1>
        </div>

        {/* Asymmetric Editorial Split: Intro + Interactive AI Workspace */}
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-6">
            <p className="max-w-xl text-base leading-relaxed text-[#a7b1c5] sm:text-lg sm:leading-8">
              {profile.heroIntro[locale]}
            </p>

            {/* Primary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#55e4e0] px-6 py-3 text-sm font-semibold text-[#080a12] transition-colors hover:bg-[#7ef1ed]"
              >
                <span>{t.hero.exploreProjects}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-[#f6f8ff]/18 bg-[#111827]/85 px-6 py-3 text-sm font-semibold text-[#f6f8ff] transition-colors hover:border-[#a58bff] hover:text-[#a58bff]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{t.hero.contactMe}</span>
              </a>

              {profile.cv.approved && profile.cv.path && (
                <a
                  href={profile.cv.path}
                  download
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-[#55e4e0]/35 px-5 py-3 text-sm font-medium text-[#55e4e0] transition-colors hover:bg-[#55e4e0]/10"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{t.hero.downloadCv}</span>
                </a>
              )}
            </div>

            {/* Subtle factual spec strip */}
            <dl className="mt-10 grid grid-cols-1 gap-4 border-t border-[#f6f8ff]/10 pt-6 sm:grid-cols-3">
              <div className="min-w-0">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[#a7b1c5]">
                  {t.about.standingLabel}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[#f6f8ff]">
                  {profile.academicYearShort[locale]}
                </dd>
              </div>
              <div className="min-w-0">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[#a7b1c5]">
                  {t.about.focusLabel}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[#f6f8ff]">
                  {t.about.focusValue}
                </dd>
              </div>
              <div className="min-w-0">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[#a7b1c5]">
                  {t.about.locationLabel}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[#f6f8ff]">
                  {profile.country[locale]}
                </dd>
              </div>
            </dl>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <InteractiveWorkspace />
          </div>
        </div>
      </div>
    </section>
  );
}
