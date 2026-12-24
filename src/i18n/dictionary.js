// UI copy. Both languages share the same shape; add a key to both.
import { site } from "../data/site";

const en = {
  nav: { "/": "Home", "/about": "About", "/skills": "Skills", "/projects": "Projects", "/contact": "Contact" },
  navbar: {
    talk: "Let's Talk",
    open: "Open menu",
    close: "Close menu",
    switchTo: "العربية",
    switchLabel: "Switch to Arabic",
  },
  cursor: { view: "VIEW" },
  hero: {
    status: "Available for Freelance",
    role: "Backend Developer (Node.js)",
    greeting: "Hi, I'm Abdelrahman Ibrahim.",
    titleStart: "I build",
    titleAccent: "real, working",
    titleEnd: "web products.",
    intro:
      "Backend Developer specializing in Node.js and Express.js, with strong working knowledge of React.js and Next.js and currently building with Java and Spring Boot. Final-year Computer Science student (expected 2027) with 5+ end-to-end freelance projects and ~1 year of WordPress development, focused on complete, production-grade systems.",
    primary: "View My Work",
    secondary: "Let's Work Together",
    cv: "Download CV",
    graduating: "Graduating",
    photoAlt: "Portrait of Abdelrahman Ibrahim",
    stats: [
      { value: "5+", label: "freelance projects" },
      { value: "~1 yr", label: "WordPress development" },
      { value: String(site.graduationYear), label: "expected graduation" },
    ],
  },
  marquee: ["NEXT.JS", "REACT", "NODE.JS", "WORDPRESS", "UI/UX", "DASHBOARDS", "AUTOMATION"],
  build: {
    label: "Capabilities",
    title: "What I Build",
    description: "A quick overview so you can see what fits your project — without reading every case study.",
  },
  featured: { label: "Selected Work", title: "Featured Projects", all: "View all projects" },
  process: {
    label: "How I Work",
    title: "From Idea to Deployment",
    description:
      "A project moves through the same seven stages whether it's a full-stack app or a business website — click a stage to see how.",
  },
  cta: {
    title: "Have an idea? Let's turn it into a real product.",
    text: "Whether it's a full-stack application, a business website, or a WordPress build — I'm happy to talk through what you need.",
    button: "Let's Work Together",
  },
  about: {
    eyebrow: "About Me",
    title: "Final-year CS student, building full-stack products in the meantime.",
    paragraphs: [
      `I'm a Computer Science student expected to graduate in ${site.graduationYear}, and a Full-Stack Web Developer. My main stack is React.js on the frontend and Node.js with Express.js on the backend, connected through REST APIs. I'm comfortable working with both SQL and NoSQL databases, and I've deployed projects across several hosting platforms — Vercel, Netlify, Railway, Render, and Hostinger.`,
      "Alongside application development, I have around a year of practical experience building websites with WordPress and Elementor — business sites, landing pages, and everything in between, deployed and managed end-to-end, including on Hostinger/cPanel.",
      "I've completed more than 5 freelance projects so far, and I care about the parts of the job that don't show up in a screenshot: responsive design, clean implementation, SEO fundamentals, and actually understanding what a client needs before writing code. I'm continuously working on improving my skills as a developer.",
    ],
    trainingLabel: "Training & Education",
    trainingTitle: "A commitment to continuous learning",
  },
  projects: {
    label: "Portfolio",
    title: "Projects",
    description: "Full-stack applications, business websites, and everything in between.",
    filterLabel: "Filter projects by category",
    categories: { all: "All Projects", fullstack: "Full-Stack", frontend: "Frontend & Business Sites" },
    badges: { fullstack: "Full-Stack", frontend: "Frontend" },
    empty: "No projects in this category yet.",
    caseStudy: "Case Study",
    live: "Live Site",
    preview: "preview",
    onGithub: "on GitHub",
  },
  caseStudy: {
    back: "Back to all projects",
    features: "Key Features",
    role: "My Role",
    stack: "Stack",
    visit: "Visit Live Site",
    github: "View on GitHub",
  },
  skills: {
    label: "Tech Stack",
    title: "My Technical Toolkit",
    description: "The technologies and tools I use to take a project from an idea to something live and working.",
  },
  contact: {
    eyebrow: "Get In Touch",
    title: "Have a project in mind?",
    intro:
      "I'm always happy to discuss new projects and ideas — whether it's a full-stack application, a business website, or a WordPress build. Reach out through whichever channel is easiest for you.",
    email: "Email",
    phone: "Phone",
    whatsapp: "WhatsApp",
    chat: "Chat directly",
    also: "Also find me on",
  },
  footer: {
    blurb:
      "Full-Stack Web Developer building React.js & Node.js applications, plus WordPress sites for clients who need to launch fast.",
    navigate: "Navigate",
    connect: "Connect",
    rights: "All rights reserved.",
    built: "Built with Next.js & Tailwind CSS",
  },
};

const ar = {
  nav: { "/": "الرئيسية", "/about": "نبذة عني", "/skills": "المهارات", "/projects": "المشاريع", "/contact": "تواصل معي" },
  navbar: {
    talk: "لنتحدث",
    open: "فتح القائمة",
    close: "إغلاق القائمة",
    switchTo: "EN",
    switchLabel: "التبديل إلى الإنجليزية",
  },
  cursor: { view: "عرض" },
  hero: {
    status: "متاح للعمل الحر",
    role: "مطوّر Backend (Node.js)",
    greeting: "أهلًا، أنا عبدالرحمن إبراهيم.",
    titleStart: "أبني منتجات ويب",
    titleAccent: "حقيقية",
    titleEnd: "تعمل بالفعل.",
    intro:
      "مطوّر Backend متخصص في Node.js وExpress.js، ولديّ معرفة عملية قوية بـ React.js وNext.js، وأعمل حاليًا على البناء باستخدام Java وSpring Boot. طالب في السنة النهائية بعلوم الحاسب (التخرج المتوقع 2027)، أنجزت أكثر من 5 مشاريع حرة من البداية إلى النهاية، ولديّ نحو عام من تطوير WordPress، وأركّز على الأنظمة المتكاملة الجاهزة للإنتاج.",
    primary: "شاهد أعمالي",
    secondary: "لنعمل معًا",
    cv: "تحميل السيرة الذاتية",
    graduating: "التخرج",
    photoAlt: "صورة عبدالرحمن إبراهيم",
    stats: [
      { value: "+5", label: "مشاريع حرة" },
      { value: "~1", label: "عام في تطوير WordPress" },
      { value: String(site.graduationYear), label: "التخرج المتوقع" },
    ],
  },
  marquee: ["NEXT.JS", "REACT", "NODE.JS", "WORDPRESS", "UI/UX", "لوحات التحكم", "الأتمتة"],
  build: {
    label: "الإمكانيات",
    title: "ماذا أبني",
    description: "نظرة سريعة لتعرف ما يناسب مشروعك دون قراءة كل دراسة حالة.",
  },
  featured: { label: "أعمال مختارة", title: "مشاريع مميزة", all: "عرض كل المشاريع" },
  process: {
    label: "طريقة عملي",
    title: "من الفكرة إلى الإطلاق",
    description:
      "يمر كل مشروع بالمراحل السبع نفسها، سواء كان تطبيقًا متكاملًا أو موقعًا تجاريًا. اضغط على أي مرحلة لتعرف تفاصيلها.",
  },
  cta: {
    title: "لديك فكرة؟ لنحوّلها إلى منتج حقيقي.",
    text: "سواء كان تطبيقًا متكاملًا أو موقعًا تجاريًا أو موقع WordPress، يسعدني أن نناقش ما تحتاج إليه.",
    button: "لنعمل معًا",
  },
  about: {
    eyebrow: "نبذة عني",
    title: "طالب علوم حاسب في سنته النهائية، وأبني في الأثناء منتجات ويب متكاملة.",
    paragraphs: [
      `أنا طالب علوم حاسب، ومن المتوقع تخرجي عام ${site.graduationYear}، وأعمل مطوّر ويب Full-Stack. أعتمد أساسًا على React.js في الواجهة الأمامية وNode.js مع Express.js في الخلفية، وأربط بينهما عبر REST APIs. أتعامل بارتياح مع قواعد البيانات العلائقية وغير العلائقية (SQL وNoSQL)، ونشرت مشاريع على عدة منصات استضافة: Vercel وNetlify وRailway وRender وHostinger.`,
      "إلى جانب تطوير التطبيقات، لديّ نحو عام من الخبرة العملية في بناء المواقع باستخدام WordPress وElementor، من مواقع الشركات وصفحات الهبوط وغيرها، مع نشرها وإدارتها بالكامل، ومنها على Hostinger/cPanel.",
      "أنجزت حتى الآن أكثر من 5 مشاريع حرة، وأهتم بالجوانب التي لا تظهر في لقطة الشاشة: التصميم المتجاوب، والتنفيذ النظيف، وأساسيات تحسين محركات البحث، وفهم احتياج العميل فعلًا قبل كتابة الكود. وأعمل باستمرار على تطوير مهاراتي.",
    ],
    trainingLabel: "التدريب والتعليم",
    trainingTitle: "التزام بالتعلم المستمر",
  },
  projects: {
    label: "معرض الأعمال",
    title: "المشاريع",
    description: "تطبيقات متكاملة ومواقع تجارية وكل ما بينهما.",
    filterLabel: "تصفية المشاريع حسب التصنيف",
    categories: { all: "كل المشاريع", fullstack: "Full-Stack", frontend: "الواجهات والمواقع التجارية" },
    badges: { fullstack: "Full-Stack", frontend: "واجهة أمامية" },
    empty: "لا توجد مشاريع في هذا التصنيف بعد.",
    caseStudy: "دراسة الحالة",
    live: "زيارة الموقع",
    preview: "معاينة",
    onGithub: "على GitHub",
  },
  caseStudy: {
    back: "العودة إلى كل المشاريع",
    features: "أبرز المزايا",
    role: "دوري",
    stack: "التقنيات",
    visit: "زيارة الموقع",
    github: "عرض على GitHub",
  },
  skills: {
    label: "التقنيات",
    title: "أدواتي التقنية",
    description: "التقنيات والأدوات التي أستخدمها لنقل المشروع من فكرة إلى منتج منشور يعمل.",
  },
  contact: {
    eyebrow: "تواصل معي",
    title: "هل لديك مشروع في ذهنك؟",
    intro:
      "يسعدني دائمًا مناقشة المشاريع والأفكار الجديدة، سواء كان تطبيقًا متكاملًا أو موقعًا تجاريًا أو موقع WordPress. تواصل معي عبر الوسيلة الأسهل لك.",
    email: "البريد الإلكتروني",
    phone: "الهاتف",
    whatsapp: "واتساب",
    chat: "محادثة مباشرة",
    also: "تجدني أيضًا على",
  },
  footer: {
    blurb:
      "مطوّر ويب Full-Stack أبني تطبيقات بـ React.js وNode.js، ومواقع WordPress للعملاء الذين يريدون الإطلاق سريعًا.",
    navigate: "التنقل",
    connect: "تواصل",
    rights: "جميع الحقوق محفوظة.",
    built: "بُني باستخدام Next.js وTailwind CSS",
  },
};

export const dictionary = { en, ar };
