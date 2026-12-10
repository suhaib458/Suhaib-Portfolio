import type { PipelineStage, SkillGroup } from "./types";

export const aiPipelineStages: PipelineStage[] = [
  {
    id: "foundations",
    step: "01",
    title: {
      en: "Core Code & Logic",
      ar: "الأساس البرمجي والمنطق",
    },
    summary: {
      en: "Strong academic grounding in algorithmic thinking, structured programming, and semantic web markup.",
      ar: "تأسيس أكاديمي في التفكير الخوارزمي، والبرمجة المهيكلة، وبناء بنية الويب الدلالية.",
    },
    codeHint: "python • java • c++ • html/css",
  },
  {
    id: "ai-workflows",
    step: "02",
    title: {
      en: "AI & Agentic Workflows",
      ar: "الذكاء الاصطناعي وسير العمل",
    },
    summary: {
      en: "Designing structured prompts, multimodal parsing flows, and AI-assisted product iteration loops.",
      ar: "تصميم الأوامر النصية الممنهجة، ومسارات تحليل البيانات بالذكاء الاصطناعي، وبناء نماذج أولية سريعة.",
    },
    codeHint: "gemini • prompts • agents • azure-ai",
  },
  {
    id: "platforms",
    step: "03",
    title: {
      en: "Platforms & Automation",
      ar: "المنصات والأتمتة",
    },
    summary: {
      en: "Connecting version control, model APIs, and low-code automation workflows into usable tools.",
      ar: "ربط إدارة الشيفرة البرمجية، وواجهات النماذج، وأتمتة المهام في أدوات عملية متكاملة.",
    },
    codeHint: "github • n8n • gemini-api • azure",
  },
  {
    id: "product-stack",
    step: "04",
    title: {
      en: "Project Delivery Stack",
      ar: "تقنيات بناء المشاريع",
    },
    summary: {
      en: "Technologies applied across university and prototype builds — from local-first PWAs to full-stack apps.",
      ar: "التقنيات المستخدمة في مشاريعي العملية — من تطبيقات الويب التقدمية المحلية إلى الأنظمة المتكاملة.",
    },
    codeHint: "next.js • typescript • dexie • postgres",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: "languages-web",
    pipelineStageId: "foundations",
    title: {
      en: "Programming Languages & Web Foundations",
      ar: "لغات البرمجة وأساسيات الويب",
    },
    subtitle: {
      en: "Core languages studied and practiced across coursework and projects.",
      ar: "اللغات الأساسية التي أدرسها وأطبقها في المساقات الجامعية والمشاريع.",
    },
    note: {
      en: "Academic & project foundation",
      ar: "أساس أكاديمي وتطبيقي",
    },
    items: [
      { name: "Python" },
      { name: "Java" },
      { name: "C++" },
      { name: "HTML" },
      { name: "CSS" },
    ],
  },
  {
    id: "ai-product",
    pipelineStageId: "ai-workflows",
    title: {
      en: "AI & Product Development",
      ar: "الذكاء الاصطناعي وتطوير المنتجات",
    },
    subtitle: {
      en: "Practical approaches for turning real-world problems into testable digital tools.",
      ar: "أساليب عملية لتحويل التحديات الواقعية إلى أدوات رقمية قابلة للتجربة.",
    },
    note: {
      en: "Product & AI workflow focus",
      ar: "تركيز على المنتج وسير العمل الذكي",
    },
    items: [
      {
        name: "Generative AI Tools",
        label: { en: "Generative AI tools", ar: "أدوات الذكاء الاصطناعي التوليدي" },
      },
      {
        name: "AI-Assisted Development",
        label: { en: "AI-assisted development", ar: "التطوير بمساعدة الذكاء الاصطناعي" },
      },
      {
        name: "Prompt Engineering",
        label: { en: "Prompt engineering", ar: "هندسة الأوامر النصية" },
      },
      {
        name: "AI Agents",
        label: { en: "AI agents", ar: "الوكلاء الأذكياء (AI Agents)" },
      },
      {
        name: "Web Application Prototyping",
        label: { en: "Web application prototyping", ar: "بناء النماذج الأولية لتطبيقات الويب" },
      },
      {
        name: "Problem Solving",
        label: { en: "Problem solving", ar: "حل المشكلات" },
      },
    ],
  },
  {
    id: "tools-platforms",
    pipelineStageId: "platforms",
    title: {
      en: "Tools & Platforms",
      ar: "الأدوات والمنصات",
    },
    subtitle: {
      en: "Platforms used for collaboration, model integration, cloud AI learning, and automation.",
      ar: "منصات أستخدمها للتعاون البرمجي، وربط النماذج الذكية، وأتمتة المسارات.",
    },
    note: {
      en: "Workflow & ecosystem tools",
      ar: "أدوات بيئة العمل والأتمتة",
    },
    items: [
      { name: "GitHub" },
      { name: "Google Gemini" },
      {
        name: "n8n Workflow Automation",
        label: { en: "n8n workflow automation", ar: "أتمتة سير العمل عبر n8n" },
      },
      { name: "Microsoft Azure AI" },
    ],
  },
  {
    id: "project-technologies",
    pipelineStageId: "product-stack",
    title: {
      en: "Technologies Used Across My Projects",
      ar: "تقنيات استخدمتها في مشاريعي",
    },
    subtitle: {
      en: "Frameworks, runtimes, and data tools applied in my documented builds and prototypes.",
      ar: "أطر عمل وقواعد بيانات وأدوات طبقتها عملياً أثناء بناء مشاريعي ونماذجي الأولية.",
    },
    note: {
      en: "Applied in project builds",
      ar: "مطبّقة في المشاريع الموثقة",
    },
    items: [
      { name: "React" },
      { name: "Next.js" },
      { name: "TypeScript" },
      { name: "Node.js" },
      { name: "Express" },
      { name: "Firebase" },
      { name: "PostgreSQL" },
      { name: "Drizzle ORM" },
      { name: "IndexedDB / Dexie" },
      {
        name: "Progressive Web Apps",
        label: { en: "Progressive Web Apps", ar: "تطبيقات الويب التقدمية (PWA)" },
      },
    ],
  },
];
