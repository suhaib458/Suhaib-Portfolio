"use client";

import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon, InstagramIcon, WhatsAppIcon, FacebookIcon } from "@/components/BrandIcons";
import { useLanguage } from "@/context/LanguageContext";
import { profile } from "@/data/profile";
import { getTranslations } from "@/data/translations";

export function Footer() {
  const { locale } = useLanguage();
  const t = getTranslations(locale);
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#4b2028]/10 bg-[#06080f] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 text-center sm:flex-row sm:px-6 sm:text-start lg:px-8">
        <div>
          <p className="text-sm font-semibold text-[#4b2028]">
            {t.footer.builtBy}
          </p>
          <p className="mt-1 font-mono text-xs text-[#72575a]">
            {t.footer.location} · © {year} {t.footer.rights}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            aria-label={`Email ${profile.displayName[locale]}`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#4b2028]/12 bg-[#e0d5b8] text-[#72575a] transition-colors hover:border-[#8f001a] hover:text-[#8f001a]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={profile.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.contact.linkedinLabel}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#4b2028]/12 bg-[#e0d5b8] text-[#72575a] transition-colors hover:border-[#8f001a] hover:text-[#8f001a]"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <a
            href={profile.social.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.contact.githubLabel}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#4b2028]/12 bg-[#e0d5b8] text-[#72575a] transition-colors hover:border-[#a35d64] hover:text-[#a35d64]"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a href={profile.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram" className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#4b2028]/12 bg-[#e0d5b8] text-[#72575a] transition-colors hover:border-[#8f001a] hover:text-[#8f001a]"><InstagramIcon className="h-4 w-4" /></a>
          <a href={profile.social.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" title="WhatsApp" className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#4b2028]/12 bg-[#e0d5b8] text-[#72575a] transition-colors hover:border-[#8f001a] hover:text-[#8f001a]"><WhatsAppIcon className="h-4 w-4" /></a>
          <a href={profile.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" title="Facebook" className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#4b2028]/12 bg-[#e0d5b8] text-[#72575a] transition-colors hover:border-[#8f001a] hover:text-[#8f001a]"><FacebookIcon className="h-4 w-4" /></a>
        </div>
      </div>
    </footer>
  );
}
