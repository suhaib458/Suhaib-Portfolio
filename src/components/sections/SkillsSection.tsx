"use client";

import { useState } from "react";
import { Workflow } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { aiPipelineStages, skillGroups } from "@/data/skills";
import { getTranslations } from "@/data/translations";

export function SkillsSection() {
  const { locale } = useLanguage();
  const t = getTranslations(locale);
  const [activeStageId, setActiveStageId] = useState<string>(aiPipelineStages[0].id);

  const activeStage =
    aiPipelineStages.find((s) => s.id === activeStageId) ?? aiPipelineStages[0];

  return (
    <section
      id="skills"
      className="border-b border-[#f6f8ff]/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#55e4e0]">
            {t.skills.index}
          </p>
          <h2 className="font-display text-3xl font-bold leading-tight text-[#f6f8ff] sm:text-4xl lg:text-5xl">
            {t.skills.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#a7b1c5] sm:text-lg">
            {t.skills.subtitle}
          </p>
        </div>

        {/* Interactive AI Workflow Pipeline */}
        <div className="mt-10 rounded-2xl border border-[#f6f8ff]/10 bg-[#0d1220] p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Workflow className="h-4 w-4 text-[#55e4e0]" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-wider text-[#f6f8ff]">
                {t.skills.pipelineTitle}
              </span>
            </div>
            <span className="text-xs text-[#a7b1c5]">
              {t.skills.pipelineHint}
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {aiPipelineStages.map((stage) => {
              const isSelected = stage.id === activeStageId;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveStageId(stage.id)}
                  aria-pressed={isSelected}
                  className={`flex min-h-[84px] flex-col items-start justify-between rounded-xl border p-4 text-start transition-all ${
                    isSelected
                      ? "border-[#55e4e0] bg-[#132033] shadow-[0_0_0_1px_rgba(85,228,224,0.2)]"
                      : "border-[#f6f8ff]/10 bg-[#111827]/70 hover:border-[#a58bff]/50"
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={`font-mono text-xs font-semibold ${
                        isSelected ? "text-[#55e4e0]" : "text-[#a58bff]"
                      }`}
                    >
                      {stage.step}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-current opacity-60" />
                  </div>
                  <span className="mt-2 text-sm font-semibold text-[#f6f8ff]">
                    {stage.title[locale]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex min-w-0 flex-col justify-between gap-3 rounded-xl border border-[#f6f8ff]/10 bg-[#080a12] px-4 py-3.5 sm:flex-row sm:items-center">
            <p className="text-sm text-[#a7b1c5]">
              {activeStage.summary[locale]}
            </p>
            <code
              dir="ltr"
              className="max-w-full shrink-0 break-words font-mono text-xs text-[#55e4e0]"
            >
              {activeStage.codeHint}
            </code>
          </div>
        </div>

        {/* 4 Skill Groups */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {skillGroups.map((group) => {
            const isHighlighted = group.pipelineStageId === activeStageId;
            return (
              <div
                key={group.id}
                className={`flex flex-col justify-between rounded-2xl border p-6 transition-colors ${
                  isHighlighted
                    ? "border-[#55e4e0]/60 bg-[#111827]"
                    : "border-[#f6f8ff]/10 bg-[#0d1220]"
                }`}
              >
                <div>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#a58bff]">
                      {group.note[locale]}
                    </span>
                    {isHighlighted && (
                      <span className="rounded-full bg-[#55e4e0]/15 px-2.5 py-0.5 font-mono text-[10px] text-[#55e4e0]">
                        {activeStage.step}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-[#f6f8ff]">
                    {group.title[locale]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#a7b1c5]">
                    {group.subtitle[locale]}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item.name}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                          isHighlighted
                            ? "border-[#55e4e0]/35 bg-[#55e4e0]/10 text-[#f6f8ff]"
                            : "border-[#f6f8ff]/12 bg-[#111827] text-[#f6f8ff]/90"
                        }`}
                      >
                        {item.label ? item.label[locale] : item.name}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
