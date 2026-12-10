"use client";

import { useState } from "react";
import {
  Award,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Info,
  Lock,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { certificateCategories, certificates } from "@/data/certificates";
import type { CertificateCategory } from "@/data/types";
import { getTranslations } from "@/data/translations";

export function CertificatesSection() {
  const { locale } = useLanguage();
  const t = getTranslations(locale);

  const [activeCategory, setActiveCategory] = useState<
    "all" | CertificateCategory
  >("all");
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const filtered =
    activeCategory === "all"
      ? certificates
      : certificates.filter((c) => c.category === activeCategory);

  return (
    <section
      id="certificates"
      className="border-b border-[#f6f8ff]/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#55e4e0]">
            {t.certificates.index}
          </p>
          <h2 className="font-display text-3xl font-bold leading-tight text-[#f6f8ff] sm:text-4xl lg:text-5xl">
            {t.certificates.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#a7b1c5] sm:text-lg">
            {t.certificates.subtitle}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={
            locale === "ar"
              ? "تصفية الشهادات حسب التخصص"
              : "Filter credentials by category"
          }
          className="mt-8 flex flex-wrap gap-2"
        >
          {certificateCategories.map((cat) => {
            const isActive = cat.id === activeCategory;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={`min-h-[40px] rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors ${
                  isActive
                    ? "border-[#55e4e0] bg-[#55e4e0] font-semibold text-[#080a12]"
                    : "border-[#f6f8ff]/12 bg-[#111827] text-[#a7b1c5] hover:border-[#a58bff]/50 hover:text-[#f6f8ff]"
                }`}
              >
                {cat.label[locale]}
              </button>
            );
          })}
        </div>

        {/* 16 Credentials Grid */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((cert) => {
            const isExpanded = expandedId === cert.id;
            const isPubliclyVerified =
              cert.verificationStatus === "publicly-verified";
            const requiresLogin = cert.verificationStatus === "requires-login";

            return (
              <article
                key={cert.id}
                className="group flex flex-col justify-between rounded-2xl border border-[#f6f8ff]/10 bg-[#0d1220] p-5 transition-colors hover:border-[#55e4e0]/40"
              >
                <div>
                  {/* Badge / Certificate Preview or Authentic Issuer Placeholder */}
                  <div className="relative mb-4 flex h-44 items-center justify-center overflow-hidden rounded-xl border border-[#f6f8ff]/8 bg-[#080a12] p-3">
                    {cert.imagePath ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={cert.imagePath}
                        alt={cert.imageAlt[locale]}
                        loading="lazy"
                        className="max-h-full max-w-full rounded-lg object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center rounded-lg border border-dashed border-[#a58bff]/35 bg-[#111827]/70 px-4 text-center">
                        <Award
                          className="mb-2 h-8 w-8 text-[#a58bff]"
                          aria-hidden="true"
                        />
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[#55e4e0]">
                          {cert.issuer}
                        </span>
                        <span className="mt-1 text-xs font-medium text-[#f6f8ff]/90">
                          {t.certificates.typeLabels[cert.type]}
                        </span>
                        <span className="mt-1 font-mono text-[10px] text-[#a7b1c5]">
                          {t.certificates.noArtwork}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Issuer & Credential Type */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#55e4e0]">
                      {cert.issuer}
                    </span>
                    <span className="rounded-md border border-[#f6f8ff]/12 bg-[#111827] px-2 py-0.5 text-[11px] text-[#a7b1c5]">
                      {t.certificates.typeLabels[cert.type]}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="mt-2 text-base font-bold leading-snug text-[#f6f8ff]">
                    {cert.title}
                  </h3>

                  {/* Dates */}
                  <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-[#a7b1c5]">
                    <span>
                      {cert.issueDate
                        ? `${t.certificates.issued}: ${cert.issueDate}`
                        : t.certificates.dateNotProvided}
                    </span>
                    {cert.expiryDate && (
                      <span className="text-[#a58bff]">
                        {t.certificates.expires}: {cert.expiryDate}
                      </span>
                    )}
                  </div>

                  {/* Verification indicator */}
                  <div className="mt-3 flex items-center gap-1.5 text-xs">
                    {isPubliclyVerified ? (
                      <CheckCircle2
                        className="h-3.5 w-3.5 shrink-0 text-[#55e4e0]"
                        aria-hidden="true"
                      />
                    ) : requiresLogin ? (
                      <Lock
                        className="h-3.5 w-3.5 shrink-0 text-[#a58bff]"
                        aria-hidden="true"
                      />
                    ) : (
                      <Info
                        className="h-3.5 w-3.5 shrink-0 text-[#a7b1c5]"
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className={
                        isPubliclyVerified
                          ? "text-[#55e4e0]"
                          : requiresLogin
                            ? "text-[#a58bff]"
                            : "text-[#a7b1c5]"
                      }
                    >
                      {t.certificates.verificationLabels[cert.verificationStatus]}
                    </span>
                  </div>
                </div>

                {/* Expandable Details + External Link */}
                <div className="mt-4 border-t border-[#f6f8ff]/10 pt-3.5">
                  {isExpanded && (
                    <div className="mb-3 space-y-1.5 rounded-lg border border-[#f6f8ff]/10 bg-[#111827] p-3 text-xs text-[#a7b1c5]">
                      <p>{cert.verificationNote[locale]}</p>
                      {cert.credentialId && (
                        <p dir="ltr" className="break-all font-mono text-[11px] text-[#f6f8ff]/85">
                          {t.certificates.credentialId}: {cert.credentialId}
                        </p>
                      )}
                    </div>
                  )}

                  <div className="flex items-center gap-2">
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${t.certificates.viewCredential}: ${cert.title} (${cert.issuer})`}
                      className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#55e4e0]/35 bg-[#55e4e0]/10 px-3 py-2 text-xs font-semibold text-[#55e4e0] transition-colors hover:bg-[#55e4e0] hover:text-[#080a12]"
                    >
                      <span>{t.certificates.viewCredential}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() =>
                        setExpandedId(isExpanded ? null : cert.id)
                      }
                      aria-expanded={isExpanded}
                      aria-label={
                        locale === "ar"
                          ? `تفاصيل ${cert.title}`
                          : `Details for ${cert.title}`
                      }
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#f6f8ff]/12 bg-[#111827] text-[#a7b1c5] transition-colors hover:border-[#a58bff] hover:text-[#f6f8ff]"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
