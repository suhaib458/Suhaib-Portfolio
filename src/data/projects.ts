import type { ProjectEntry } from "./types";

export const projects: ProjectEntry[] = [
  {
    id: "murattab",
    slug: "murattab",
    featured: true,
    visualKind: "murattab",
    image: { src: "/images/projects/murattab-dashboard.webp", conceptual: true, alt: { en: "Murattab smart university schedule interface concept", ar: "تصور واجهة تطبيق مرتب لتنظيم الجدول الجامعي" } },
    name: {
      en: "Murattab — Smart University Schedule Organizer",
      ar: "مرتب — منظم الجدول الجامعي الذكي",
    },
    tagline: {
      en: "Arabic-first, local-first PWA built for Tafila Technical University students.",
      ar: "تطبيق ويب تقدمي عربي يبدأ من التخزين المحلي لطلاب جامعة الطفيلة التقنية.",
    },
    category: {
      en: "EdTech · Progressive Web App",
      ar: "تقنية التعليم · تطبيق ويب تقدمي",
    },
    shortDescription: {
      en: "An Arabic-first progressive web app designed to transform dense, hard-to-read university timetables into an organized daily schedule with AI-assisted image/PDF import.",
      ar: "تطبيق ويب تقدمي عربي صُمم لتحويل الجداول الجامعية المعقدة إلى تجربة يومية واضحة، مع استيراد ذكي من الصور وملفات PDF.",
    },
    overview: {
      en: "Murattab (مرتب) is an Arabic-first, local-first progressive web application inspired by a real student pain point at Tafila Technical University: transforming crowded academic schedules into an approachable daily companion.",
      ar: "مرتب هو تطبيق ويب تقدمي عربي يعتمد التخزين المحلي، انطلق من مشكلة واقعية يواجهها طلبة جامعة الطفيلة التقنية: تحويل الجداول الدراسية المزدحمة إلى رفيق يومي منظم وسهل القراءة.",
    },
    problem: {
      en: "Traditional university schedules often pack multiple days and times into single table cells, rely on abbreviated day codes and 24-hour formats, and separate theoretical and practical sessions in ways that make daily lecture tracking error-prone.",
      ar: "الجداول الجامعية التقليدية تجمع غالباً أكثر من يوم وموعد داخل الخلية نفسها، وتعتمد اختصارات للأيام ونظام 24 ساعة، وتفصل بين النظري والعملي بطريقة تصعّب متابعة المحاضرات اليومية.",
    },
    solution: {
      en: "Murattab introduces a clean Arabic RTL timetable experience with AI-assisted schedule import from an image or PDF, paired with a human review step before saving locally via IndexedDB.",
      ar: "يقدم مرتب واجهة عربية RTL مرتبة تتيح استيراد الجدول بالذكاء الاصطناعي من صورة أو PDF، مع خطوة مراجعة بشرية للبيانات المستخلصة قبل حفظها محلياً عبر IndexedDB.",
    },
    role: {
      en: "Creator & Developer — product design, bilingual RTL UX, local-first storage architecture, and AI-assisted import workflow.",
      ar: "المؤسس والمطور — تصميم المنتج، وتجربة المستخدم العربية RTL، وهيكلة التخزين المحلي، ومسار الاستيراد الذكي.",
    },
    features: {
      en: [
        "AI-assisted schedule import from an image or PDF",
        "User review and confirmation of extracted data before saving",
        "Today’s lectures overview and next-lecture focus",
        "Structured weekly schedule and academic calendar",
        "Lecture reminders and manual course/session management",
        "Local storage of core schedule data with IndexedDB / Dexie",
        "Arabic RTL layout, mobile-friendly UI, and installable PWA support",
      ],
      ar: [
        "استيراد الجدول بمساعدة الذكاء الاصطناعي من صورة أو ملف PDF",
        "مراجعة المستخدم للبيانات المستخلصة وتعديلها قبل الحفظ",
        "عرض محاضرات اليوم والتركيز على المحاضرة القادمة",
        "جدول أسبوعي منظم وتقويم أكاديمي شهري",
        "تنبيهات المحاضرات وإدارة المواد والشعب يدوياً",
        "تخزين محلي لبيانات الجدول الأساسية عبر IndexedDB / Dexie",
        "دعم كامل للغة العربية RTL وتجربة متجاوبة وقابلة للتثبيت كـ PWA",
      ],
    },
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Google Gemini API",
      "Dexie / IndexedDB",
      "PWA",
    ],
    status: {
      en: "Live app and public source repository",
      ar: "المستودع العام متاح على GitHub؛ رابط العرض الحي قيد اعتماد المالك",
    },
    disclaimer: {
      en: "Feature list reflects documented repository capabilities; device-level PWA behavior may vary across browsers and operating systems.",
      ar: "الميزات المذكورة تعكس التوثيق الموجود في المستودع البرمجي؛ وقد يختلف سلوك التثبيت والتنبيهات باختلاف المتصفح ونظام التشغيل.",
    },
    futureImprovements: {
      en: [
        "Supporting additional Jordanian university timetable formats",
        "Enhanced offline notification reliability across mobile browsers",
      ],
      ar: [
        "دعم صيغ جداول إضافية لجامعات أردنية أخرى",
        "تحسين موثوقية التنبيهات دون اتصال عبر متصفحات الهواتف",
      ],
    },
    githubUrl: "https://github.com/suhaib458/murattab",
    liveUrl: "https://murattab-pi.vercel.app",
    liveUrlApproved: true,
  },
  {
    id: "finx",
    slug: "finx",
    featured: true,
    visualKind: "finx",
    image: { src: "/images/projects/finx.webp", conceptual: true, alt: { en: "FinX financial dashboard interface concept", ar: "تصور واجهة لوحة المعلومات المالية لتطبيق FinX" } },
    name: {
      en: "FinX — AI-Powered Financial & Career Assistant",
      ar: "FinX — المساعد المالي والمهني المدعوم بالذكاء الاصطناعي",
    },
    tagline: {
      en: "Fintech Rally 2026 (University Edition) prototype — Advanced to Phase 2 of 3.",
      ar: "نموذج تحدي الفينتك 2026 (نسخة الجامعات) — تأهل إلى المرحلة الثانية من أصل 3.",
    },
    category: {
      en: "FinTech · AI Product Concept",
      ar: "التقنية المالية · نموذج منتج ذكي",
    },
    shortDescription: {
      en: "An AI-assisted financial and career platform concept helping users interpret financial information, explore planning options, and connect financial health with career tools.",
      ar: "منصة ذكية تجمع بين المساعدة المالية والمهنية لمساعدة المستخدمين على فهم بياناتهم المالية واستكشاف قراراتهم والتخطيط لمسارهم.",
    },
    overview: {
      en: "FinX is a full-stack AI-assisted financial and career platform concept developed for Fintech Rally 2026 — University Edition, where the team advanced to Phase 2 of 3.",
      ar: "FinX هو نموذج منصة متكاملة للمساعدة المالية والمهنية طُور ضمن تحدي الفينتك 2026 — نسخة الجامعات، حيث تأهل الفريق إلى المرحلة الثانية من أصل 3 مراحل.",
    },
    problem: {
      en: "Students and early-career individuals often lack accessible tools that translate raw spending or bank statement data into clear financial insights alongside practical career-growth guidance.",
      ar: "يفتقر الطلبة وحديثو التخرج غالباً إلى أدوات مبسطة تحوّل بيانات المصروفات وكشوفات الحساب إلى رؤى واضحة مرتبطة بخطواتهم المهنية.",
    },
    solution: {
      en: "Led technical execution to build an interactive prototype combining Gemini-based bank statement parsing, financial planning assistance, and career-focused support modules.",
      ar: "قدت التنفيذ التقني لبناء نموذج أولي يجمع بين تحليل كشوفات الحساب عبر Gemini، ودعم التخطيط المالي، وأدوات التوجيه المهني.",
    },
    role: {
      en: "Team Leader & Primary Developer — led the team and executed technical architecture using AI-assisted development workflows.",
      ar: "قائد الفريق والمطور الرئيسي — قيادة الفريق وتنفيذ البنية البرمجية باستخدام مسارات التطوير المدعومة بالذكاء الاصطناعي.",
    },
    features: {
      en: [
        "Financial assistance and guided financial exploration",
        "Bank statement parsing and financial data analysis within prototype scope",
        "Financial planning support workflows",
        "Career-related assistance and alignment tools",
      ],
      ar: [
        "مساعدة مالية تفاعلية واستكشاف القرارات المالية",
        "تحليل البيانات المالية وقراءة كشوفات الحساب ضمن نطاق النموذج",
        "دعم التخطيط المالي الشخصي",
        "أدوات مساعدة وتوجيه مرتبطة بالمسار المهني",
      ],
    },
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "Google Gemini",
      "Firebase",
      "PostgreSQL",
      "Drizzle ORM",
    ],
    status: {
      en: "Prototype · Fintech Rally 2026 (Phase 2 of 3)",
      ar: "نموذج أولي · تحدي الفينتك 2026 (المرحلة 2 من 3)",
    },
    disclaimer: {
      en: "FinX is an educational/competition prototype and does not provide licensed financial advice. Several integrations require additional server and API configuration.",
      ar: "يعد FinX نموذجاً تعليمياً وتنافسياً ولا يقدم استشارات مالية مرخصة. تتطلب بعض التكاملات إعدادات إضافية للخادم والمفاتيح البرمجية.",
    },
    githubUrl: "https://github.com/suhaib458/FinX",
    liveUrlApproved: false,
  },
  {
    id: "finx-marketing",
    slug: "finx-marketing",
    featured: false,
    visualKind: "finx-marketing",
    image: { src: "/images/projects/finx-marketing.webp", alt: { en: "FinX Marketing homepage", ar: "الواجهة الرئيسية لمنصة FinX Marketing" } },
    name: {
      en: "FinX Marketing",
      ar: "FinX Marketing — منصة التسويق الذكي",
    },
    tagline: {
      en: "AI-assisted digital marketing workspace for small and growing businesses.",
      ar: "مساحة عمل تسويقية مدعومة بالذكاء الاصطناعي للمشاريع الصغيرة.",
    },
    category: {
      en: "MarTech · AI Workspace",
      ar: "تقنية التسويق · مساحة عمل ذكية",
    },
    shortDescription: {
      en: "An AI-assisted digital marketing platform designed to help small businesses organize marketing ideas, draft content, and structure campaigns.",
      ar: "منصة تسويق رقمي مدعومة بالذكاء الاصطناعي تساعد المشاريع الصغيرة على تنظيم الأفكار التسويقية وصياغة المحتوى وتخطيط الحملات.",
    },
    overview: {
      en: "FinX Marketing explores how small teams can move from brand context to structured campaign concepts and content drafts in one bilingual interface.",
      ar: "يستكشف FinX Marketing كيف يمكن للفرق الصغيرة الانتقال من تعريف هوية المشروع إلى مسودات محتوى وأفكار حملات منظمة عبر واجهة واحدة.",
    },
    problem: {
      en: "Small businesses often juggle scattered notes and ad-hoc prompts when planning consistent social posts and campaign angles.",
      ar: "تواجه المشاريع الصغيرة صعوبة في توحيد أفكار الحملات وإنتاج محتوى متناسق دون تشتت بين أدوات متعددة.",
    },
    solution: {
      en: "Provides a structured workspace where brand inputs guide idea generation, post concepts, and campaign planning.",
      ar: "يوفر مساحة عمل منظمة تعتمد على مدخلات العلامة التجارية لتوليد أفكار المنشورات وهيكلة الحملات.",
    },
    role: {
      en: "Product & Full-Stack Developer — designed the workflow and implemented the repository architecture.",
      ar: "مطور المنتج والنظام المتكامل — تصميم سير العمل وتنفيذ البنية البرمجية.",
    },
    features: {
      en: [
        "Brand-context-driven campaign idea organization",
        "AI-assisted social post and ad concept drafting",
        "Bilingual responsive workspace interface",
      ],
      ar: [
        "تنظيم أفكار الحملات انطلاقاً من سياق العلامة التجارية",
        "صياغة مسودات المنشورات والمفاهيم الإعلانية بمساعدة الذكاء الاصطناعي",
        "واجهة متجاوبة ثنائية اللغة",
      ],
    },
    technologies: ["React", "JavaScript", "Node.js", "Express", "Firebase"],
    status: {
      en: "Public repository documented",
      ar: "مستودع عام موثق على GitHub",
    },
    githubUrl: "https://github.com/suhaib458/FinX-Marketing",
    liveUrl: "https://fin-x-marketing.vercel.app/",
    liveUrlApproved: true,
  },
  {
    id: "athar",
    slug: "athar",
    featured: false,
    visualKind: "athar",
    image: {"src":"/images/projects/athar.webp","alt":{"en":"ATHAR legislative impact analysis homepage","ar":"الصفحة الرئيسية لمشروع أثر لتحليل الأثر التشريعي"}},
    name: {
      en: "ATHAR | أثَر",
      ar: "أثَر | ATHAR",
    },
    tagline: {
      en: "LegalTech prototype for legislative impact exploration and evidence-backed human review.",
      ar: "نموذج أولي في التقنية القانونية لتحليل أثر التعديلات التشريعية ودعم المراجعة البشرية.",
    },
    category: {
      en: "LegalTech · Prototype",
      ar: "التقنية القانونية · نموذج أولي",
    },
    shortDescription: {
      en: "A hackathon LegalTech prototype exploring how legislative edits ripple across definitions, obligations, and compliance relationships while keeping the human reviewer in control.",
      ar: "نموذج أولي صُمم لاستكشاف أثر التعديلات التشريعية على التعريفات والالتزامات والامتثال مع عرض الأدلة وإبقاء القرار للمراجع البشري.",
    },
    overview: {
      en: "ATHAR (أثَر — From Text to Impact) is an explainable legislative-analysis prototype built to surface cross-article dependencies and compliance touchpoints.",
      ar: "أثَر (من النص إلى الأثر) هو نموذج أولي قابل للتفسير صُمم لإبراز الترابطات بين المواد القانونية ونقاط الامتثال عند اقتراح أي تعديل تشريعي.",
    },
    problem: {
      en: "Modifying a single legislative article can affect definitions, procedures, retention periods, and cross-references across documents that are hard to trace manually.",
      ar: "تعديل مادة تشريعية واحدة قد يؤثر في التعريفات والإجراءات والمدد والإحالات عبر نصوص متعددة يصعب تتبعها يدوياً.",
    },
    solution: {
      en: "Uses a deterministic, rule-based engine and relationship graph in the current demonstration to highlight potential conflicts and display an evidence drawer for human review.",
      ar: "يعتمد النموذج في عرضه الحالي على محرك قواعد حتمي وخريطة علاقات لعرض التنبيهات ودرج الأدلة أمام المراجع البشري.",
    },
    role: {
      en: "Developer & Prototype Builder — built the interactive impact graph, evidence drawer, and bilingual presentation.",
      ar: "مطور وباني النموذج الأولي — بناء خريطة الأثر التفاعلية ودرج الأدلة والواجهة العربية.",
    },
    features: {
      en: [
        "Deterministic rule-based legislative impact demonstration",
        "Relationship ripple map with interactive evidence drawer",
        "Compliance impact checklist and printable decision brief",
      ],
      ar: [
        "محرك قواعد حتمي قابل للتفسير لتحليل أثر التعديلات",
        "خريطة علاقات تفاعلية (ATHAR Ripple) مع درج للأدلة",
        "ملخص أثر الامتثال وموجز قرار قابل للطباعة",
      ],
    },
    technologies: ["Next.js", "TypeScript", "Knowledge Graph UI", "Rule-Based Engine"],
    status: {
      en: "Prototype (Rule-based demonstration; future AI enhancements explored)",
      ar: "نموذج أولي (عرض يعتمد القواعد الحتمية مع قابلية التطوير المستقبلي)",
    },
    disclaimer: {
      en: "Strictly a prototype for decision-support exploration. It does not replace a lawyer, does not represent official legislation, and its current demo relies on a rule-based engine rather than live legal AI inference.",
      ar: "هذا المشروع نموذج أولي لدعم المراجعة فقط؛ لا يُعد بديلاً عن المحامي ولا يمثل تشريعاً رسمياً، ويعتمد عرضه الحالي على محرك قواعد حتمي وليس على نموذج ذكاء اصطناعي قانوني حي.",
    },
    githubUrl: "https://github.com/suhaib458/athar",
    liveUrl: "https://athar-ai-github-repo.vercel.app/",
    liveUrlApproved: true,
  },
  {
    id: "mb-barber-shop",
    slug: "mb-barber-shop",
    featured: false,
    visualKind: "mb-barber",
    image: { src: "/images/projects/mb-barber.webp", conceptual: true, alt: { en: "MB Barber Shop website design concept", ar: "تصور تصميم موقع MB Barber Shop للحلاقة" } },
    name: {
      en: "MB Barber Shop",
      ar: "MB Barber Shop — تجربة حجز ثنائية اللغة",
    },
    tagline: {
      en: "Bilingual Arabic/English barber showcase and appointment booking PWA.",
      ar: "موقع وتطبيق حجز مواعيد ثنائي اللغة (عربي/إنجليزي) لصالون حلاقة.",
    },
    category: {
      en: "Web App · Bilingual PWA",
      ar: "تطبيق ويب · PWA ثنائي اللغة",
    },
    shortDescription: {
      en: "A bilingual Arabic-first/English barber website and booking flow built as a responsive Progressive Web App.",
      ar: "موقع ويب ثنائي اللغة وتجربة حجز مواعيد متجاوبة وقابلة للتثبيت كـ PWA.",
    },
    overview: {
      en: "MB Barber Shop is a bilingual booking experience structured around dedicated Arabic and English routes, slot collision checks, and an installable PWA shell.",
      ar: "تجربة حجز مواعيد ثنائية اللغة مبنية على مسارات مخصصة للعربية والإنجليزية مع تحقق من المواعيد وتجربة PWA.",
    },
    problem: {
      en: "Local service businesses need a fast, mobile-first booking interface that feels natural in Arabic while remaining accessible in English.",
      ar: "تحتاج المشاريع المحلية إلى تجربة حجز سريعة على الهاتف تبدو طبيعية باللغة العربية ومتاحة أيضاً بالإنجليزية.",
    },
    solution: {
      en: "Implemented a Next.js App Router bilingual interface with server-routed booking requests and Firebase-ready transaction rules.",
      ar: "تطوير واجهة ثنائية اللغة باستخدام Next.js مع مسار خادم للطلبات وقواعد جاهزة للربط مع Firebase.",
    },
    role: {
      en: "Frontend & App Developer — bilingual UI, booking flow architecture, and PWA configuration.",
      ar: "مطور الواجهات والتطبيق — تصميم الواجهة ثنائية اللغة وبنية الحجز وتهيئة PWA.",
    },
    features: {
      en: [
        "Dedicated Arabic (/ar) and English (/en) experiences",
        "Responsive slot selection and server-validated booking route",
        "Installable PWA manifest and offline screen",
      ],
      ar: [
        "تجربة مخصصة باللغتين العربية (/ar) والإنجليزية (/en)",
        "اختيار المواعيد والتحقق عبر مسار الخادم",
        "دعم التثبيت كـ PWA وشاشة عدم الاتصال",
      ],
    },
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Firebase", "PWA"],
    status: {
      en: "Public repository (Demo mode unless production Firebase credentials are configured)",
      ar: "مستودع عام (يعمل بوضع العرض التجريبي ما لم تُضبط مفاتيح Firebase الإنتاجية)",
    },
    disclaimer: {
      en: "Production booking persistence requires deployed Firebase credentials; repository runs in demo mode without live environment secrets.",
      ar: "الحجز الإنتاجي الدائم يتطلب تفعيل إعدادات Firebase؛ ويعمل المستودع في الوضع التجريبي دون مفاتيح الخادم الحية.",
    },
    githubUrl: "https://github.com/suhaib458/MB-Barber-Shop",
    liveUrlApproved: false,
  },
  {
    id: "ranosh-casting",
    slug: "ranosh-casting",
    featured: false,
    visualKind: "ranosh",
    image: {"src":"/images/projects/ranosh.webp","alt":{"en":"Ranosh Casting Agency homepage","ar":"الصفحة الرئيسية لوكالة رنوش كاستنق"}},
    name: {
      en: "Ranosh Casting Agency",
      ar: "وكالة رنوش للكاستينج (Ranosh Casting Agency)",
    },
    tagline: {
      en: "Responsive talent casting platform with structured directory and inquiry flows.",
      ar: "منصة متجاوبة لعرض المواهب وتنظيم طلبات الكاستينج.",
    },
    category: {
      en: "Client Web Platform",
      ar: "منصة ويب",
    },
    shortDescription: {
      en: "A responsive talent casting platform featuring a structured talent directory, browsing experience, and casting inquiry flows.",
      ar: "منصة لعرض المواهب وتصنيفها مع تجربة تصفح متجاوبة ومسارات واضحة لطلبات الكاستينج.",
    },
    overview: {
      en: "Built to help a casting agency present talent profiles cleanly across devices and streamline casting inquiries.",
      ar: "صُممت لمساعدة وكالة كاستينج على عرض ملفات المواهب بوضوح وتسهيل تلقي طلبات الكاستينج.",
    },
    problem: {
      en: "Casting directors and clients need quick filtering and clean visual presentation when browsing talent directories on mobile or desktop.",
      ar: "يحتاج مسؤولو الكاستينج إلى تصفح سريع وعرض بصري منظم لملفات المواهب عبر الهاتف وسطح المكتب.",
    },
    solution: {
      en: "Designed a responsive talent directory layout paired with structured casting inquiry flows.",
      ar: "تصميم دليل مواهب متجاوب مع نماذج ومسارات واضحة للتواصل وطلبات الكاستينج.",
    },
    role: {
      en: "Web Developer — directory UI, responsive layout, and inquiry flow implementation.",
      ar: "مطور ويب — بناء واجهة الدليل، والتصميم المتجاوب، ومسارات الاستفسار.",
    },
    features: {
      en: [
        "Structured talent directory and category browsing",
        "Responsive profile cards for desktop and mobile",
        "Dedicated casting inquiry workflow",
      ],
      ar: [
        "دليل مواهب منظم وتصفح حسب الفئات",
        "بطاقات ملفات شخصية متجاوبة للهاتف وسطح المكتب",
        "مسار مخصص لطلبات الكاستينج",
      ],
    },
    technologies: ["React", "TypeScript", "Responsive Web Design"],
    status: {
      en: "Public website",
      ar: "موقع متاح على الإنترنت",
    },
    liveUrl: "https://m-r-cast-new.vercel.app/",
    liveUrlApproved: true,
  },
  {
    id: "mohammad-joudeh",
    slug: "mohammad-joudeh",
    featured: false,
    visualKind: "joudeh",
    image: {"src":"/images/projects/joudeh.webp","alt":{"en":"Mohammad Joudeh actor and commercial model portfolio","ar":"معرض أعمال محمد جودة للتمثيل والإعلانات"}},
    name: {
      en: "Mohammad Joudeh — Actor & Commercial Model",
      ar: "محمد جودة — موقع ممثل وعارض إعلانات",
    },
    tagline: {
      en: "Editorial portfolio built for an Amman-based actor and commercial model.",
      ar: "موقع تعريفي بأسلوب تحريري لممثل وعارض إعلانات تجارية في عمّان.",
    },
    category: {
      en: "Personal Portfolio Website",
      ar: "موقع تعريفي شخصي",
    },
    shortDescription: {
      en: "A dark/light themeable personal portfolio website showcasing acting work, commercial profile, strengths, and contact channels.",
      ar: "موقع تعريفي متكامل يعرض الأعمال التمثيلية والملف الشخصي والخبرات مع دعم تبديل المظهر وقنوات التواصل.",
    },
    overview: {
      en: "Designed and built a dedicated portfolio website for Mohammad Joudeh, an actor and commercial model based in Amman, Jordan.",
      ar: "تصميم وتطوير موقع تعريفي مخصص للممثل وعارض الإعلانات محمد جودة في عمّان، الأردن.",
    },
    problem: {
      en: "Creative talent need a focused, fast-loading web presence where casting directors can quickly review profile details, work highlights, and contact options.",
      ar: "يحتاج المبدعون والممثلون إلى حضور رقمي سريع ومركز يتيح لجهات الإنتاج الاطلاع على السيرة والأعمال والتواصل بسهولة.",
    },
    solution: {
      en: "Created a structured multi-section portfolio with theme switching, responsive navigation, and dedicated profile and work sections.",
      ar: "بناء موقع منظم بأقسام واضحة للملف الشخصي والأعمال والخدمات والتواصل مع قائمة متجاوبة وتبديل للمظهر.",
    },
    role: {
      en: "Designer & Developer — layout architecture, typography, theme toggle, and deployment.",
      ar: "مصمم ومطور — هيكلة التخطيط، وتنسيق الخطوط، وتبديل المظهر، والنشر.",
    },
    features: {
      en: [
        "Responsive editorial sections (About, Profile, Work, Services, Contact)",
        "Dark and light theme toggle",
        "Mobile drawer navigation",
      ],
      ar: [
        "أقسام تحريرية متجاوبة (نبذة، الملف، الأعمال، الخدمات، التواصل)",
        "تبديل بين المظهر الداكن والفاتح",
        "قائمة تنقل متجاوبة للهواتف",
      ],
    },
    technologies: ["HTML", "CSS", "JavaScript", "Netlify"],
    status: {
      en: "Live public website (verified HTTP 200)",
      ar: "موقع منشور ومتاح (تم التحقق من استجابته)",
    },
    liveUrl: "https://creative-peony-612b29.netlify.app/",
    liveUrlApproved: true,
  },
  {
    id: "haneen-baccouch",
    slug: "haneen-baccouch",
    featured: false,
    visualKind: "baccouch",
    image: {"src":"/images/projects/baccouch.webp","alt":{"en":"Haneen Baccouch editorial personal showcase","ar":"موقع حنين بكوش الشخصي"}},
    name: {
      en: "Haneen Baccouch — Editorial Personal Showcase",
      ar: "حنين بكّوش — واجهة عرض شخصية",
    },
    tagline: {
      en: "Minimal editorial personal showcase with dark/light styling and social connection.",
      ar: "واجهة عرض شخصية بأسلوب تحريري أنيق وتجربة تصفح متجاوبة.",
    },
    category: {
      en: "Editorial Showcase",
      ar: "موقع تعريفي تحريري",
    },
    shortDescription: {
      en: "A refined, chapter-based personal showcase website built with React and smooth scroll-triggered section transitions.",
      ar: "موقع تعريفي شخصي بأسلوب فصول تحريرية أنيقة وحركة انتقال ناعمة مع التمرير.",
    },
    overview: {
      en: "Built an editorial personal web presence for Haneen Baccouch featuring serif display typography, atmospheric section chapters, and direct social connection.",
      ar: "تطوير واجهة عرض شخصية لحنين بكّوش تعتمد الخطوط الكلاسيكية الهادئة وتنسيق الفصول المتدرج.",
    },
    problem: {
      en: "Personal showcases require calm visual pacing and typography that highlights identity without clutter.",
      ar: "تتطلب المواقع الشخصية إيقاعاً بصرياً هادئاً وتنسيقاً للخطوط يبرز الهوية دون ازدحام.",
    },
    solution: {
      en: "Developed a React-based single-page editorial experience with framed accent containers and clean mobile responsiveness.",
      ar: "تطوير تجربة صفحة واحدة بـ React مع إطارات بصرية أنيقة وتجاوب كامل مع الهواتف.",
    },
    role: {
      en: "Web Designer & Developer — visual layout, motion pacing, and Netlify deployment.",
      ar: "مصمم ومطور ويب — التخطيط البصري، وضبط الحركة، والنشر على Netlify.",
    },
    features: {
      en: [
        "Chapter-indexed editorial layout",
        "Subtle scroll-triggered reveal animations",
        "Responsive typography and direct social CTA",
      ],
      ar: [
        "تنسيق تحريري مقسّم إلى فصول واضحة",
        "حركات ظهور هادئة عند التمرير",
        "خطوط متجاوبة ورابط تواصل مباشر",
      ],
    },
    technologies: ["React", "Tailwind CSS", "Motion", "Netlify"],
    status: {
      en: "Live public website (verified HTTP 200)",
      ar: "موقع منشور ومتاح (تم التحقق من استجابته)",
    },
    liveUrl: "https://haneen-baccouch.netlify.app/",
    liveUrlApproved: true,
  },

  {
    "id": "datamind",
    "slug": "datamind",
    "featured": false,
    "visualKind": "datamind",
    "name": {
      "en": "DataMind — Data Science Automation",
      "ar": "DataMind — أتمتة علم البيانات"
    },
    "tagline": {
      "en": "A planned workflow for data exploration and machine learning.",
      "ar": "مسار عمل مخطط لاستكشاف البيانات وتعلم الآلة."
    },
    "category": {
      "en": "Data Science · Machine Learning",
      "ar": "علم البيانات · تعلم الآلة"
    },
    "shortDescription": {
      "en": "An in-development data science project intended to assist with dataset preparation, exploratory analysis and model evaluation.",
      "ar": "مشروع علم بيانات قيد التطوير يهدف إلى المساعدة في إعداد مجموعات البيانات والتحليل الاستكشافي وتقييم النماذج."
    },
    "overview": {
      "en": "DataMind explores how a reproducible workflow can help turn messy tabular data into understandable analyses and experiments. The project is in its planning and early development stage; the intended workflow is not presented as a finished product.",
      "ar": "يستكشف DataMind كيف يمكن لمسار عمل قابل للتكرار أن يحوّل البيانات الجدولية غير المنظمة إلى تحليلات وتجارب مفهومة. المشروع في مرحلة التخطيط والتطوير الأولي، ولا يُعرض بوصفه منتجًا مكتملًا."
    },
    "problem": {
      "en": "Raw datasets can include missing values, inconsistent formats and unclear quality. Meaningful model evaluation requires transparent preparation and validation.",
      "ar": "قد تتضمن البيانات الأولية قيمًا مفقودة وتنسيقات غير متسقة ومشكلات جودة. يتطلب تقييم النماذج إعدادًا وتحققًا واضحين."
    },
    "solution": {
      "en": "The planned approach separates ingestion, cleaning, exploration and model evaluation, so that decisions and results can be reviewed rather than treated as a black box.",
      "ar": "يقسم النهج المخطط العمل إلى إدخال البيانات وتنظيفها واستكشافها وتقييم النماذج، بحيث تكون القرارات والنتائج قابلة للمراجعة."
    },
    "role": {
      "en": "Project creator and developer.",
      "ar": "صاحب فكرة المشروع والمطور."
    },
    "features": {
      "en": [],
      "ar": []
    },
    "technologies": [],
    "status": {
      "en": "Early development / planning. No public benchmark or live demo is claimed.",
      "ar": "التطوير الأولي والتخطيط. لا توجد نتائج قياس منشورة أو نسخة تجريبية عامة مؤكدة."
    },
    "futureImprovements": {
      "en": [
        "Develop reproducible dataset preparation and analysis.",
        "Implement and evaluate models on documented datasets.",
        "Publish reproducible tests and results when available."
      ],
      "ar": [
        "تطوير خطوات إعداد وتحليل البيانات القابلة للتكرار.",
        "تنفيذ النماذج وتقييمها على مجموعات بيانات موثقة.",
        "نشر الاختبارات والنتائج القابلة للتكرار عند توفرها."
      ]
    }
  },
  {
    "id": "personal-portfolio",
    "slug": "personal-portfolio",
    "featured": false,
    "visualKind": "portfolio",
    "name": {
      "en": "Personal Portfolio — Suhaib Abuafifeh",
      "ar": "حافظة الأعمال الشخصية — صهيب أبو عفيفه"
    },
    "tagline": {
      "en": "A bilingual editorial portfolio showcasing projects and learning.",
      "ar": "حافظة أعمال تحريرية ثنائية اللغة تعرض المشاريع والتعلم."
    },
    "category": {
      "en": "Web Development · Personal Website",
      "ar": "تطوير الويب · موقع شخصي"
    },
    "shortDescription": {
      "en": "This bilingual portfolio presents my AI and data science projects, education, credentials and contact information through an interactive editorial interface.",
      "ar": "تعرض حافظة الأعمال ثنائية اللغة مشاريعي في الذكاء الاصطناعي وعلم البيانات والتعليم والشهادات وطرق التواصل من خلال واجهة تحريرية تفاعلية."
    },
    "overview": {
      "en": "The site combines an original beige and burgundy visual identity with Arabic RTL and English LTR content. Portfolio content is maintained in structured data files, with case studies, accessible navigation and credentials.",
      "ar": "يجمع الموقع بين هوية بصرية باللون البيج والعنابي ومحتوى عربي من اليمين إلى اليسار وإنجليزي من اليسار إلى اليمين. تُدار بيانات الحافظة في ملفات منظمة تشمل دراسات المشاريع والتنقل والشهادات."
    },
    "problem": {
      "en": "A portfolio should explain projects and skills clearly while making bilingual content easy to discover and navigate.",
      "ar": "ينبغي أن توضّح حافظة الأعمال المشاريع والمهارات وتسهّل اكتشاف المحتوى ثنائي اللغة والتنقل فيه."
    },
    "solution": {
      "en": "A Next.js site with localized routes, interactive name and portrait effects, project case studies, credential filters and a contact form.",
      "ar": "موقع Next.js بمسارات محلية وتأثيرات تفاعلية للاسم والصورة ودراسات للمشاريع ومرشحات للشهادات ونموذج للتواصل."
    },
    "role": {
      "en": "Portfolio owner and product developer.",
      "ar": "صاحب الحافظة ومطور المنتج."
    },
    "features": {
      "en": [
        "English and Arabic content with matching text direction",
        "Interactive portrait reveal and project previews",
        "Dedicated project case studies and credential filters",
        "Contact form and social links"
      ],
      "ar": [
        "محتوى عربي وإنجليزي باتجاه مناسب لكل لغة",
        "إظهار تفاعلي للصورة ومعاينات المشاريع",
        "دراسات مشاريع مستقلة ومرشحات للشهادات",
        "نموذج تواصل وروابط اجتماعية"
      ]
    },
    "technologies": [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Vercel"
    ],
    "status": {
      "en": "Published personal website.",
      "ar": "موقع شخصي منشور."
    }
  }
,
];
