// Project data — the single source of truth for both the projects grid and
// the individual case-study pages. To add a new project, add an object here;
// set `caseStudy: true` and it will automatically get its own /projects/[slug] page.
//
// Images: every project points at /public/images/projects/<slug>.jpg.
// Replace those files directly — no other code changes needed.

export const projects = [
  {
    slug: "clinic-management-system",
    title: "Clinic Management System",
    tagline: "A complete, role-based clinic management platform",
    category: "fullstack",
    featured: true,
    caseStudy: true,
    description:
      "A full-stack, multi-specialty clinic management system covering the complete patient journey — from reception and specialty queues to diagnosis, prescriptions, pharmacy, radiology, and real-time MongoDB-backed admin analytics.",
    longDescription:
      "Built to model a real multi-specialty medical center rather than a single-doctor demo. Patients exist strictly as database records with auto-generated serial numbers (CL-000001, ...) and no login or role, while five staff roles — ADMIN, RECEPTIONIST, DOCTOR, PHARMACIST, and RADIOLOGY — operate through JWT + bcrypt authentication with server-enforced RBAC. Visits carry the specialty rather than the patient, enabling automatic active-doctor assignment, specialty-partitioned queues with urgent-priority handling, and a server-enforced visit status machine. Includes multi-item prescriptions with full or per-item pharmacy dispensing, a complete radiology request-to-result workflow, a real-record patient timeline, audit logging for every state-changing action, and an Admin console with date-range analytics, Helmet, CORS allow-list, rate limiting, and Mongo query sanitization.",
    role: "Full-Stack Developer — designed the data models, built the REST API, and implemented every role-specific dashboard.",
    features: [
      "5 staff roles (ADMIN, RECEPTIONIST, DOCTOR, PHARMACIST, RADIOLOGY) with server-enforced JWT + bcrypt RBAC",
      "Patient registration with auto-generated serial numbers (CL-000001, ...) and complete visit/prescription/radiology timeline",
      "Automatic active-doctor assignment by specialty and specialty-partitioned queues with urgent-priority handling",
      "Multi-item prescriptions with full or per-item pharmacy dispensing and full radiology request-to-result workflow",
      "Admin console with doctor, specialty, and user management plus MongoDB-backed analytics and date-range charts",
      "Audit log for every state-changing action, Helmet, CORS allow-list, rate limiting, and Mongo query sanitization",
    ],
    techStack: ["Next.js", "Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "RBAC"],
    image: "/images/projects/clinic-management-system-cover.png",
    liveUrl: null,
    githubUrl: "https://github.com/abdocs2004/abdocs2004-Clinic-Management-System",
  },
  {
    slug: "hugra-student-housing",
    title: "Hugra — Student Housing",
    tagline: "Full-stack student accommodation platform",
    category: "fullstack",
    featured: true,
    caseStudy: true,
    description:
      "A free student housing platform connecting students from 5 Greater Cairo universities with nearby property owners — featuring direct owner-student agreements with zero in-platform payments or commissions.",
    longDescription:
      "Hugra is a free student accommodation platform connecting students across 5 Greater Cairo universities (Modern Academy Maadi, Cairo University, Helwan University, Ain Shams University, and Al-Azhar University) with nearby housing owners. There are no in-platform payments or commissions: rent is recorded as an agreement between the owner and the student, and payment is settled directly between them. Built with a Node.js (ESM), Express, MySQL/MariaDB, Socket.io, and Zod backend, paired with a React 19, TypeScript, Vite, Tailwind v4, and Leaflet (OpenStreetMap) frontend, and integrated with Cloudinary, SMTP, Google Sign-In, and optional Firebase FCM and Redis.",
    role: "Contributed as a full-stack developer within a small team for our graduation project.",
    features: [
      "Connects students from 5 Greater Cairo universities with nearby housing owners",
      "Zero commissions or in-platform payments — direct agreement records between owner and student",
      "Interactive maps with Leaflet (OpenStreetMap) and real-time messaging via Socket.io",
      "Google Sign-In, Cloudinary media uploads, SMTP email, and optional Firebase FCM & Redis",
    ],
    techStack: ["React 19", "TypeScript", "Vite", "Tailwind v4", "Node.js", "Express", "MySQL/MariaDB", "Socket.io", "Zod", "Leaflet"],
    image: "/images/projects/hugrah.png",
    liveUrl: "https://hujrah-xi.vercel.app/",
    githubUrl: "https://github.com/abdocs2004/hujrah",
  },
  {
    slug: "albaraka-cashier",
    title: "AlBarakaPOS — Bakery & Pastry POS",
    tagline: "Offline-first Windows desktop POS & management system",
    category: "fullstack",
    featured: false,
    caseStudy: true,
    description:
      "An integrated Point of Sale (POS) and management system for a bakery and pastry shop — a full-Arabic (RTL) offline-first Windows desktop app with a local SQLite database.",
    longDescription:
      "AlBarakaPOS is a complete Point of Sale and shop management desktop application built for a bakery and pastry business. Designed as an offline-first Windows application with a full Arabic (RTL) interface, it stores all data locally on the shop's machine using SQLite (better-sqlite3) to guarantee speed, data security, and uninterrupted daily operations without relying on an internet connection.",
    role: "Full-Stack Desktop Developer — built the Electron architecture, React + TypeScript UI, and local SQLite database layer.",
    features: [
      "Offline-first Windows desktop application with zero internet dependency",
      "Full Arabic (RTL) user interface tailored for daily cashier workflows",
      "Local SQLite (better-sqlite3) database for fast, reliable, and secure storage",
      "Integrated POS billing, inventory, and shop management",
    ],
    techStack: ["Electron", "React", "TypeScript", "Tailwind CSS", "SQLite"],
    image: "/images/projects/cashier.png",
    liveUrl: null,
    githubUrl: "https://github.com/abdocs2004/albaraka-cashier",
  },
  {
    slug: "thabat-protection-suite",
    title: "Thabat — Online Protection & Recovery",
    tagline: "Web platform & protection suite for Android and Windows",
    category: "fullstack",
    featured: false,
    caseStudy: true,
    description:
      "A web platform distributing a mobile and desktop protection & recovery suite — featuring a free on-device Android app and a Windows (.exe) installer to block harmful content.",
    longDescription:
      "Thabat is a web platform providing direct downloads for an integrated online protection and recovery suite for both Android and Windows (.exe). The free Android application blocks explicit content and inappropriate ads on-screen in real time and guides users through a day-by-day recovery journey—all running locally on the device with no account required.",
    role: "Developer — built the web platform and distribution hub for the Android and Windows (.exe) protection suite.",
    features: [
      "Web distribution hub with direct downloads for Android and Windows (.exe)",
      "Real-time on-screen blocking of explicit content and inappropriate ads",
      "Day-by-day recovery tracking completely on-device with no account required",
      "Family-safe protection designed for both personal and household use",
    ],
    techStack: ["Web Platform", "Android", "Windows (.exe)", "Privacy-First"],
    image: "/images/projects/thabat.png",
    liveUrl: "https://thabat-site-one.vercel.app/",
    githubUrl: "https://github.com/abdocs2004/thabat-site",
  },
  {
    slug: "field-operations-management-system",
    title: "Field Operations Management System (منصة توثيق العمليات الميدانية)",
    tagline: "Field Operations Management & Verification Platform",
    category: "fullstack",
    featured: true,
    caseStudy: true,
    description:
      "A full-stack MVP for organizations that need to capture field activity and produce verifiable electronic receipts. The Arabic-first frontend is RTL and provides public pages alongside authenticated field and administration workflows.",
    longDescription:
      "An authenticated field user records an operation from the field. The backend assigns a unique receipt number, generates a QR code containing the verification URL, and exposes the receipt for viewing or PDF download. Anyone can verify a receipt by entering its number or opening the QR link without logging in. Authenticated users can view operations and dashboard metrics; administrators can manage users, services, announcements, and reports.",
    role: "Full-Stack Developer — built the frontend with Next.js and Tailwind, and the backend with Node.js, Express, PostgreSQL, and Prisma.",
    features: [
      "Authenticated field and administration workflows",
      "Unique receipt number and QR code generation for verification",
      "Public verification via receipt number or QR link",
      "PDF receipt generation and downloading",
      "Admin dashboard with metrics and user management",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Express", "PostgreSQL", "Prisma"],
    image: "/images/projects/Field-Operations.png",
    liveUrl: null,
    githubUrl: "https://github.com/abdocs2004/field-operations-management-system",
  },
  {
    slug: "hadramout-ez-el-mandy",
    title: "Hadramout Ez El-Mandy",
    tagline: "Full-stack restaurant ordering, booking & admin platform",
    category: "fullstack",
    featured: false,
    caseStudy: true,
    description:
      "A complete restaurant management platform featuring a customer-facing website for online ordering and table/event reservations, paired with a real-time admin dashboard for orders, menus, offers, and reviews.",
    longDescription:
      "Hadramout Ez El-Mandy is an end-to-end restaurant platform built with Node.js, Express.js, MySQL (mysql2), and a build-free Vanilla HTML5, CSS3, and ES Modules frontend. Customers can browse categorized menus with fast search, order online with discount coupons and delivery selection, book tables or catering for events, sign in via email/password or Google OAuth 2.0, and view real customer reviews. The /admin dashboard provides real-time order tracking with audio alerts, menu and Cloudinary image management, promo codes, reservation and review moderation, customer messaging, and admin role management with an audit log.",
    role: "Full-Stack Developer — designed the MySQL schema, built the Express REST API with JWT and Google OAuth 2.0, and implemented both the customer storefront and real-time admin console.",
    features: [
      "Customer storefront with categorized menu browsing, fast search, cart, and coupon codes",
      "Table reservations and event catering requests with email/password & Google OAuth 2.0 login",
      "Real-time admin dashboard with audio alerts for new orders and live status updates",
      "Menu, offers, and Cloudinary image management plus reservation, review, and message moderation",
      "Admin team permissions and full activity Audit Log, with Nodemailer email notifications",
    ],
    techStack: ["Node.js", "Express.js", "MySQL", "JWT", "Google OAuth 2.0", "Cloudinary", "Nodemailer", "Vanilla JS"],
    image: "/images/projects/Hadramout.png",
    liveUrl: "https://hadramout-ez-el-mandy-demo.vercel.app/",
    githubUrl: null,
  },
  {
    slug: "gomapview",
    title: "GoMapView",
    tagline: "Premium site for a 360° virtual-tour company",
    category: "fullstack",
    featured: false,
    caseStudy: false,
    description:
      "A premium, multi-page website built for a company specializing in 360° virtual tours and local SEO services.",
    image: "/images/projects/gomapview.png",
    liveUrl: "https://gomapview.com/en",
    githubUrl: null,
  },
  {
    slug: "parka-bakehouse",
    title: "PARKA Bakehouse",
    tagline: "Bilingual bakehouse & specialty coffee café website",
    category: "frontend",
    featured: false,
    caseStudy: true,
    description:
      "Official bilingual (English & Arabic) website for PARKA Bakehouse — a local bakehouse and specialty coffee café with branches in Aljada, Sharjah and Nad Al Sheba, Dubai.",
    longDescription:
      "Official website for PARKA Bakehouse featuring seamless English & Arabic language switching with automatic LTR/RTL layout direction and tailored typography. Includes live branch open/closed status calculated in the Asia/Dubai timezone, an interactive branch switcher with embedded Google Maps and direct directions, an auto-advancing hero slider, horizontal food & drink carousel with lightbox preview, embedded videos, expandable bakehouse stories, real Google Maps guest reviews per branch, and a floating WhatsApp & direct call widget.",
    role: "Frontend Developer — built the bilingual Next.js 15 & React 19 website, interactive branch/media showcases, and custom CSS styling.",
    features: [
      "Bilingual (English & Arabic) with automatic LTR/RTL layout switching",
      "Live Open/Closed branch status in Asia/Dubai timezone",
      "Interactive branch switcher for Aljada (Sharjah) & Nad Al Sheba (Dubai) with Google Maps",
      "Media & menu showcase with hero slider, food/drink carousel, lightbox, and videos",
      "Expandable bakehouse stories, Google Maps guest reviews, and floating WhatsApp/call widget",
    ],
    techStack: ["Next.js 15", "React 19", "Custom CSS", "Google Fonts"],
    image: "/images/projects/paraka.jpg",
    liveUrl: "https://parka-website.vercel.app/",
    githubUrl: null,
  },
  {
    slug: "smart-booking",
    title: "Smart Booking",
    tagline: "Appointment booking flow",
    category: "frontend",
    featured: false,
    caseStudy: false,
    description: "A booking-flow web app for scheduling appointments.",
    image: "/images/projects/smart-booking.jpg",
    liveUrl: "https://mowaedy.vercel.app",
    githubUrl: "https://github.com/abdocs2004/mowaedy",
  },
  {
    slug: "alfajr-somix",
    title: "Alfajr Somix",
    tagline: "Business website",
    category: "frontend",
    featured: false,
    caseStudy: false,
    description: "A business website built and deployed on a custom domain.",
    image: "/images/projects/alfajr-somix.png",
    liveUrl: "https://alfajrsomix.com/",
    githubUrl: null,
  },
  {
    slug: "keyframe-media-production",
    title: "Keyframe | Media Production",
    tagline: "Business website",
    category: "frontend",
    featured: false,
    caseStudy: false,
    description: "A business website for a media production company.",
    image: "/images/projects/keyframe-media-production.png",
    liveUrl: "https://keyframe-lb.com",
    githubUrl: null,
  },
];

export const categories = [
  { id: "all", label: "All Projects" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "frontend", label: "Frontend & Business Sites" },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const getProjectBySlug = (slug) => projects.find((p) => p.slug === slug);
