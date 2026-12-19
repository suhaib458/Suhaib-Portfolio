import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProjectMedia } from "@/components/ProjectMedia";
import { StructuredData } from "@/components/StructuredData";
import { pageSchema, localizedPath } from "@/data/seo";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { getTranslations } from "@/data/translations";
import type { Locale, ProjectEntry } from "@/data/types";

export function ProjectPage({ project, locale }: { project: ProjectEntry; locale: Locale }) {
  const t = getTranslations(locale);
  const sections = [
    [t.projects.modal.overview, project.overview],
    [t.projects.modal.problem, project.problem],
    [t.projects.modal.solution, project.solution],
    [t.projects.modal.role, project.role],
    [t.projects.modal.status, project.status],
  ] as const;
  const related = projects.filter(p => p.slug !== project.slug).slice(0, 4);
  return <div className="flex min-h-screen flex-col">
    <StructuredData data={pageSchema(locale, project)} />
    <Navbar projectSlug={project.slug} />
    <main id="main-content" className="flex-1 mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
      <nav aria-label={locale === "ar" ? "مسار التنقل" : "Breadcrumb"} className="mb-8 text-sm text-[#72575a]">
        <a href={localizedPath(locale)}>{locale === "ar" ? "الرئيسية" : "Home"}</a> / <a href={localizedPath(locale) + "#projects"}>{t.nav.projects}</a> / <span aria-current="page">{project.name[locale]}</span>
      </nav>
      <header className="border-b border-[#4b2028]/20 pb-10">
        <p className="font-mono text-xs uppercase tracking-wider text-[#8f001a]">{project.category[locale]}</p>
        <h1 className="mt-3 font-display text-4xl font-bold leading-tight text-[#8f001a] sm:text-6xl">{project.name[locale]}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed">{project.shortDescription[locale]}</p>
        <p className="mt-4 text-sm">{locale === "ar" ? "مساهمة" : "Project contribution by"} <a href={localizedPath(locale) + "#about"} className="underline underline-offset-4">{profile.displayName[locale]}</a></p>
      </header>
      {project.image && <div className="my-8"><ProjectMedia project={project} /></div>}
      <article className="space-y-8 py-8">
        {sections.map(([heading, content]) => <section key={heading}><h2 className="font-display text-3xl font-bold">{heading}</h2><p className="mt-3 max-w-4xl text-base leading-relaxed sm:text-lg">{content[locale]}</p></section>)}
        {project.features[locale].length > 0 && <section><h2 className="font-display text-3xl font-bold">{t.projects.modal.features}</h2><ul className="mt-3 list-disc space-y-2 ps-6">{project.features[locale].map(x => <li key={x}>{x}</li>)}</ul></section>}
        {project.technologies.length > 0 && <section><h2 className="font-display text-3xl font-bold">{t.projects.modal.technologies}</h2><ul className="mt-4 flex flex-wrap gap-2">{project.technologies.map(x => <li key={x} className="rounded-md border border-[#4b2028]/20 bg-[#e0d5b8] px-3 py-1 font-mono text-sm">{x}</li>)}</ul></section>}
        {project.disclaimer && <aside className="rounded-lg border border-[#8f001a]/30 p-4"><p>{project.disclaimer[locale]}</p></aside>}
        {project.futureImprovements && <section><h2 className="font-display text-3xl font-bold">{t.projects.modal.future}</h2><ul className="mt-3 list-disc space-y-2 ps-6">{project.futureImprovements[locale].map(x => <li key={x}>{x}</li>)}</ul></section>}
        <div className="flex flex-wrap gap-4">
          {project.githubUrl && <a className="editorial-button" href={project.githubUrl} target="_blank" rel="noopener noreferrer">{t.projects.viewGithub} ↗</a>}
          {project.liveUrlApproved && project.liveUrl && <a className="editorial-button" href={project.liveUrl} target="_blank" rel="noopener noreferrer">{t.projects.viewLive} ↗</a>}
          <a className="editorial-link" href={localizedPath(locale) + "#contact"}>{t.nav.letsTalk} ↗</a>
        </div>
      </article>
      <section className="border-t border-[#4b2028]/20 pt-8">
        <h2 className="font-display text-3xl font-bold">{locale === "ar" ? "مشاريع أخرى" : "Explore other projects"}</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">{related.map(p => <li key={p.slug}><a className="block rounded-xl border border-[#4b2028]/20 bg-[#e9e1cb] p-4 underline-offset-4 hover:underline" href={localizedPath(locale, p.slug)}>{p.name[locale]} ↗</a></li>)}</ul>
      </section>
    </main>
    <Footer />
  </div>;
}
