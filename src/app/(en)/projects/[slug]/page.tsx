import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/data/seo";
import { ProjectPage } from "@/components/ProjectPage";
export const dynamicParams = false;
export function generateStaticParams() { return projects.map(p => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const project = projects.find(p => p.slug === slug); if (!project) notFound(); return pageMetadata("en", project); }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const project = projects.find(p => p.slug === slug); if (!project) notFound(); return <ProjectPage project={project} locale="en" />; }
