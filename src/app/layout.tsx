import type { Metadata } from "next";
import {
  Syne,
  Plus_Jakarta_Sans,
  IBM_Plex_Sans_Arabic,
  JetBrains_Mono,
} from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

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

export const metadata: Metadata = {
  title: "Suhaib Abuafifeh | AI & Data Science Portfolio",
  description:
    "Personal portfolio of Suhaib Abuafifeh — AI & Data Science student at Tafila Technical University, building AI-assisted digital products and bilingual web experiences.",
  keywords: [
    "Suhaib Abuafifeh",
    "صهيب أبو عفيفه",
    "AI & Data Science",
    "Tafila Technical University",
    "Murattab",
    "FinX",
    "Jordan",
    "Portfolio",
  ],
  authors: [{ name: "Suhaib Sameer Mahmoud Abuafifeh" }],
  openGraph: {
    title: "Suhaib Abuafifeh | AI & Data Science Portfolio",
    description:
      "Building digital products and exploring how artificial intelligence turns real-world challenges into useful experiences.",
    type: "website",
    locale: "en_US",
    alternateLocale: "ar_JO",
  },
  twitter: {
    card: "summary_large_image",
    title: "Suhaib Abuafifeh | AI & Data Science Portfolio",
    description:
      "AI & Data Science student at Tafila Technical University building digital products with AI and modern web technologies.",
  },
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
      className={`${syne.variable} ${jakarta.variable} ${ibmArabic.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: prePaintLangScript }} />
        <meta name="theme-color" content="#080a12" />
      </head>
      <body className="min-h-full bg-[#080a12] text-[#f6f8ff] selection:bg-[#55e4e0]/25 selection:text-[#55e4e0]">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
