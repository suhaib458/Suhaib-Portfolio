import type { LocalizedText, LocalizedList } from "./types";

export const profile = {
  displayName: {
    en: "Suhaib Abuafifeh",
    ar: "صهيب أبو عفيفه",
  } satisfies LocalizedText,
  heroNameLines: {
    en: ["SUHAIB", "ABUAFIFEH"],
    ar: ["صهيب", "أبو عفيفه"],
  },
  fullNameCV: "Suhaib Sameer Mahmoud Abuafifeh",
  monogram: "SA",
  role: {
    en: "AI & Data Science Student",
    ar: "طالب ذكاء اصطناعي وعلم بيانات",
  } satisfies LocalizedText,
  university: {
    en: "Tafila Technical University",
    ar: "جامعة الطفيلة التقنية",
  } satisfies LocalizedText,
  fieldOfStudy: {
    en: "Artificial Intelligence & Data Science",
    ar: "الذكاء الاصطناعي وعلم البيانات",
  } satisfies LocalizedText,
  /**
   * Editable academic year — update this as your university standing advances.
   */
  academicYear: {
    en: "Third-year student",
    ar: "طالب في السنة الثالثة",
  } satisfies LocalizedText,
  academicYearShort: {
    en: "Year 03",
    ar: "السنة الثالثة",
  } satisfies LocalizedText,
  country: {
    en: "Jordan",
    ar: "الأردن",
  } satisfies LocalizedText,
  email: "ghvvffvvugh@gmail.com",
  social: {
    linkedin: "https://www.linkedin.com/in/suhaib-abu-afifeh",
    github: "https://github.com/suhaib458",
    instagram: "https://www.instagram.com/suhaib.s6/",
    whatsapp: "https://wa.me/962793050551",
    facebook: "https://www.facebook.com/suhaib.abuafefa.35/",
  },
  portrait: {
    src: "/images/suhaib-portrait-20261217.webp",
    alt: {
      en: "Portrait of Suhaib Abuafifeh in a dark suit and burgundy tie against a warm dark background",
      ar: "صورة صهيب أبو عفيفه ببدلة داكنة وربطة عنق عنابية أمام خلفية داكنة",
    } satisfies LocalizedText,
  },
  /**
   * Keep cvApproved as false until you place an approved public-safe PDF in /public
   * and set cvPath to that file (e.g., "/cv/suhaib-abuafifeh-cv.pdf").
   */
  cv: {
    approved: true,
    path: "/cv/Suhaib_Abuafifeh_CV.pdf",
  },
  heroIntro: {
    en: "I’m Suhaib Abuafifeh, an AI & Data Science student at Tafila Technical University. I build digital products and explore how artificial intelligence can turn real-world challenges into useful experiences.",
    ar: "أنا صهيب أبو عفيفه، طالب ذكاء اصطناعي وعلم بيانات في جامعة الطفيلة التقنية. أعمل على بناء منتجات رقمية وأستكشف كيف يمكن للذكاء الاصطناعي تحويل التحديات الواقعية إلى تجارب مفيدة.",
  } satisfies LocalizedText,
  aboutParagraphs: {
    en: [
      "I’m Suhaib Abuafifeh (also written Suhaib Abu Afifeh), a third-year Artificial Intelligence & Data Science student at Tafila Technical University in Jordan.",
      "I’m interested in building digital products that use AI to address real-world challenges. I enjoy continuous learning, exploring new technologies, and turning ideas into experiences that people can use.",
      "My work includes projects such as Murattab and FinX, where I combine programming, product thinking, and attention to user experience.",
    ],
    ar: [
      "أنا صهيب أبو عفيفه، طالب في السنة الثالثة بتخصص الذكاء الاصطناعي وعلم البيانات في جامعة الطفيلة التقنية بالأردن.",
      "أهتم ببناء منتجات رقمية تستفيد من الذكاء الاصطناعي في التعامل مع تحديات واقعية. أحب التعلم المستمر، واستكشاف التقنيات الجديدة، وتحويل الأفكار إلى تجارب يمكن للناس الاستفادة منها.",
      "من مشاريعي مرتب وFinX، وأسعى من خلالها إلى الجمع بين البرمجة والتفكير في المنتج والاهتمام بتجربة المستخدم.",
    ],
  } satisfies LocalizedList,
  educationTimeline: [
    {
      id: "ttu-bsc",
      kind: "education" as const,
      period: {
        en: "Ongoing · Year 3",
        ar: "مستمر · السنة الثالثة",
      } satisfies LocalizedText,
      institution: {
        en: "Tafila Technical University",
        ar: "جامعة الطفيلة التقنية",
      } satisfies LocalizedText,
      title: {
        en: "B.Sc. in Artificial Intelligence & Data Science",
        ar: "بكالوريوس الذكاء الاصطناعي وعلم البيانات",
      } satisfies LocalizedText,
      status: {
        en: "Third-year undergraduate student (Jordan)",
        ar: "طالب جامعي في السنة الثالثة (الأردن)",
      } satisfies LocalizedText,
      highlights: {
        en: [
          "Studying core foundations in programming, data science, and artificial intelligence.",
          "Applying academic learning directly to practical student and community-focused web products.",
          "Building bilingual Arabic/English interfaces and local-first progressive web applications.",
        ],
        ar: [
          "دراسة الأسس العلمية في البرمجة وعلم البيانات والذكاء الاصطناعي.",
          "تطبيق المعرفة الأكاديمية مباشرة في بناء منتجات ويب عملية تخدم الطلاب والمجتمع.",
          "تصميم وتطوير واجهات ثنائية اللغة (عربي/إنجليزي) وتطبيقات ويب تقدمية تعتمد التخزين المحلي.",
        ],
      } satisfies LocalizedList,
    },
    {
      id: "fintech-rally-2026",
      kind: "leadership" as const,
      period: {
        en: "2026 · University Edition",
        ar: "2026 · نسخة الجامعات",
      } satisfies LocalizedText,
      institution: {
        en: "Fintech Rally 2026 — University Edition",
        ar: "تحدي الفينتك 2026 — نسخة الجامعات (Fintech Rally)",
      } satisfies LocalizedText,
      title: {
        en: "Team Leader & Primary Developer — FinX",
        ar: "قائد الفريق والمطور الرئيسي — FinX",
      } satisfies LocalizedText,
      status: {
        en: "Advanced to Phase 2 of 3",
        ar: "تأهل إلى المرحلة الثانية من أصل 3 مراحل",
      } satisfies LocalizedText,
      highlights: {
        en: [
          "Led the FinX team from initial product framing through technical prototype execution.",
          "Coordinated architecture and implementation using AI-assisted development workflows.",
          "Developed the FinX AI-powered financial and career assistant concept for competition review.",
        ],
        ar: [
          "قيادة فريق FinX بدءاً من صياغة فكرة المنتج وحتى تنفيذ النموذج التقني الأولي.",
          "تنسيق البنية التقنية والتنفيذ باستخدام مسارات التطوير المدعومة بالذكاء الاصطناعي.",
          "بناء مفهوم منصة FinX للمساعدة المالية والمهنية المدعومة بالذكاء الاصطناعي وتقديمها للتحكيم.",
        ],
      } satisfies LocalizedList,
    },
  ],
};
