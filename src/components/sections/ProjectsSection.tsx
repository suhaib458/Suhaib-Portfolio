"use client";

import { useState } from "react";
import { ArrowUpRight, BookOpen, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { useLanguage } from "@/context/LanguageContext";
import { projects } from "@/data/projects";
import type { ProjectEntry } from "@/data/types";
import { getTranslations } from "@/data/translations";
import { ProjectVisual } from "@/components/interactive/ProjectVisual";
import { ProjectCaseStudyModal } from "@/components/ProjectCaseStudyModal";

export function ProjectsSection() {
  const { locale } = useLanguage();
  const t = getTranslations(locale);
  const [selectedProject, setSelectedProject] = useState<ProjectEntry | null>(
    null
  );

  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="border-b border-[#f6f8ff]/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#55e4e0]">
            {t.projects.index}
          </p>
          <h2 className="font-display text-3xl font-bold leading-tight text-[#f6f8ff] sm:text-4xl lg:text-5xl">
            {t.projects.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#a7b1c5] sm:text-lg">
            {t.projects.subtitle}
          </p>
        </div>

        {/* Featured Case Studies (Editorial Alternating Spreads) */}
        <div className="mt-12 space-y-10">
          {featuredProjects.map((project, index) => {
            const isEven = index % 2 === 1;
            return (
              <article
                key={project.id}
                className="grid items-center gap-8 rounded-2xl border border-[#f6f8ff]/12 bg-[#0d1220] p-6 transition-colors hover:border-[#55e4e0]/35 sm:p-8 lg:grid-cols-12"
              >
                <div
                  className={`min-w-0 lg:col-span-6 ${isEven ? "lg:order-2" : ""}`}
                >
                  <ProjectVisual kind={project.visualKind} />
                </div>

                <div
                  className={`min-w-0 lg:col-span-6 ${isEven ? "lg:order-1" : ""}`}
                >
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-[#55e4e0]/35 bg-[#55e4e0]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#55e4e0]">
                      {t.projects.featuredLabel}
                    </span>
                    <span className="font-mono text-xs text-[#a58bff]">
                      {project.category[locale]}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-[#f6f8ff] sm:text-3xl">
                    {project.name[locale]}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#a7b1c5] sm:text-base">
                    {project.shortDescription[locale]}
                  </p>

                  <p className="mt-3 text-xs font-medium text-[#f6f8ff]/80">
                    {project.role[locale]}
                  </p>

                  {/* Tech pills */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#f6f8ff]/10 bg-[#111827] px-2.5 py-1 font-mono text-[11px] text-[#a7b1c5]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#55e4e0] px-5 py-2.5 text-sm font-semibold text-[#080a12] transition-colors hover:bg-[#7ef1ed]"
                    >
                      <BookOpen className="h-4 w-4" aria-hidden="true" />
                      <span>{t.projects.viewCaseStudy}</span>
                    </button>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#f6f8ff]/18 bg-[#111827] px-4 py-2.5 text-sm font-medium text-[#f6f8ff] transition-colors hover:border-[#a58bff] hover:text-[#a58bff]"
                      >
                        <GitHubIcon className="h-4 w-4" />
                        <span>{t.projects.viewGithub}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Additional Projects & Websites */}
        <div className="mt-16">
          <h3 className="mb-6 font-display text-2xl font-bold text-[#f6f8ff]">
            {t.projects.otherHeading}
          </h3>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {otherProjects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-2xl border border-[#f6f8ff]/10 bg-[#0d1220] p-5 transition-colors hover:border-[#a58bff]/45"
              >
                <div>
                  <ProjectVisual kind={project.visualKind} compact />

                  <div className="mt-4 flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#a58bff]">
                      {project.category[locale]}
                    </span>
                  </div>

                  <h4 className="mt-1.5 text-lg font-bold text-[#f6f8ff]">
                    {project.name[locale]}
                  </h4>

                  <p className="mt-2 text-sm leading-relaxed text-[#a7b1c5]">
                    {project.shortDescription[locale]}
                  </p>

                  {project.disclaimer && (
                    <p className="mt-2.5 rounded-lg border border-[#a58bff]/25 bg-[#a58bff]/8 px-3 py-2 text-xs leading-relaxed text-[#a7b1c5]">
                      {project.status[locale]}
                    </p>
                  )}

                  {project.liveUrlNote && !project.liveUrlApproved && (
                    <p className="mt-2.5 rounded-lg border border-[#f6f8ff]/10 bg-[#111827] px-3 py-2 text-xs text-[#a7b1c5]">
                      {t.projects.livePending}
                    </p>
                  )}
                </div>

                <div className="mt-5">
                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[#f6f8ff]/10 bg-[#111827] px-2 py-0.5 font-mono text-[11px] text-[#a7b1c5]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 border-t border-[#f6f8ff]/10 pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#55e4e0]/35 bg-[#55e4e0]/10 px-3 py-2 text-xs font-semibold text-[#55e4e0] transition-colors hover:bg-[#55e4e0]/20"
                    >
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.projects.viewCaseStudy}</span>
                    </button>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.name[locale]} — ${t.projects.viewGithub}`}
                        className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-[#f6f8ff]/15 bg-[#111827] px-3 py-2 text-xs font-medium text-[#f6f8ff] transition-colors hover:border-[#a58bff]"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}

                    {project.liveUrl && project.liveUrlApproved && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-[#f6f8ff]/15 bg-[#111827] px-3 py-2 text-xs font-medium text-[#f6f8ff] transition-colors hover:border-[#55e4e0] hover:text-[#55e4e0]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.projects.viewLive}</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <ProjectCaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
