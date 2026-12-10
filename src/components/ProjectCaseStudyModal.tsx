"use client";

import { useEffect, useRef } from "react";
import { X, ExternalLink, AlertCircle, CheckCircle2 } from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { useLanguage } from "@/context/LanguageContext";
import type { ProjectEntry } from "@/data/types";
import { getTranslations } from "@/data/translations";
import { ProjectVisual } from "@/components/interactive/ProjectVisual";

interface ProjectCaseStudyModalProps {
  project: ProjectEntry | null;
  onClose: () => void;
}

export function ProjectCaseStudyModal({
  project,
  onClose,
}: ProjectCaseStudyModalProps) {
  const { locale } = useLanguage();
  const t = getTranslations(locale);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04060c]/80 p-3 backdrop-blur-md sm:p-6"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#f6f8ff]/15 bg-[#0d1220] p-5 shadow-2xl sm:p-8"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#f6f8ff]/10 pb-5">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-[#55e4e0]">
              {project.category[locale]}
            </span>
            <h3
              id="case-study-title"
              className="mt-1.5 font-display text-2xl font-bold text-[#f6f8ff] sm:text-3xl"
            >
              {project.name[locale]}
            </h3>
            <p className="mt-1.5 text-sm text-[#a7b1c5]">
              {project.tagline[locale]}
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={t.projects.modal.close}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#f6f8ff]/15 bg-[#111827] text-[#f6f8ff] transition-colors hover:border-[#55e4e0] hover:text-[#55e4e0]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Conceptual Preview */}
        <div className="my-6">
          <ProjectVisual kind={project.visualKind} />
        </div>

        {/* Body Sections */}
        <div className="space-y-6">
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#55e4e0]">
              {t.projects.modal.overview}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[#f6f8ff]/90 sm:text-base">
              {project.overview[locale]}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[#f6f8ff]/10 bg-[#111827]/70 p-4">
              <h4 className="font-mono text-xs uppercase tracking-wider text-[#a58bff]">
                {t.projects.modal.problem}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#a7b1c5]">
                {project.problem[locale]}
              </p>
            </div>

            <div className="rounded-xl border border-[#f6f8ff]/10 bg-[#111827]/70 p-4">
              <h4 className="font-mono text-xs uppercase tracking-wider text-[#55e4e0]">
                {t.projects.modal.solution}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#a7b1c5]">
                {project.solution[locale]}
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#55e4e0]">
              {t.projects.modal.role}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[#a7b1c5]">
              {project.role[locale]}
            </p>
          </div>

          {project.features[locale].length > 0 && (
            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-[#55e4e0]">
                {t.projects.modal.features}
              </h4>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {project.features[locale].map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2 rounded-lg border border-[#f6f8ff]/8 bg-[#111827]/50 p-3 text-xs leading-relaxed text-[#f6f8ff]/90 sm:text-sm"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#55e4e0]"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#55e4e0]">
              {t.projects.modal.technologies}
            </h4>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[#f6f8ff]/14 bg-[#111827] px-3 py-1 font-mono text-xs text-[#f6f8ff]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#55e4e0]">
              {t.projects.modal.status}
            </h4>
            <p className="mt-2 text-sm text-[#a7b1c5]">
              {project.status[locale]}
            </p>
          </div>

          {project.disclaimer && (
            <div className="flex items-start gap-3 rounded-xl border border-[#a58bff]/35 bg-[#a58bff]/10 p-4">
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0 text-[#a58bff]"
                aria-hidden="true"
              />
              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#a58bff]">
                  {t.projects.modal.note}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[#f6f8ff]/90 sm:text-sm">
                  {project.disclaimer[locale]}
                </p>
              </div>
            </div>
          )}

          {project.liveUrlNote && !project.liveUrlApproved && (
            <div className="flex items-start gap-3 rounded-xl border border-[#f6f8ff]/12 bg-[#111827] p-4">
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0 text-[#a7b1c5]"
                aria-hidden="true"
              />
              <p className="text-xs leading-relaxed text-[#a7b1c5]">
                {project.liveUrlNote[locale]}
              </p>
            </div>
          )}

          {project.futureImprovements && (
            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-[#55e4e0]">
                {t.projects.modal.future}
              </h4>
              <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-[#a7b1c5]">
                {project.futureImprovements[locale].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Links */}
          {(project.githubUrl || (project.liveUrl && project.liveUrlApproved)) && (
            <div className="flex flex-wrap gap-3 border-t border-[#f6f8ff]/10 pt-5">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#55e4e0] px-5 py-2.5 text-sm font-semibold text-[#080a12] transition-colors hover:bg-[#7ef1ed]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>{t.projects.viewGithub}</span>
                </a>
              )}

              {project.liveUrl && project.liveUrlApproved && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#f6f8ff]/18 bg-[#111827] px-5 py-2.5 text-sm font-semibold text-[#f6f8ff] transition-colors hover:border-[#55e4e0] hover:text-[#55e4e0]"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>{t.projects.viewLive}</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
