"use client";

import { useEffect, useRef, useState } from "react";
import { Globe, Menu, X, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { localizedPath } from "@/data/seo";
import { profile } from "@/data/profile";
import { getTranslations } from "@/data/translations";

export function Navbar({ projectSlug }: { projectSlug?: string } = {}) {
  const { locale, toggleLocale, transitioning } = useLanguage();
  const t = getTranslations(locale);
  const home = projectSlug ? localizedPath(locale) : "";
  const alternate = locale === "ar" ? "en" : "ar";

  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current) progress.current.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0) + ')';
      const sections = Array.from(document.querySelectorAll<HTMLElement>('main section[id]'));
      let id = '';
      for (const section of sections) if (section.getBoundingClientRect().top <= 160) id = section.id;
      setActiveSection(id);
    };
    const request = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    const observer = new ResizeObserver(request); observer.observe(document.body);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); window.removeEventListener('scroll', request); window.removeEventListener('resize', request); };
  }, []);
  const navItems = [
    { href: "#about", label: t.nav.about },
    { href: "#skills", label: t.nav.skills },
    { href: "#projects", label: t.nav.projects },
    { href: "#education", label: t.nav.education },
    { href: "#certificates", label: t.nav.certificates },
    { href: "#services", label: t.nav.services },
  ];

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#8f001a] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#fff5df]"
      >
        {t.skipToContent}
      </a>

      <div ref={progress} className="reading-progress" aria-hidden="true" />
      <header
        className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
          scrolled
            ? "border-b border-[#4b2028]/10 bg-[#e6ddc2]/90 backdrop-blur-lg"
            : "border-b border-transparent bg-[#e6ddc2]/70 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:h-[72px] sm:px-6 lg:px-8">
          {/* Typographic Logo */}
          <a
            href={home + "#hero"}
            className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-lg px-1"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#8f001a]/40 bg-[#e0d5b8] font-mono text-xs font-semibold tracking-wider text-[#8f001a] transition-colors group-hover:border-[#8f001a] group-hover:bg-[#8f001a]/15">
              {profile.monogram}
            </span>
            <span className="truncate text-sm font-semibold tracking-tight text-[#4b2028] sm:text-base">
              {profile.displayName[locale]}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label={locale === "ar" ? "التنقل الرئيسي" : "Main navigation"}
            className="hidden items-center gap-1 lg:flex"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={home + item.href}
                aria-current={activeSection === item.href.slice(1) ? "location" : undefined}
                className="nav-section-link rounded-lg px-3 py-2 text-sm text-[#72575a] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <a
              href={localizedPath(alternate, projectSlug)}
              hrefLang={alternate}
              onClick={(e) => { if (e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) { e.preventDefault(); if (!transitioning) toggleLocale(); } }}
              aria-disabled={transitioning || undefined}
              className="language-switch"
              aria-label={t.nav.switchLangLabel}

            >
              <Globe className="h-3.5 w-3.5 text-[#8f001a]" aria-hidden="true" />
              <span className="language-options" dir="ltr"><span className={locale === "en" ? "is-current" : ""}>EN</span><span aria-hidden="true">/</span><span className={locale === "ar" ? "is-current" : ""}>عربي</span></span>
            </a>

            <a
              href={home + "#contact"}
              className="hidden min-h-[40px] items-center gap-1.5 rounded-lg bg-[#8f001a] px-4 py-2 text-xs font-semibold text-[#fff5df] transition-colors hover:bg-[#690013] sm:inline-flex"
            >
              <span>{t.nav.letsTalk}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#4b2028]/14 bg-[#e0d5b8]/80 text-[#4b2028] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div
            id="mobile-nav-drawer"
            className="border-t border-[#4b2028]/10 bg-[#e6ddc2]/98 px-4 pb-6 pt-3 backdrop-blur-xl lg:hidden"
          >
            <nav
              aria-label={locale === "ar" ? "قائمة الجوال" : "Mobile navigation"}
              className="flex flex-col gap-1"
            >
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={home + item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-[#4b2028] transition-colors hover:bg-[#e0d5b8] hover:text-[#8f001a]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={home + "#contact"}
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#8f001a] px-4 py-2.5 text-sm font-semibold text-[#fff5df]"
              >
                <span>{t.nav.letsTalk}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
