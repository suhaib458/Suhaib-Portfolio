"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const signalChannels = [
  { id: "project", label: { en: "Project Build", ar: "بناء مشروع" }, x: 64, y: 46 },
  { id: "intern", label: { en: "Internship", ar: "تدريب مهني" }, x: 256, y: 46 },
  { id: "collab", label: { en: "AI Research", ar: "تعاون ذكاء اصطناعي" }, x: 160, y: 146 },
];

export function SignalVisual() {
  const { locale } = useLanguage();
  const reducedMotion = usePrefersReducedMotion();
  const [activeChannel, setActiveChannel] = useState<string>("project");

  return (
    <div className="rounded-2xl border border-[#f6f8ff]/10 bg-[#0d1220] p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-wider text-[#55e4e0]">
          {locale === "ar" ? "قناة الإرسال" : "SIGNAL ROUTER"}
        </span>
        <span className="font-mono text-[11px] text-[#a7b1c5]">
          AMMAN / TAFILA · JO
        </span>
      </div>

      <svg
        viewBox="0 0 320 176"
        className="w-full"
        role="img"
        aria-label={
          locale === "ar"
            ? "مخطط تفاعلي لمسار التواصل"
            : "Interactive communication signal diagram"
        }
      >
        {/* Outer rings */}
        <circle
          cx="160"
          cy="86"
          r="58"
          fill="none"
          stroke="rgba(85,228,224,0.14)"
          strokeDasharray="4 4"
        />
        <circle
          cx="160"
          cy="86"
          r="34"
          fill="rgba(85,228,224,0.06)"
          stroke="rgba(165,139,255,0.28)"
        />

        {/* Connections */}
        {signalChannels.map((ch) => {
          const isActive = ch.id === activeChannel;
          return (
            <line
              key={`line-${ch.id}`}
              x1="160"
              y1="86"
              x2={ch.x}
              y2={ch.y}
              stroke={isActive ? "#55e4e0" : "rgba(246,248,255,0.18)"}
              strokeWidth={isActive ? 2 : 1.2}
              strokeDasharray={isActive && !reducedMotion ? "5 3" : undefined}
            />
          );
        })}

        {/* Hub */}
        <circle cx="160" cy="86" r="14" fill="#111827" stroke="#55e4e0" strokeWidth="2" />
        <text
          x="160"
          y="90"
          textAnchor="middle"
          fill="#f6f8ff"
          fontSize="10"
          fontFamily="var(--font-jetbrains), monospace"
          fontWeight="600"
        >
          SA
        </text>

        {/* Channel Nodes */}
        {signalChannels.map((ch) => {
          const isActive = ch.id === activeChannel;
          return (
            <g
              key={ch.id}
              onClick={() => setActiveChannel(ch.id)}
              className="cursor-pointer"
            >
              <circle
                cx={ch.x}
                cy={ch.y}
                r={isActive ? 11 : 8}
                fill={isActive ? "#55e4e0" : "#111827"}
                stroke={isActive ? "#55e4e0" : "#a58bff"}
                strokeWidth="1.5"
              />
              <text
                x={ch.x}
                y={ch.y === 146 ? 168 : 24}
                textAnchor="middle"
                fill={isActive ? "#55e4e0" : "#a7b1c5"}
                fontSize="10"
                fontFamily="var(--font-sans), sans-serif"
              >
                {ch.label[locale]}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
