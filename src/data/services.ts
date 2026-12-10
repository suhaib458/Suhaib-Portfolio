import type { ServiceEntry } from "./types";

/**
 * Edit `visible: false` on any service to hide it without removing its copy.
 */
export const services: ServiceEntry[] = [
  {
    id: "responsive-web",
    visible: true,
    icon: "layout",
    title: {
      en: "Responsive Website Design & Development",
      ar: "تصميم وتطوير المواقع المتجاوبة",
    },
    description: {
      en: "Clean, bilingual (Arabic RTL / English LTR) personal, portfolio, and small-business websites crafted for desktop and mobile readability.",
      ar: "مواقع شخصية ومواقع أعمال حديثة ومتجاوبة تدعم اللغتين العربية والإنجليزية بشكل سليم على الهاتف وسطح المكتب.",
    },
    focusTag: {
      en: "Bilingual · Mobile-First",
      ar: "ثنائي اللغة · متجاوب",
    },
  },
  {
    id: "web-prototypes",
    visible: true,
    icon: "layers",
    title: {
      en: "Web Application Prototypes",
      ar: "بناء النماذج الأولية لتطبيقات الويب",
    },
    description: {
      en: "Interactive front-end and full-stack prototypes that help turn early product concepts into testable workflows for demos, hackathons, or user feedback.",
      ar: "نماذج أولية تفاعلية تساعد على تحويل الأفكار الأولية إلى تجارب ويب قابلة للاختبار والعرض في المسابقات أو أمام المستخدمين.",
    },
    focusTag: {
      en: "Interactive MVP · Fast Iteration",
      ar: "نماذج أولية · اختبار سريع",
    },
  },
  {
    id: "ai-assisted-products",
    visible: true,
    icon: "sparkles",
    title: {
      en: "AI-Assisted Digital Product Development",
      ar: "تطوير منتجات رقمية مدعومة بالذكاء الاصطناعي",
    },
    description: {
      en: "Integrating structured AI workflows, prompt design, and Gemini-powered extraction or assistance into practical user-facing web tools.",
      ar: "دمج مسارات الذكاء الاصطناعي، وهندسة الأوامر، واستخلاص البيانات الذكي داخل أدوات ويب عملية تركز على سهولة الاستخدام.",
    },
    focusTag: {
      en: "AI Workflows · Practical UX",
      ar: "مسارات ذكية · تجربة عملية",
    },
  },
  {
    id: "social-visuals",
    visible: true,
    icon: "palette",
    title: {
      en: "Social Media Visual Design",
      ar: "تصميم المحتوى البصري لمنصات التواصل",
    },
    description: {
      en: "Cohesive social graphics, announcements, and campaign visuals aligned with your project tone and audience.",
      ar: "تصاميم منشورات وإعلانات وهويات محتوى متناسقة تعبر عن هوية مشروعك وتخاطب جمهورك بوضوح.",
    },
    focusTag: {
      en: "Visual Content · Consistency",
      ar: "محتوى بصري · تناسق",
    },
  },
  {
    id: "presentations",
    visible: true,
    icon: "presentation",
    title: {
      en: "Presentation Design (PowerPoint & Canva)",
      ar: "تصميم العروض التقديمية (PowerPoint وCanva)",
    },
    description: {
      en: "Structured pitch decks, academic presentations, and competition slide decks designed to communicate ideas clearly.",
      ar: "إعداد وتنسيق العروض التقديمية للمشاريع الجامعية والمسابقات والعروض التعريفية بأسلوب واضح ومرتب.",
    },
    focusTag: {
      en: "Pitch Decks · Academic Slides",
      ar: "عروض مشاريع · تنسيق بصري",
    },
  },
  {
    id: "brand-identity",
    visible: true,
    icon: "pentool",
    title: {
      en: "Logo & Visual Identity Design",
      ar: "تصميم الشعارات والهوية البصرية",
    },
    description: {
      en: "Foundational brand marks, color direction, and clean typographic systems for emerging student initiatives and small projects.",
      ar: "تصميم شعارات أولية، ولوحات ألوان، وإرشادات بصرية بسيطة للمبادرات الطلابية والمشاريع الناشئة.",
    },
    focusTag: {
      en: "Marks · Color & Type",
      ar: "شعارات · ألوان وخطوط",
    },
  },
];
