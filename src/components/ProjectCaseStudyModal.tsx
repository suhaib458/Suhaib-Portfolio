"use client";

import { useEffect, useRef } from "react";
import { X, ExternalLink, AlertCircle, CheckCircle2 } from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { useLanguage } from "@/context/LanguageContext";
import type { ProjectEntry } from "@/data/types";
import { getTranslations } from "@/data/translations";
import { localizedPath } from "@/data/seo";
import { ProjectMedia } from "@/components/ProjectMedia";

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
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Tab") {
        const items = Array.from(dialogRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex="0"]') ?? []);
        if (items.length && e.shiftKey && document.activeElement === items[0]) { e.preventDefault(); items.at(-1)?.focus(); }
        else if (items.length && !e.shiftKey && document.activeElement === items.at(-1)) { e.preventDefault(); items[0].focus(); }
      }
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
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#4b2028]/15 bg-[#e9e1cb] p-5 shadow-2xl sm:p-8"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#4b2028]/10 pb-5">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-[#8f001a]">
              {project.category[locale]}
            </span>
            <h3
              id="case-study-title"
              className="mt-1.5 font-display text-2xl font-bold text-[#4b2028] sm:text-3xl"
            >
              {project.name[locale]}
            </h3>
            <p className="mt-1.5 text-sm text-[#72575a]">
              {project.tagline[locale]}
            </p>
            <a className="mt-2 inline-block text-sm text-[#8f001a] underline underline-offset-4" href={localizedPath(locale, project.slug)}>{locale === "ar" ? "صفحة المشروع الكاملة" : "Full project case study"} ↗</a>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={t.projects.modal.close}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#4b2028]/15 bg-[#e0d5b8] text-[#4b2028] transition-colors hover:border-[#8f001a] hover:text-[#8f001a]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Conceptual Preview */}
        <div className="my-6">
          <ProjectMedia project={project} />
        </div>

        {/* Body Sections */}
        <div className="space-y-6">
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#8f001a]">
              {t.projects.modal.overview}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[#4b2028]/90 sm:text-base">
              {project.overview[locale]}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[#4b2028]/10 bg-[#e0d5b8]/70 p-4">
              <h4 className="font-mono text-xs uppercase tracking-wider text-[#a35d64]">
                {t.projects.modal.problem}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#72575a]">
                {project.problem[locale]}
              </p>
            </div>

            <div className="rounded-xl border border-[#4b2028]/10 bg-[#e0d5b8]/70 p-4">
              <h4 className="font-mono text-xs uppercase tracking-wider text-[#8f001a]">
                {t.projects.modal.solution}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#72575a]">
                {project.solution[locale]}
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#8f001a]">
              {t.projects.modal.role}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[#72575a]">
              {project.role[locale]}
            </p>
          </div>

          {project.features[locale].length > 0 && (
            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-[#8f001a]">
                {t.projects.modal.features}
              </h4>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {project.features[locale].map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2 rounded-lg border border-[#4b2028]/8 bg-[#e0d5b8]/50 p-3 text-xs leading-relaxed text-[#4b2028]/90 sm:text-sm"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#8f001a]"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#8f001a]">
              {t.projects.modal.technologies}
            </h4>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[#4b2028]/14 bg-[#e0d5b8] px-3 py-1 font-mono text-xs text-[#4b2028]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#8f001a]">
              {t.projects.modal.status}
            </h4>
            <p className="mt-2 text-sm text-[#72575a]">
              {project.status[locale]}
            </p>
          </div>

          {project.disclaimer && (
            <div className="flex items-start gap-3 rounded-xl border border-[#a35d64]/35 bg-[#a35d64]/10 p-4">
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0 text-[#a35d64]"
                aria-hidden="true"
              />
              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#a35d64]">
                  {t.projects.modal.note}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[#4b2028]/90 sm:text-sm">
                  {project.disclaimer[locale]}
                </p>
              </div>
            </div>
          )}

          {project.liveUrlNote && !project.liveUrlApproved && (
            <div className="flex items-start gap-3 rounded-xl border border-[#4b2028]/12 bg-[#e0d5b8] p-4">
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0 text-[#72575a]"
                aria-hidden="true"
              />
              <p className="text-xs leading-relaxed text-[#72575a]">
                {project.liveUrlNote[locale]}
              </p>
            </div>
          )}

          {project.futureImprovements && (
            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-[#8f001a]">
                {t.projects.modal.future}
              </h4>
              <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-[#72575a]">
                {project.futureImprovements[locale].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Links */}
          {(project.githubUrl || (project.liveUrl && project.liveUrlApproved)) && (
            <div className="flex flex-wrap gap-3 border-t border-[#4b2028]/10 pt-5">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#8f001a] px-5 py-2.5 text-sm font-semibold text-[#fff5df] transition-colors hover:bg-[#690013]"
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
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#4b2028]/18 bg-[#e0d5b8] px-5 py-2.5 text-sm font-semibold text-[#4b2028] transition-colors hover:border-[#8f001a] hover:text-[#8f001a]"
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
