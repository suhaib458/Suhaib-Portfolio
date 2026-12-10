"use client";

import { useState } from "react";
import {
  Check,
  Copy,
  ExternalLink,
  Info,
  Mail,
  Send,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { useLanguage } from "@/context/LanguageContext";
import { profile } from "@/data/profile";
import { getTranslations } from "@/data/translations";
import { SignalVisual } from "@/components/interactive/SignalVisual";

interface ContactSectionProps {
  subject: string;
  onSubjectChange: (next: string) => void;
}

export function ContactSection({
  subject,
  onSubjectChange,
}: ContactSectionProps) {
  const { locale } = useLanguage();
  const t = getTranslations(locale);

  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">(
    "idle"
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    subject?: string;
    message?: string;
  }>({});
  const [draftNote, setDraftNote] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyStatus("copied");
      setTimeout(() => setCopyStatus("idle"), 2600);
    } catch {
      setCopyStatus("error");
      setTimeout(() => setCopyStatus("idle"), 3500);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setDraftNote("");

    const nextErrors: typeof errors = {};
    if (!name.trim()) nextErrors.name = t.contact.errors.nameRequired;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = t.contact.errors.emailInvalid;
    }
    if (!subject.trim()) nextErrors.subject = t.contact.errors.subjectRequired;
    if (!message.trim()) nextErrors.message = t.contact.errors.messageRequired;

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const mailSubject = encodeURIComponent(subject.trim());
    const mailBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${profile.email}?subject=${mailSubject}&body=${mailBody}`;
    setDraftNote(t.contact.draftOpened);
  };

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Column: Direct Channels + Signal Visual */}
          <div className="min-w-0 lg:col-span-5">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#55e4e0]">
              {t.contact.index}
            </p>
            <h2 className="font-display text-3xl font-bold leading-tight text-[#f6f8ff] sm:text-4xl lg:text-5xl">
              {t.contact.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#a7b1c5] sm:text-lg">
              {t.contact.subtitle}
            </p>

            {/* Email Card + Copy Button */}
            <div className="mt-8 rounded-2xl border border-[#f6f8ff]/12 bg-[#0d1220] p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#a58bff]">
                    Email
                  </span>
                  <a
                    href={`mailto:${profile.email}`}
                    dir="ltr"
                    className="mt-1 block truncate text-sm font-semibold text-[#f6f8ff] hover:text-[#55e4e0] sm:text-base"
                  >
                    {profile.email}
                  </a>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#55e4e0]/40 bg-[#55e4e0]/12 px-3.5 py-2 text-xs font-semibold text-[#55e4e0] transition-colors hover:bg-[#55e4e0] hover:text-[#080a12]"
                >
                  {copyStatus === "copied" ? (
                    <Check className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>
                    {copyStatus === "copied"
                      ? t.contact.emailCopied
                      : t.contact.copyEmail}
                  </span>
                </button>
              </div>

              <div aria-live="polite" className="mt-2 min-h-[18px] text-xs">
                {copyStatus === "copied" && (
                  <span className="text-[#55e4e0]">{t.contact.emailCopied}</span>
                )}
                {copyStatus === "error" && (
                  <span className="text-[#a58bff]">{t.contact.copyFailed}</span>
                )}
              </div>

              {/* Social Links */}
              <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#f6f8ff]/12 bg-[#111827] px-3 py-2 text-xs font-medium text-[#f6f8ff] transition-colors hover:border-[#55e4e0]"
                >
                  <Mail className="h-4 w-4 text-[#55e4e0]" aria-hidden="true" />
                  <span>{t.contact.directEmail}</span>
                </a>

                <a
                  href={profile.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.contact.linkedinLabel}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#f6f8ff]/12 bg-[#111827] px-3 py-2 text-xs font-medium text-[#f6f8ff] transition-colors hover:border-[#55e4e0]"
                >
                  <LinkedInIcon className="h-4 w-4 text-[#55e4e0]" />
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                </a>

                <a
                  href={profile.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.contact.githubLabel}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#f6f8ff]/12 bg-[#111827] px-3 py-2 text-xs font-medium text-[#f6f8ff] transition-colors hover:border-[#a58bff]"
                >
                  <GitHubIcon className="h-4 w-4 text-[#a58bff]" />
                  <span>GitHub</span>
                  <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mt-6">
              <SignalVisual />
            </div>
          </div>

          {/* Right Column: Honest Mailto Draft Composer */}
          <div className="min-w-0 lg:col-span-7">
            <div className="rounded-2xl border border-[#f6f8ff]/12 bg-[#0d1220] p-6 sm:p-8">
              <h3 className="font-display text-2xl font-bold text-[#f6f8ff]">
                {t.contact.formTitle}
              </h3>

              <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-[#a58bff]/30 bg-[#a58bff]/10 p-3.5 text-xs leading-relaxed text-[#f6f8ff]/90">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#a58bff]"
                  aria-hidden="true"
                />
                <p>{t.contact.formHonestNotice}</p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-medium text-[#f6f8ff]"
                    >
                      {t.contact.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.contact.namePlaceholder}
                      aria-invalid={Boolean(errors.name)}
                      className="min-h-[46px] w-full rounded-xl border border-[#f6f8ff]/14 bg-[#080a12] px-4 py-2.5 text-sm text-[#f6f8ff] placeholder:text-[#a7b1c5]/50 focus:border-[#55e4e0] focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-[#a58bff]">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-medium text-[#f6f8ff]"
                    >
                      {t.contact.emailLabel}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      dir="ltr"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t.contact.emailPlaceholder}
                      aria-invalid={Boolean(errors.email)}
                      className="min-h-[46px] w-full rounded-xl border border-[#f6f8ff]/14 bg-[#080a12] px-4 py-2.5 text-sm text-[#f6f8ff] placeholder:text-[#a7b1c5]/50 focus:border-[#55e4e0] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-[#a58bff]">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-xs font-medium text-[#f6f8ff]"
                  >
                    {t.contact.subjectLabel}
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => onSubjectChange(e.target.value)}
                    placeholder={t.contact.subjectPlaceholder}
                    aria-invalid={Boolean(errors.subject)}
                    className="min-h-[46px] w-full rounded-xl border border-[#f6f8ff]/14 bg-[#080a12] px-4 py-2.5 text-sm text-[#f6f8ff] placeholder:text-[#a7b1c5]/50 focus:border-[#55e4e0] focus:outline-none"
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs text-[#a58bff]">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-medium text-[#f6f8ff]"
                  >
                    {t.contact.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t.contact.messagePlaceholder}
                    aria-invalid={Boolean(errors.message)}
                    className="w-full rounded-xl border border-[#f6f8ff]/14 bg-[#080a12] px-4 py-3 text-sm text-[#f6f8ff] placeholder:text-[#a7b1c5]/50 focus:border-[#55e4e0] focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-[#a58bff]">{errors.message}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#55e4e0] px-6 py-3 text-sm font-semibold text-[#080a12] transition-colors hover:bg-[#7ef1ed]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{t.contact.submitBtn}</span>
                  </button>

                  {draftNote && (
                    <p
                      aria-live="polite"
                      className="text-xs font-medium text-[#55e4e0]"
                    >
                      {draftNote}
                    </p>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
