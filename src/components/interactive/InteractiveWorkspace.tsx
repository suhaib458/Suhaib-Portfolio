"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslations } from "@/data/translations";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface WorkspaceKey {
  id: string;
  keyLabel: string;
  subLabel: string;
  nodeIndex: number;
  snippet: string;
  description: {
    en: string;
    ar: string;
  };
}

const workspaceKeys: WorkspaceKey[] = [
  {
    id: "ai",
    keyLabel: "AI",
    subLabel: "models",
    nodeIndex: 0,
    snippet: 'gemini.extract({ source: "schedule.pdf", review: true })',
    description: {
      en: "Multimodal parsing & structured prompt workflows",
      ar: "تحليل متعدد الوسائط ومسارات أوامر مهيكلة",
    },
  },
  {
    id: "py",
    keyLabel: "PY",
    subLabel: "data",
    nodeIndex: 1,
    snippet: "df.clean().groupby('feature').pipe(analyze_patterns)",
    description: {
      en: "Python foundations for data analysis & problem solving",
      ar: "أساسيات Python لتحليل البيانات وحل المشكلات",
    },
  },
  {
    id: "next",
    keyLabel: "NEXT",
    subLabel: "ui",
    nodeIndex: 2,
    snippet: '<App dir={locale === "ar" ? "rtl" : "ltr"} pwa />',
    description: {
      en: "Responsive Next.js & TypeScript web applications",
      ar: "تطبيقات ويب متجاوبة بـ Next.js وTypeScript",
    },
  },
  {
    id: "local",
    keyLabel: "DB",
    subLabel: "dexie",
    nodeIndex: 3,
    snippet: "await db.courses.bulkPut(validatedSchedule)",
    description: {
      en: "Local-first IndexedDB & PostgreSQL data persistence",
      ar: "حفظ محلي عبر IndexedDB وقواعد بيانات PostgreSQL",
    },
  },
  {
    id: "flow",
    keyLabel: "n8n",
    subLabel: "agents",
    nodeIndex: 1,
    snippet: "trigger.onEvent -> agent.reason() -> human.approve()",
    description: {
      en: "Automated workflows with human-in-the-loop review",
      ar: "أتمتة سير العمل مع إبقاء المراجعة البشرية",
    },
  },
  {
    id: "rtl",
    keyLabel: "AR/EN",
    subLabel: "ux",
    nodeIndex: 2,
    snippet: 'i18n.switch("ar") // seamless RTL editorial layout',
    description: {
      en: "Bilingual Arabic RTL & English LTR product craft",
      ar: "تصميم وتطوير ثنائي اللغة عربي وإنجليزي بدقة",
    },
  },
];

const graphNodes = [
  { id: "n0", x: 56, y: 54, label: "INPUT" },
  { id: "n1", x: 168, y: 34, label: "AI CORE" },
  { id: "n2", x: 278, y: 72, label: "PRODUCT" },
  { id: "n3", x: 168, y: 108, label: "STORE" },
];

export function InteractiveWorkspace() {
  const { locale } = useLanguage();
  const t = getTranslations(locale);
  const reducedMotion = usePrefersReducedMotion();

  const [activeKeyId, setActiveKeyId] = useState<string>("ai");
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const activeKey =
    workspaceKeys.find((k) => k.id === activeKeyId) ?? workspaceKeys[0];

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-py * 6).toFixed(2)),
      ry: Number((px * 6).toFixed(2)),
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      className="relative rounded-2xl border border-[#f6f8ff]/10 bg-[#0d1220]/90 p-5 shadow-2xl backdrop-blur-md transition-transform duration-300 ease-out sm:p-6"
      style={
        reducedMotion
          ? undefined
          : {
              transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }
      }
    >
      {/* Top window bar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#f6f8ff]/10 pb-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#55e4e0]" />
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#a58bff]" />
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#f6f8ff]/20" />
          <span className="ms-2 truncate font-mono text-[11px] uppercase tracking-wider text-[#a7b1c5]">
            {t.hero.workspaceTitle}
          </span>
        </div>
        <span className="shrink-0 rounded-full border border-[#55e4e0]/30 bg-[#55e4e0]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#55e4e0]">
          v2.0 · LIVE
        </span>
      </div>

      {/* Connected Node Graph */}
      <div className="relative mb-5 overflow-hidden rounded-xl border border-[#f6f8ff]/8 bg-[#080a12]/90 p-3">
        <svg
          viewBox="0 0 336 140"
          className="h-32 w-full sm:h-36"
          role="img"
          aria-label={t.hero.workspaceTitle}
        >
          {/* Connection lines */}
          <g strokeWidth="1.5" fill="none">
            <line
              x1={56}
              y1={54}
              x2={168}
              y2={34}
              stroke={activeKey.nodeIndex === 0 || activeKey.nodeIndex === 1 ? "#55e4e0" : "rgba(246,248,255,0.16)"}
              strokeDasharray={activeKey.nodeIndex === 0 ? "4 3" : undefined}
            />
            <line
              x1={168}
              y1={34}
              x2={278}
              y2={72}
              stroke={activeKey.nodeIndex === 1 || activeKey.nodeIndex === 2 ? "#55e4e0" : "rgba(246,248,255,0.16)"}
            />
            <line
              x1={56}
              y1={54}
              x2={168}
              y2={108}
              stroke={activeKey.nodeIndex === 3 ? "#a58bff" : "rgba(246,248,255,0.14)"}
            />
            <line
              x1={168}
              y1={108}
              x2={278}
              y2={72}
              stroke={activeKey.nodeIndex === 2 || activeKey.nodeIndex === 3 ? "#a58bff" : "rgba(246,248,255,0.14)"}
            />
            <line
              x1={168}
              y1={34}
              x2={168}
              y2={108}
              stroke="rgba(165,139,255,0.28)"
              strokeDasharray="3 3"
            />
          </g>

          {/* Nodes */}
          {graphNodes.map((node, idx) => {
            const isActive = activeKey.nodeIndex === idx;
            return (
              <g
                key={node.id}
                onClick={() => {
                  const target = workspaceKeys.find((k) => k.nodeIndex === idx);
                  if (target) setActiveKeyId(target.id);
                }}
                className="cursor-pointer"
              >
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={isActive ? 22 : 17}
                  fill={isActive ? "rgba(85,228,224,0.14)" : "rgba(17,24,39,0.95)"}
                  stroke={isActive ? "#55e4e0" : idx === 3 ? "#a58bff" : "rgba(246,248,255,0.22)"}
                  strokeWidth={isActive ? 2 : 1.2}
                />
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={4}
                  fill={isActive ? "#55e4e0" : "#a58bff"}
                />
                <text
                  x={node.x}
                  y={node.y + (idx === 1 ? -24 : 30)}
                  textAnchor="middle"
                  fill={isActive ? "#f6f8ff" : "#a7b1c5"}
                  fontSize="9"
                  fontFamily="var(--font-jetbrains), monospace"
                  letterSpacing="0.08em"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Tactile Interactive Keycap Pad */}
      <div
        className="mb-4 grid grid-cols-3 gap-2.5"
        dir="ltr"
        role="group"
        aria-label={t.hero.workspaceTitle}
      >
        {workspaceKeys.map((item) => {
          const isSelected = item.id === activeKey.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveKeyId(item.id)}
              aria-pressed={isSelected}
              className={`group relative flex min-h-[56px] flex-col items-start justify-between rounded-xl border px-3 py-2.5 text-left transition-all duration-150 ${
                isSelected
                  ? "translate-y-[1px] border-[#55e4e0] bg-[#132033] shadow-[0_0_0_1px_rgba(85,228,224,0.25),inset_0_2px_6px_rgba(0,0,0,0.45)]"
                  : "border-[#f6f8ff]/12 bg-[#111827] shadow-[0_4px_0_0_#06080f] hover:-translate-y-0.5 hover:border-[#a58bff]/50 active:translate-y-[2px] active:shadow-none"
              }`}
            >
              <span
                className={`font-mono text-xs font-semibold tracking-wide ${
                  isSelected ? "text-[#55e4e0]" : "text-[#f6f8ff]"
                }`}
              >
                {item.keyLabel}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#a7b1c5]">
                {item.subLabel}
              </span>
            </button>
          );
        })}
      </div>

      {/* Live Code Fragment & Explanation */}
      <div className="min-w-0 rounded-xl border border-[#f6f8ff]/10 bg-[#080a12] p-3.5">
        <div
          dir="ltr"
          className="mb-1.5 max-w-full overflow-x-auto font-mono text-xs text-[#55e4e0]"
        >
          <code className="break-words">{activeKey.snippet}</code>
        </div>
        <p className="text-xs leading-relaxed text-[#a7b1c5]">
          {activeKey.description[locale]}
        </p>
      </div>

      <p className="mt-3 text-center font-mono text-[11px] text-[#a7b1c5]/80">
        {reducedMotion ? t.hero.workspaceStaticNote : t.hero.workspaceHint}
      </p>
    </div>
  );
}
