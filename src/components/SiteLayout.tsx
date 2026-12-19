import type { ReactNode } from "react";
import localFont from "next/font/local";
import { IBM_Plex_Sans_Arabic, JetBrains_Mono } from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import type { Locale } from "@/data/types";
import "@/app/globals.css";

const hikayat = localFont({ src: "../../public/fonts/TSHikayatVF.woff2", variable: "--font-hikayat", display: "swap", weight: "100 900" });
const thmanyah = localFont({ src: "../../public/fonts/thmanyahserifdisplay-Regular.woff2", variable: "--font-thmanyah", display: "swap" });
const ibmArabic = IBM_Plex_Sans_Arabic({ subsets: ["arabic", "latin"], weight: ["400", "500", "600", "700"], variable: "--font-ibm-arabic", display: "swap", preload: false });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-jetbrains", display: "swap", preload: false });
const arrival = '(function(){try{if(sessionStorage.getItem("portfolio-language-arrival")==="1"){sessionStorage.removeItem("portfolio-language-arrival");if(!matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.dataset.languageArrival="true";setTimeout(function(){delete document.documentElement.dataset.languageArrival},950)}}}catch(e){}})();';

export function SiteLayout({ children, locale }: { children: ReactNode; locale: Locale }) {
  return <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} suppressHydrationWarning className={`${hikayat.variable} ${thmanyah.variable} ${ibmArabic.variable} ${jetbrainsMono.variable} h-full antialiased`}>
    {/* The App Router root layout owns this pre-paint script; next/head is Pages Router only. */}
    {/* eslint-disable-next-line @next/next/no-head-element */}
    <head><script dangerouslySetInnerHTML={{ __html: arrival }} /><meta name="theme-color" content="#e6ddc2" /></head>
    <body className="min-h-full bg-[#e6ddc2] text-[#4b2028] selection:bg-[#8f001a] selection:text-[#e6ddc2]">
      <LanguageProvider locale={locale}>{children}</LanguageProvider>
    </body>
  </html>;
}
