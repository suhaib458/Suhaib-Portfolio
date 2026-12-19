import type { Metadata } from "next";
import { profile } from "./profile";
import type { Locale, ProjectEntry } from "./types";

export const siteUrl = "https://www.suhaib.app";
export const localizedPath = (locale: Locale, slug?: string) => (locale === "ar" ? "/ar" : "") + (slug ? "/projects/" + slug : "") || "/";
const personId = siteUrl + "/#person";
const websiteId = siteUrl + "/#website";
const homeTitle = { en: "Suhaib Abuafifeh | AI & Data Science Portfolio", ar: "صهيب أبو عفيفه | الذكاء الاصطناعي وعلم البيانات" };
const homeDescription = { en: "Suhaib Abuafifeh (Suhaib Abu Afifeh), AI & Data Science student at Tafila Technical University, Jordan. Explore Murattab, FinX, projects, skills and credentials.", ar: "صهيب أبو عفيفه، طالب الذكاء الاصطناعي وعلم البيانات في جامعة الطفيلة التقنية بالأردن. استكشف مشاريعه، مرتب وFinX، ومهاراته وشهاداته." };

export function pageMetadata(locale: Locale, project?: ProjectEntry): Metadata {
  const title = project ? project.name[locale] + " | " + profile.displayName[locale] : homeTitle[locale];
  const description = project?.shortDescription[locale] ?? homeDescription[locale];
  const path = localizedPath(locale, project?.slug);
  const image = project?.image?.src ?? "/images/social-card.jpg";
  const alt = project?.image?.alt[locale] ?? profile.displayName[locale] + " — " + profile.role[locale];
  return {
    metadataBase: new URL(siteUrl), title, description,
    authors: [{ name: profile.displayName[locale], url: siteUrl }],
    alternates: { canonical: path, languages: { en: localizedPath("en", project?.slug), ar: localizedPath("ar", project?.slug), "x-default": localizedPath("en", project?.slug) } },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
    openGraph: { title, description, url: path, siteName: "Suhaib Abuafifeh Portfolio", type: "website", locale: locale === "ar" ? "ar_JO" : "en_US", alternateLocale: locale === "ar" ? "en_US" : "ar_JO", images: [{ url: image, alt, ...(!project?.image ? { width: 1200, height: 630 } : {}) }] },
    twitter: { card: "summary_large_image", title, description, images: [{ url: image, alt }] },
    icons: { icon: "/icon.svg", apple: "/apple-icon.png" }
  };
}

export function pageSchema(locale: Locale, project?: ProjectEntry) {
  const path = localizedPath(locale, project?.slug);
  const url = siteUrl + path;
  const person = {
    "@type": "Person", "@id": personId, name: "Suhaib Abuafifeh",
    alternateName: ["Suhaib Abu Afifeh", "Suhaib Sameer Mahmoud Abuafifeh", "صهيب أبو عفيفه", "صهيب أبو عفيفة", "صهيب ابو عفيفه"],
    url: siteUrl + "/", image: siteUrl + profile.portrait.src,
    description: homeDescription[locale], affiliation: { "@type": "CollegeOrUniversity", name: profile.university.en },
    knowsAbout: ["Artificial Intelligence", "Data Science", "Python", "Java", "C++", "Web Development"],
    sameAs: [profile.social.github, profile.social.linkedin, profile.social.instagram, profile.social.facebook]
  };
  const website = { "@type": "WebSite", "@id": websiteId, url: siteUrl + "/", name: "Suhaib Abuafifeh Portfolio", inLanguage: ["en", "ar"], publisher: { "@id": personId } };
  if (!project) return { "@context": "https://schema.org", "@graph": [website, person, {
    "@type": "ProfilePage", "@id": url + "#profile", url, name: homeTitle[locale], description: homeDescription[locale],
    inLanguage: locale, isPartOf: { "@id": websiteId }, mainEntity: { "@id": personId }
  }] };
  const workId = siteUrl + localizedPath("en", project.slug) + "#work";
  return { "@context": "https://schema.org", "@graph": [website, person, {
    "@type": "WebPage", "@id": url + "#page", url, name: project.name[locale], description: project.shortDescription[locale], inLanguage: locale,
    isPartOf: { "@id": websiteId }, mainEntity: { "@id": workId }, breadcrumb: { "@id": url + "#breadcrumb" }
  }, {
    "@type": project.slug === "murattab" ? "SoftwareApplication" : "CreativeWork", "@id": workId, name: project.name[locale], description: project.overview[locale], url: siteUrl + localizedPath("en", project.slug),
    ...(project.slug === "murattab" ? { applicationCategory: "EducationalApplication", operatingSystem: "Web browser" } : {}),
    inLanguage: ["en", "ar"], contributor: { "@id": personId }, ...(project.image ? { image: siteUrl + project.image.src } : {}),
    ...(project.githubUrl ? { sameAs: project.githubUrl } : {})
  }, {
    "@type": "BreadcrumbList", "@id": url + "#breadcrumb", itemListElement: [
      { "@type": "ListItem", position: 1, name: locale === "ar" ? "الرئيسية" : "Home", item: siteUrl + localizedPath(locale) },
      { "@type": "ListItem", position: 2, name: project.name[locale], item: url }
    ]
  }] };
}
