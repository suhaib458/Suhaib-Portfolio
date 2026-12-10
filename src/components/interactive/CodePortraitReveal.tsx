"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Eye, EyeOff, RotateCcw, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { profile } from "@/data/profile";
import { getTranslations } from "@/data/translations";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type RevealPhase = "idle" | "assembling" | "revealed";

interface CodeParticle {
  sx: number;
  sy: number;
  tx: number;
  ty: number;
  char: string;
  color: string;
  size: number;
  delay: number;
}

const CODE_CHARS = [
  "0",
  "1",
  "{",
  "}",
  "<",
  ">",
  "=",
  "+",
  "/",
  "*",
  ";",
  "λ",
  "Σ",
  "AI",
  "py",
  "ts",
];

export function CodePortraitReveal() {
  const { locale } = useLanguage();
  const t = getTranslations(locale);
  const reducedMotion = usePrefersReducedMotion();

  const [phase, setPhase] = useState<RevealPhase>("idle");
  const [canvasFailed, setCanvasFailed] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number>(0);

  const stopAnimation = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
  }, []);

  useEffect(() => {
    return () => stopAnimation();
  }, [stopAnimation]);

  const runParticleAssembly = useCallback(() => {
    if (reducedMotion) {
      setPhase("revealed");
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) {
      setCanvasFailed(true);
      setPhase("revealed");
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      setCanvasFailed(true);
      setPhase("revealed");
      return;
    }

    stopAnimation();
    setPhase("assembling");

    const rect = canvas.getBoundingClientRect();
    const width = Math.max(260, Math.floor(rect.width));
    const height = Math.max(325, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const img = new window.Image();
    img.src = profile.portrait.src;

    img.onload = () => {
      try {
        const offscreen = document.createElement("canvas");
        offscreen.width = width;
        offscreen.height = height;
        const offCtx = offscreen.getContext("2d");
        if (!offCtx) {
          setPhase("revealed");
          return;
        }

        // Match the exact cover framing of the final <img> element:
        // object-cover with focal point around x=54%, y=18%
        const imgAspect = img.naturalWidth / img.naturalHeight;
        const boxAspect = width / height;
        let drawW = width;
        let drawH = height;
        let offsetX = 0;
        let offsetY = 0;

        if (imgAspect > boxAspect) {
          drawH = height;
          drawW = height * imgAspect;
          offsetX = (width - drawW) * 0.54;
        } else {
          drawW = width;
          drawH = width / imgAspect;
          offsetY = (height - drawH) * 0.18;
        }

        offCtx.drawImage(img, offsetX, offsetY, drawW, drawH);
        const imageData = offCtx.getImageData(0, 0, width, height).data;

        const particles: CodeParticle[] = [];
        const step = width < 320 ? 7 : 6;

        for (let y = 4; y < height - 4; y += step) {
          for (let x = 4; x < width - 4; x += step) {
            const idx = (y * width + x) * 4;
            const r = imageData[idx];
            const g = imageData[idx + 1];
            const b = imageData[idx + 2];
            const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

            // Sample pixels along features, highlights, and subject silhouette
            const rightIdx = (y * width + Math.min(width - 1, x + 2)) * 4;
            const edge =
              Math.abs(r - imageData[rightIdx]) +
              Math.abs(g - imageData[rightIdx + 1]) +
              Math.abs(b - imageData[rightIdx + 2]);

            const isSubjectRegion = x > width * 0.16 && x < width * 0.88 && y > height * 0.06;
            if ((lum > 0.17 || edge > 34) && (isSubjectRegion || lum > 0.42)) {
              const angle = Math.random() * Math.PI * 2;
              const dist = 90 + Math.random() * 190;
              const tint =
                edge > 55
                  ? "#8f001a"
                  : lum > 0.58
                    ? `rgba(${r}, ${g}, ${b}, 0.95)`
                    : Math.random() > 0.65
                      ? "#a35d64"
                      : `rgba(${Math.min(255, r + 40)}, ${Math.min(255, g + 55)}, ${Math.min(255, b + 70)}, 0.9)`;

              particles.push({
                sx: x + Math.cos(angle) * dist,
                sy: y + Math.sin(angle) * dist,
                tx: x,
                ty: y,
                char: CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)],
                color: tint,
                size: step <= 6 ? 7.5 : 8,
                delay: Math.random() * 0.22,
              });
            }
          }
        }

        const startTime = performance.now();
        const duration = 1550;

        const animate = (now: number) => {
          const rawT = Math.min(1, (now - startTime) / duration);
          ctx.clearRect(0, 0, width, height);

          // Subtle background grid pulse
          ctx.fillStyle = "rgba(230, 221, 194, 0.92)";
          ctx.fillRect(0, 0, width, height);

          ctx.textAlign = "center";
          ctx.textBaseline = "middle";

          for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            const localT = Math.max(0, Math.min(1, (rawT - p.delay) / (1 - p.delay)));
            // Smooth cubic easeOut
            const ease = 1 - Math.pow(1 - localT, 3);
            const x = p.sx + (p.tx - p.sx) * ease;
            const y = p.sy + (p.ty - p.sy) * ease;

            ctx.font = `500 ${p.size}px var(--font-jetbrains), monospace`;
            ctx.globalAlpha = 0.2 + ease * 0.8;
            ctx.fillStyle = p.color;
            ctx.fillText(p.char, x, y);
          }

          ctx.globalAlpha = 1;

          if (rawT < 1) {
            rafRef.current = requestAnimationFrame(animate);
          } else {
            // Brief crisp hold on assembled code portrait before crossfading to original photo
            setTimeout(() => {
              setPhase("revealed");
            }, 220);
          }
        };

        rafRef.current = requestAnimationFrame(animate);
      } catch {
        setCanvasFailed(true);
        setPhase("revealed");
      }
    };

    img.onerror = () => {
      setCanvasFailed(true);
      setPhase("revealed");
    };
  }, [reducedMotion, stopAnimation]);

  const handleHide = () => {
    stopAnimation();
    setPhase("idle");
  };

  return (
    <div className="relative mx-auto w-full max-w-[380px]">
      <div className="relative overflow-hidden rounded-2xl border border-[#4b2028]/12 bg-[#e9e1cb] shadow-2xl">
        {/* Top telemetry header */}
        <div className="flex items-center justify-between border-b border-[#4b2028]/10 px-4 py-3">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#8f001a]">
            {t.about.portraitBadge}
          </span>
          <span className="font-mono text-[11px] text-[#72575a]">
            {phase === "revealed" ? "PORTRAIT REVEALED" : phase === "assembling" ? "COMPILING..." : "AWAITING INPUT"}
          </span>
        </div>

        {/* Portrait Frame */}
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#e6ddc2]">
          {/* Idle / Encrypted Code Matrix Preview */}
          <div
            aria-hidden={phase === "revealed"}
            className={`absolute inset-0 flex flex-col items-center justify-center p-6 text-center transition-opacity duration-500 ${
              phase === "idle" ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            {/* Decorative code silhouette */}
            <div
              className="pointer-events-none absolute inset-0 opacity-35"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 52% 34%, rgba(143,0,26,0.22), transparent 45%), radial-gradient(circle at 48% 72%, rgba(163,93,100,0.18), transparent 50%)",
              }}
            />
            <pre
              dir="ltr"
              aria-hidden="true"
              className="pointer-events-none select-none font-mono text-[11px] leading-relaxed text-[#8f001a]/45"
            >
{`01010011 01010101 01001000
  { identity: "suhaib.jpg" }
  const nodes = sample(pixels)
  for (pt of nodes) converge()
  // <AI & Data Science />
10101001 11001010 01010011`}
            </pre>

            <div className="relative z-10 mt-6 rounded-xl border border-[#4b2028]/10 bg-[#e0d5b8]/90 px-4 py-3 backdrop-blur">
              <p className="text-xs leading-relaxed text-[#72575a]">
                {t.about.portraitIdleHint}
              </p>
            </div>
          </div>

          {/* Canvas Particle Assembly Layer */}
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${
              phase === "assembling" ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          />

          {/* Real Undistorted Original Portrait */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={profile.portrait.src}
            alt={profile.portrait.alt[locale]}
            className={`absolute inset-0 h-full w-full object-cover object-[54%_18%] transition-opacity duration-700 ${
              phase === "revealed" || canvasFailed ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          />

          {/* Subtle bottom vignette when revealed */}
          {phase === "revealed" && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#e6ddc2]/80 to-transparent"
            />
          )}
        </div>

        {/* Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#4b2028]/10 bg-[#e9e1cb] px-4 py-3.5">
          {phase === "idle" ? (
            <button
              type="button"
              onClick={runParticleAssembly}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#8f001a] px-4 py-2.5 text-sm font-semibold text-[#fff5df] transition-colors hover:bg-[#690013]"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>{t.about.portraitRevealBtn}</span>
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={runParticleAssembly}
                disabled={phase === "assembling"}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-[#8f001a]/40 bg-[#8f001a]/12 px-3 py-2 text-xs font-semibold text-[#8f001a] transition-colors hover:bg-[#8f001a]/20 disabled:opacity-50"
              >
                {reducedMotion ? (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                )}
                <span>{t.about.portraitReplayBtn}</span>
              </button>
              <button
                type="button"
                onClick={handleHide}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#4b2028]/15 bg-[#e0d5b8] px-3.5 py-2 text-xs font-medium text-[#4b2028] transition-colors hover:border-[#a35d64]/50"
              >
                <EyeOff className="h-4 w-4" aria-hidden="true" />
                <span>{t.about.portraitHideBtn}</span>
              </button>
            </>
          )}
        </div>

        <div className="sr-only" aria-live="polite">
          {phase === "revealed" ? t.about.portraitRevealedAria : ""}
        </div>

        {/* No-JS Fallback */}
        <noscript>
          <div className="p-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={profile.portrait.src}
              alt={profile.portrait.alt.en}
              className="w-full rounded-xl object-cover"
            />
          </div>
        </noscript>
      </div>
    </div>
  );
}
