"use client";

import {
  ArrowRight,
  Layers,
  Layout,
  Palette,
  PenTool,
  Presentation,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { services } from "@/data/services";
import type { ServiceEntry } from "@/data/types";
import { getTranslations } from "@/data/translations";

interface ServicesSectionProps {
  onInquireService?: (serviceTitle: string) => void;
}

const iconMap: Record<ServiceEntry["icon"], React.ComponentType<{ className?: string }>> = {
  layout: Layout,
  layers: Layers,
  sparkles: Sparkles,
  palette: Palette,
  presentation: Presentation,
  pentool: PenTool,
};

export function ServicesSection({ onInquireService }: ServicesSectionProps) {
  const { locale } = useLanguage();
  const t = getTranslations(locale);

  const visibleServices = services.filter((s) => s.visible);

  return (
    <section id="services" className="editorial-section border-b border-[#4b2028]/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#8f001a]">
            {t.services.index}
          </p>
          <h2 className="font-display text-3xl font-bold leading-tight text-[#4b2028] sm:text-4xl lg:text-5xl">
            {t.services.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#72575a] sm:text-lg">
            {t.services.subtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleServices.map((service) => {
            const Icon = iconMap[service.icon];
            const titleText = service.title[locale];

            return (
              <article
                key={service.id}
                className="flex flex-col justify-between rounded-2xl border border-[#4b2028]/10 bg-[#e9e1cb] p-6 transition-colors hover:border-[#a35d64]/45"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#8f001a]/30 bg-[#8f001a]/10 text-[#8f001a]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] text-[#a35d64]">
                      {service.focusTag[locale]}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#4b2028]">
                    {titleText}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#72575a]">
                    {service.description[locale]}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#4b2028]/10 pt-4">
                  <a
                    href="#contact"
                    onClick={() => onInquireService?.(titleText)}
                    className="inline-flex min-h-[40px] items-center gap-2 text-xs font-semibold text-[#8f001a] transition-colors hover:text-[#690013]"
                  >
                    <span>{t.services.inquireBtn}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 rtl:rotate-180"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
