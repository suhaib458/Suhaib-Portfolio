"use client";

import { useState } from "react";
import type { ProjectVisualKind } from "@/data/types";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface ProjectVisualProps {
  kind: ProjectVisualKind;
  compact?: boolean;
}

export function ProjectVisual({ kind, compact = false }: ProjectVisualProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [hoverOffset, setHoverOffset] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setHoverOffset({ x: nx * 10, y: ny * 10 });
  };

  const resetOffset = () => setHoverOffset({ x: 0, y: 0 });

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={resetOffset}
      aria-hidden="true"
      className={`relative overflow-hidden rounded-xl border border-[#f6f8ff]/10 bg-[#080a12] ${
        compact ? "h-44" : "h-64 sm:h-72"
      }`}
    >
      {/* Ambient grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(rgba(246,248,255,0.16) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />

      {/* Interactive conceptual SVG artwork per project */}
      <div
        className="relative flex h-full w-full items-center justify-center p-4 transition-transform duration-300 ease-out"
        style={
          reducedMotion
            ? undefined
            : {
                transform: `translate3d(${hoverOffset.x}px, ${hoverOffset.y}px, 0)`,
              }
        }
      >
        {kind === "murattab" && (
          <svg viewBox="0 0 360 220" className="h-full w-full max-w-[340px]">
            <rect
              x="16"
              y="14"
              width="328"
              height="192"
              rx="14"
              fill="#0e1422"
              stroke="rgba(85,228,224,0.32)"
            />
            <text
              x="34"
              y="40"
              fill="#55e4e0"
              fontSize="10"
              fontFamily="var(--font-jetbrains), monospace"
            >
              MURATTAB · CONCEPT SCHEDULE FLOW
            </text>
            {/* Schedule rows */}
            <rect x="34" y="54" width="292" height="32" rx="8" fill="#131d31" stroke="rgba(85,228,224,0.35)" />
            <circle cx="52" cy="70" r="5" fill="#55e4e0" />
            <rect x="68" y="65" width="120" height="10" rx="4" fill="#f6f8ff" fillOpacity="0.82" />
            <rect x="248" y="63" width="64" height="14" rx="7" fill="rgba(85,228,224,0.16)" />

            <rect x="34" y="96" width="140" height="44" rx="8" fill="#111827" stroke="rgba(165,139,255,0.35)" />
            <rect x="46" y="108" width="84" height="8" rx="4" fill="#a58bff" fillOpacity="0.8" />
            <rect x="46" y="122" width="104" height="6" rx="3" fill="#a7b1c5" fillOpacity="0.45" />

            <rect x="186" y="96" width="140" height="44" rx="8" fill="#111827" stroke="rgba(246,248,255,0.15)" />
            <rect x="198" y="108" width="76" height="8" rx="4" fill="#f6f8ff" fillOpacity="0.7" />
            <rect x="198" y="122" width="100" height="6" rx="3" fill="#a7b1c5" fillOpacity="0.4" />

            {/* AI import bar */}
            <rect x="34" y="152" width="292" height="34" rx="8" fill="rgba(85,228,224,0.08)" stroke="rgba(85,228,224,0.28)" strokeDasharray="4 3" />
            <text
              x="180"
              y="173"
              textAnchor="middle"
              fill="#a7b1c5"
              fontSize="10"
              fontFamily="var(--font-jetbrains), monospace"
            >
              PDF / Image -&gt; Gemini Parse -&gt; Review -&gt; IndexedDB
            </text>
          </svg>
        )}

        {kind === "finx" && (
          <svg viewBox="0 0 360 220" className="h-full w-full max-w-[340px]">
            <rect
              x="16"
              y="14"
              width="328"
              height="192"
              rx="14"
              fill="#0e1422"
              stroke="rgba(165,139,255,0.35)"
            />
            <text
              x="34"
              y="40"
              fill="#a58bff"
              fontSize="10"
              fontFamily="var(--font-jetbrains), monospace"
            >
              FINX · FINANCIAL &amp; CAREER CONCEPT
            </text>
            {/* Conceptual curve */}
            <path
              d="M 38 148 C 85 144, 110 92, 162 104 C 210 115, 245 62, 318 58"
              fill="none"
              stroke="#55e4e0"
              strokeWidth="2.5"
            />
            <path
              d="M 38 164 C 95 162, 140 128, 194 134 C 242 138, 278 102, 318 96"
              fill="none"
              stroke="#a58bff"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
            <circle cx="162" cy="104" r="5" fill="#55e4e0" />
            <circle cx="318" cy="58" r="5" fill="#55e4e0" />
            <rect x="34" y="168" width="90" height="22" rx="6" fill="#131d31" />
            <rect x="134" y="168" width="90" height="22" rx="6" fill="#131d31" />
            <rect x="234" y="168" width="90" height="22" rx="6" fill="rgba(165,139,255,0.16)" />
            <text x="79" y="182" textAnchor="middle" fill="#a7b1c5" fontSize="9" fontFamily="var(--font-jetbrains), monospace">
              STATEMENT
            </text>
            <text x="179" y="182" textAnchor="middle" fill="#a7b1c5" fontSize="9" fontFamily="var(--font-jetbrains), monospace">
              PLANNING
            </text>
            <text x="279" y="182" textAnchor="middle" fill="#a58bff" fontSize="9" fontFamily="var(--font-jetbrains), monospace">
              PHASE 2/3
            </text>
          </svg>
        )}

        {kind === "athar" && (
          <svg viewBox="0 0 320 170" className="h-full w-full max-w-[300px]">
            <g stroke="rgba(85,228,224,0.35)" strokeWidth="1.5">
              <line x1="70" y1="85" x2="160" y2="42" />
              <line x1="70" y1="85" x2="160" y2="128" />
              <line x1="160" y1="42" x2="250" y2="85" />
              <line x1="160" y1="128" x2="250" y2="85" />
            </g>
            <circle cx="70" cy="85" r="24" fill="#111827" stroke="#55e4e0" strokeWidth="1.8" />
            <circle cx="160" cy="42" r="20" fill="#111827" stroke="#a58bff" strokeWidth="1.5" />
            <circle cx="160" cy="128" r="20" fill="#111827" stroke="rgba(246,248,255,0.3)" strokeWidth="1.5" />
            <circle cx="250" cy="85" r="24" fill="#111827" stroke="#55e4e0" strokeWidth="1.5" />
            <text x="70" y="88" textAnchor="middle" fill="#55e4e0" fontSize="9" fontFamily="var(--font-jetbrains), monospace">TEXT</text>
            <text x="160" y="45" textAnchor="middle" fill="#a58bff" fontSize="8" fontFamily="var(--font-jetbrains), monospace">GRAPH</text>
            <text x="160" y="131" textAnchor="middle" fill="#a7b1c5" fontSize="8" fontFamily="var(--font-jetbrains), monospace">RULES</text>
            <text x="250" y="88" textAnchor="middle" fill="#f6f8ff" fontSize="8" fontFamily="var(--font-jetbrains), monospace">BRIEF</text>
          </svg>
        )}

        {kind === "finx-marketing" && (
          <svg viewBox="0 0 320 170" className="h-full w-full max-w-[300px]">
            <rect x="26" y="24" width="268" height="122" rx="12" fill="#0e1422" stroke="rgba(165,139,255,0.35)" />
            <rect x="44" y="44" width="110" height="14" rx="4" fill="#a58bff" fillOpacity="0.65" />
            <rect x="44" y="68" width="232" height="24" rx="6" fill="#111827" stroke="rgba(85,228,224,0.3)" />
            <rect x="44" y="102" width="72" height="26" rx="6" fill="rgba(85,228,224,0.14)" />
            <rect x="124" y="102" width="72" height="26" rx="6" fill="#111827" />
            <rect x="204" y="102" width="72" height="26" rx="6" fill="rgba(165,139,255,0.16)" />
          </svg>
        )}

        {kind === "mb-barber" && (
          <svg viewBox="0 0 320 170" className="h-full w-full max-w-[300px]">
            <rect x="34" y="22" width="252" height="126" rx="12" fill="#0e1422" stroke="rgba(85,228,224,0.3)" />
            <text x="52" y="46" fill="#55e4e0" fontSize="9" fontFamily="var(--font-jetbrains), monospace">
              /ar &lt;-&gt; /en · BOOKING SLOTS
            </text>
            <rect x="52" y="62" width="64" height="26" rx="6" fill="rgba(85,228,224,0.18)" stroke="#55e4e0" />
            <rect x="126" y="62" width="64" height="26" rx="6" fill="#111827" stroke="rgba(246,248,255,0.18)" />
            <rect x="200" y="62" width="64" height="26" rx="6" fill="#111827" stroke="rgba(246,248,255,0.18)" />
            <rect x="52" y="98" width="212" height="32" rx="8" fill="#111827" stroke="rgba(165,139,255,0.35)" />
          </svg>
        )}

        {(kind === "ranosh" || kind === "joudeh" || kind === "baccouch") && (
          <svg viewBox="0 0 320 170" className="h-full w-full max-w-[300px]">
            <rect x="24" y="20" width="272" height="130" rx="12" fill="#0e1422" stroke="rgba(246,248,255,0.18)" />
            <rect x="42" y="40" width="70" height="90" rx="8" fill="#131d31" stroke="rgba(85,228,224,0.35)" />
            <rect x="125" y="40" width="70" height="90" rx="8" fill="#111827" stroke="rgba(165,139,255,0.35)" />
            <rect x="208" y="40" width="70" height="90" rx="8" fill="#111827" stroke="rgba(246,248,255,0.16)" />
            <circle cx="77" cy="70" r="14" fill="rgba(85,228,224,0.22)" />
            <circle cx="160" cy="70" r="14" fill="rgba(165,139,255,0.22)" />
            <circle cx="243" cy="70" r="14" fill="rgba(246,248,255,0.12)" />
          </svg>
        )}
      </div>
    </div>
  );
}
