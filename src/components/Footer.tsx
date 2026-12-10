"use client";

import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { useLanguage } from "@/context/LanguageContext";
import { profile } from "@/data/profile";
import { getTranslations } from "@/data/translations";

export function Footer() {
  const { locale } = useLanguage();
  const t = getTranslations(locale);
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#f6f8ff]/10 bg-[#06080f] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 text-center sm:flex-row sm:px-6 sm:text-start lg:px-8">
        <div>
          <p className="text-sm font-semibold text-[#f6f8ff]">
            {t.footer.builtBy}
          </p>
          <p className="mt-1 font-mono text-xs text-[#a7b1c5]">
            {t.footer.location} · © {year} {t.footer.rights}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            aria-label={`Email ${profile.displayName[locale]}`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#f6f8ff]/12 bg-[#111827] text-[#a7b1c5] transition-colors hover:border-[#55e4e0] hover:text-[#55e4e0]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={profile.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.contact.linkedinLabel}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#f6f8ff]/12 bg-[#111827] text-[#a7b1c5] transition-colors hover:border-[#55e4e0] hover:text-[#55e4e0]"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <a
            href={profile.social.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.contact.githubLabel}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#f6f8ff]/12 bg-[#111827] text-[#a7b1c5] transition-colors hover:border-[#a58bff] hover:text-[#a58bff]"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
