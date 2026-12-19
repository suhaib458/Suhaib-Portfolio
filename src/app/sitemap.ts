import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { localizedPath, siteUrl } from "@/data/seo";
import type { Locale } from "@/data/types";
export default function sitemap(): MetadataRoute.Sitemap {
  return [undefined, ...projects.map(p => p.slug)].flatMap(slug => (["en", "ar"] as Locale[]).map(locale => ({
    url: siteUrl + localizedPath(locale, slug),
    alternates: { languages: { en: siteUrl + localizedPath("en", slug), ar: siteUrl + localizedPath("ar", slug), "x-default": siteUrl + localizedPath("en", slug) } }
  })));
}
