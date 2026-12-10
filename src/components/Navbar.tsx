"use client";

import { useEffect, useState } from "react";
import { Globe, Menu, X, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { profile } from "@/data/profile";
import { getTranslations } from "@/data/translations";

export function Navbar() {
  const { locale, toggleLocale } = useLanguage();
  const t = getTranslations(locale);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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
            href="#hero"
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
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm text-[#72575a] transition-colors hover:bg-[#4b2028]/5 hover:text-[#4b2028]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLocale}
              aria-label={t.nav.switchLangLabel}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#4b2028]/14 bg-[#e0d5b8]/80 px-3 py-1.5 text-xs font-medium text-[#4b2028] transition-colors hover:border-[#8f001a]/50 hover:text-[#8f001a]"
            >
              <Globe className="h-3.5 w-3.5 text-[#8f001a]" aria-hidden="true" />
              <span>{t.nav.switchToLang}</span>
            </button>

            <a
              href="#contact"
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
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-[#4b2028] transition-colors hover:bg-[#e0d5b8] hover:text-[#8f001a]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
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
