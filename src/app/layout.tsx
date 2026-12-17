import type { Metadata } from "next";
import localFont from "next/font/local";
import {
  IBM_Plex_Sans_Arabic,
  JetBrains_Mono,
} from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

const hikayat = localFont({ src: "../../public/fonts/TSHikayatVF.woff2", variable: "--font-hikayat", display: "swap", weight: "100 900" });
const thmanyah = localFont({ src: "../../public/fonts/thmanyahserifdisplay-Regular.woff2", variable: "--font-thmanyah", display: "swap" });

const ibmArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-arabic",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

const siteUrl = "https://www.suhaib.app";
const title = "Suhaib Abuafifeh | AI & Data Science Portfolio";
const description = "Suhaib Abuafifeh (Suhaib Abu Afifeh) — AI & Data Science student at Tafila Technical University, Jordan. Explore FinX, Murattab, projects, skills and certifications.";
const portrait = "/images/suhaib-portrait-20261217.webp";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  keywords: [
    "Suhaib Abuafifeh",
    "Suhaib Abu Afifeh",
    "صهيب أبو عفيفه",
    "صهيب أبو عفيفة",
    "AI & Data Science",
    "Tafila Technical University",
    "Murattab",
    "FinX",
    "Jordan",
    "Portfolio",
  ],
  authors: [{ name: "Suhaib Sameer Mahmoud Abuafifeh" }],
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Suhaib Abuafifeh Portfolio",
    type: "website",
    locale: "en_US",
    alternateLocale: "ar_JO",
    images: [{ url: portrait, alt: "Portrait of Suhaib Abuafifeh" }],
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: [portrait],
  },
};

const profileSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": siteUrl + "/#website",
      url: siteUrl + "/",
      name: "Suhaib Abuafifeh Portfolio",
      inLanguage: ["en", "ar"],
    },
    {
      "@type": "ProfilePage",
      "@id": siteUrl + "/#profile",
      url: siteUrl + "/",
      name: title,
      description,
      isPartOf: { "@id": siteUrl + "/#website" },
      mainEntity: { "@id": siteUrl + "/#person" },
    },
    {
      "@type": "Person",
      "@id": siteUrl + "/#person",
      name: "Suhaib Abuafifeh",
      alternateName: ["Suhaib Abu Afifeh", "صهيب أبو عفيفه", "صهيب أبو عفيفة"],
      url: siteUrl + "/",
      image: siteUrl + portrait,
      description: "Artificial Intelligence & Data Science student and digital product developer in Jordan.",
      affiliation: { "@type": "CollegeOrUniversity", name: "Tafila Technical University" },
      sameAs: [
        "https://github.com/suhaib458",
        "https://www.linkedin.com/in/suhaib-abu-afifeh",
      ],
    },
  ],
};

const prePaintLangScript = `
(function() {
  try {
    var lang = localStorage.getItem("suhaib-portfolio-lang") === "ar" ? "ar" : "en";
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={`${hikayat.variable} ${thmanyah.variable} ${ibmArabic.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: prePaintLangScript }} />
        <meta name="theme-color" content="#e6ddc2" />
      </head>
      <body className="min-h-full bg-[#e6ddc2] text-[#4b2028] selection:bg-[#8f001a] selection:text-[#e6ddc2]">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema).replace(/</g, "\\u003c") }} />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
