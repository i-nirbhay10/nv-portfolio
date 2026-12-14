export const PROJECTS_DATA = [
  {
    id: "instagram-analytics-studio",
    name: "Instagram Analytics Studio",
    category: "SaaS & Desktop",
    badge: "Desktop SaaS",
    role: "Full-Stack Developer",
    status: "Desktop Analytics Application",
    desc: "Desktop-based social media analytics application combining Electron, Next.js, and an embedded Express backend to extract, process, and analyze Instagram profile insights.",
    overview:
      "Built to provide structured Instagram profile insights inside an integrated desktop interface rather than relying purely on browser tools. Combines an Electron desktop runtime, Next.js frontend, and locally embedded Express backend with JSON persistence and multi-tier extraction.",
    architecture:
      "Electron 29 desktop shell wrapping a Next.js 16 + React 19 frontend and an embedded Express 5 backend running locally, paired with JSON-based persistent storage, in-memory fallback, image proxying, and a multi-tier extraction pipeline.",
    milestones: [
      {
        title: "Integrated Desktop Architecture",
        detail:
          "Connected Electron, Next.js, and an embedded local Express backend so users run a single cohesive desktop product instead of manually managing separate frontend and backend services.",
      },
      {
        title: "Residential Proxy Integration",
        detail:
          "Extended backend/src/services/scraperService.js with getProxiedUrlAndConfig supporting SCRAPINGBEE_API_KEY and SCRAPERAPI_KEY to route extraction through proxy providers.",
      },
      {
        title: "Cross-Environment Scraper Debugging",
        detail:
          "Built test harnesses (node scratch/test_complete_scraper.js) to diff local residential extraction responses against deployed cloud extraction behavior.",
      },
    ],
    challenges: [
      {
        title: "Cloud Datacenter Blocking (HTTP 429 & Login HTML)",
        detail:
          "Extraction worked reliably on local residential networks but failed on Render with HTTP 429 and Instagram login HTML. Isolated the root cause to datacenter IP restrictions and engineered proxy-provider routing and alternative extraction strategies.",
      },
      {
        title: "Multi-Tier Extraction Resilience",
        detail:
          "Single extraction methods proved fragile across network environments; designed a multi-provider fallback architecture to avoid single-point-of-failure dependency.",
      },
      {
        title: "Windows Packaging & Lifecycle",
        detail:
          "Identified startup dependency issues during Windows executable packaging and architected automatic backend startup, health polling, and persistent storage under Windows APPDATA.",
      },
    ],
    outcome:
      "Successfully isolated and reproduced environment-specific cloud extraction restrictions, establishing a modular proxy-capable extraction and desktop lifecycle architecture.",
    tech: [
      "Electron 29",
      "Next.js 16",
      "React 19",
      "Express 5",
      "Tailwind CSS 4",
      "ScrapingBee",
      "ScraperAPI",
      "JSON Storage",
    ],
  },
  {
    id: "energymall-india",
    name: "EnergyMall India",
    category: "Enterprise",
    badge: "Enterprise Monorepo",
    role: "Full-Stack Developer",
    status: "Multi-Vendor E-Commerce Ecosystem",
    desc: "Enterprise renewable-energy e-commerce monorepo spanning a React Native mobile app, Next.js App Router admin CMS, and Express 5 + Prisma + PostgreSQL backend.",
    overview:
      "An enterprise renewable-energy commerce ecosystem organized as a 3-application monorepo (emi_server, emi-dashboard, EnergyMallIndia) evolving from a single-catalogue store into a multi-vendor, multi-hub marketplace.",
    architecture:
      "Three-app monorepo: emi_server (Node.js ES Modules, Express 5, Prisma ORM, PostgreSQL), emi-dashboard (Next.js App Router CMS & admin auth), and EnergyMallIndia (React Native + Redux Toolkit customer app).",
    milestones: [
      {
        title: "Database-Backed Cart & Wishlist",
        detail:
          "Migrated cart and wishlist persistence from device-only local storage to PostgreSQL-backed cart_items and wishlist_items tables for cross-device sync and centralized business logic.",
      },
      {
        title: "Redux Toolkit Immer Serialization Fix",
        detail:
          "Resolved subtle serialization bugs caused by Immer Proxy objects in Redux state by normalizing state into plain JavaScript objects prior to JSON/API transmission.",
      },
      {
        title: "Secure Dashboard Authentication",
        detail:
          "Replaced insecure hardcoded admin fallback auth with JWT verification, cookie-based session handling, and backend authentication validation.",
      },
      {
        title: "Multi-Vendor & Multi-Hub Marketplace Modeling",
        detail:
          "Architected separation between global product identity and vendor/hub-specific listings so multiple vendors and hubs can manage distinct pricing, stock, approvals, and customer offer comparisons.",
      },
    ],
    challenges: [
      {
        title: "Cross-Device Shopping State Synchronization",
        detail:
          "Coordinated PostgreSQL relational schemas, REST APIs, and Redux Toolkit state to replace isolated local storage with consistent multi-device cart and wishlist persistence.",
      },
      {
        title: "Redux Immer Proxy Serialization",
        detail:
          "Tracked down unexpected API/JSON payload behavior to Immer-wrapped Proxy references inside Redux state and introduced clean plain-object serialization.",
      },
      {
        title: "Single-Catalogue to Multi-Vendor Data Modeling",
        detail:
          "Decoupled product records from vendor/hub offer listings so inventory, stock, and pricing live on individual offers rather than a single global row.",
      },
    ],
    outcome:
      "Delivered centralized PostgreSQL shopping state, hardened JWT/cookie admin security, and a scalable relational foundation for multi-vendor & multi-hub marketplace operations.",
    tech: [
      "PostgreSQL",
      "Prisma ORM",
      "Express 5",
      "Next.js App Router",
      "React Native",
      "Redux Toolkit",
      "Razorpay",
      "Tailwind CSS",
    ],
  },
  {
    id: "saultee",
    name: "Saultee",
    category: "SaaS & Desktop",
    badge: "Subscription SaaS",
    role: "Full-Stack Developer",
    status: "Digital Services Platform",
    desc: "Company-managed digital growth platform combining recurring monthly subscriptions (₹999/mo) and pay-as-you-go services with Razorpay billing and Capacitor mobile integration.",
    overview:
      "A digital growth services platform built around company-managed fulfillment rather than a third-party freelancer marketplace—supporting both recurring monthly subscriptions and individual tiered services.",
    architecture:
      "Next.js + React web client paired with Node.js/Express REST APIs, MongoDB persistence, Razorpay subscription endpoints (/payment/create-subscription), and Capacitor mobile packaging (com.saultee.app).",
    milestones: [
      {
        title: "Dual Billing & Pricing Architecture",
        detail:
          "Modeled separate purchase lifecycles for the ₹999/month Digital Growth subscription and individual tiered services (SEO ₹99–₹299, Ads ₹89–₹199, Email ₹79–₹179, Google ₹129–₹299, Influencer ₹199–₹499).",
      },
      {
        title: "Razorpay Subscription Workflow",
        detail:
          "Implemented backend subscription creation via /payment/create-subscription configured for 12-cycle billing (total_count: 12) wired into frontend checkout.",
      },
      {
        title: "Web-to-Mobile Capacitor Packaging",
        detail:
          "Configured Capacitor mobile integration and application packaging under com.saultee.app to bring the web platform into a mobile app experience.",
      },
    ],
    challenges: [
      {
        title: "Separating Recurring vs. One-Time Billing Models",
        detail:
          "Engineered distinct workflows for recurring subscription lifecycles versus single pay-as-you-go service tiers, pricing rules, and payment initiation.",
      },
      {
        title: "End-to-End Razorpay Coordination",
        detail:
          "Synchronized backend subscription creation APIs with frontend payment initiation while handling web and Capacitor mobile packaging considerations.",
      },
    ],
    outcome:
      "Established a unified digital service platform cleanly supporting both recurring subscription plans and individual tiered service purchases across web and mobile.",
    tech: [
      "Next.js",
      "Node.js",
      "Express",
      "MongoDB",
      "Razorpay",
      "Capacitor",
      "Subscription Billing",
    ],
  },
  {
    id: "jouls-connect",
    name: "Jouls Connect",
    category: "Mobile",
    badge: "EV Infrastructure",
    role: "Full-Stack & Mobile Engineer",
    status: "EV Charging Ecosystem",
    desc: "Electric vehicle charging infrastructure platform spanning an Android mobile app (com.Jouls), web dashboard, QR-initiated charging sessions, billing, PhonePe payments, and Google Maps.",
    overview:
      "An EV charging ecosystem built to manage home and public charging points and booths across Android, web, and a centralized Node.js/Express/MongoDB backend.",
    architecture:
      "React Native Android application (com.Jouls) and web interface connected to centralized Node.js & Express REST APIs, MongoDB persistence, QR workflows, PhonePe payments, and Google Maps discovery.",
    milestones: [
      {
        title: "Home & Out-of-Home Charging Workflows",
        detail:
          "Built Android workflows supporting QR-based session initiation, automated charging session management, and flexible duration or energy (kWh) billing.",
      },
      {
        title: "Payments & Station Navigation",
        detail:
          "Integrated PhonePe digital payments and Google Maps so drivers can discover nearby charging stations and navigate directly.",
      },
      {
        title: "Android Packaging & Boundary Debugging",
        detail:
          "Handled Android package configuration (com.Jouls), permissions, device-specific debugging, and full mobile-web-backend API coordination.",
      },
    ],
    challenges: [
      {
        title: "Android Device & Package Debugging",
        detail:
          "Resolved platform-level Android permissions, build configuration, and device-specific conditions across real hardware environments.",
      },
      {
        title: "Multi-Layer API Synchronization",
        detail:
          "Maintained consistent API contracts and session state across mobile, web, and centralized backend layers.",
      },
    ],
    outcome:
      "Delivered production EV charging functionality spanning mobile, web, backend, payment settlement, and station discovery.",
    tech: [
      "Android",
      "React Native",
      "Node.js",
      "Express.js",
      "MongoDB",
      "PhonePe",
      "Google Maps",
      "QR Workflows",
    ],
  },
  {
    id: "bookbybobis",
    name: "BookByBobis",
    category: "Mobile",
    badge: "Play & App Store",
    role: "Full-Stack & Mobile Engineer",
    status: "Live on Android & iOS",
    desc: "Event discovery and ticket-booking app published on both Google Play Store and Apple App Store with SabPaisa payments, OTP auth, real-time management, and multi-tier RBAC.",
    overview:
      "Production event discovery and ticketing platform engineered for Android and iOS users, backed by a role-based access control architecture serving Users, Admins, and Super Admins.",
    architecture:
      "Cross-platform Android & iOS client connected to a Node.js REST backend with multi-tier RBAC, OTP authentication, SabPaisa payment gateway verification, and real-time event updates.",
    milestones: [
      {
        title: "SabPaisa Payment & OTP Auth",
        detail:
          "Integrated SabPaisa payment gateway for secure ticket checkout alongside OTP-based user authentication.",
      },
      {
        title: "Multi-Tier RBAC Backend",
        detail:
          "Designed scalable backend permissions separating standard users, event admins, and super admins.",
      },
      {
        title: "Dual App Store Release & Maintenance",
        detail:
          "Resolved Android-specific production issues and deployed/maintained live releases on both Google Play Store and Apple App Store.",
      },
    ],
    challenges: [
      {
        title: "Android Production Issue Resolution",
        detail:
          "Diagnosed and resolved Android-specific runtime and authentication issues across live production builds.",
      },
      {
        title: "Secure Multi-Role Access & Transactions",
        detail:
          "Enforced strict RBAC boundaries and reliable payment verification across concurrent booking flows.",
      },
    ],
    outcome:
      "Live production application actively maintained on both the Google Play Store and Apple App Store.",
    external: "https://play.google.com/store/apps/details?id=com.bookbybobis",
    appleLink: "https://apps.apple.com/in/app/bookbybobis/id6760219745",
    tech: ["Android & iOS", "Node.js", "SabPaisa", "OTP Auth", "RBAC", "REST APIs"],
  },
  {
    id: "tapza-care",
    name: "Tapza Care",
    category: "Mobile",
    badge: "48h Assignment",
    role: "Mobile Application Developer",
    status: "Delivered APK & Docs",
    desc: "Accessible patient-facing healthcare Android app built in 48 hours with strict TypeScript, config-driven home screen themes, appointment slot booking, and medication tracking.",
    overview:
      "Developed as a 48-hour mobile engineering assignment for Tapza Clinic with a strong focus on simplicity and accessibility for older Android users, strict TypeScript discipline, and configurable UI.",
    architecture:
      "React Native CLI + strict TypeScript client with a configuration-driven home screen renderer (normal & festival themes), React Navigation flows, and mock backend API endpoints.",
    milestones: [
      {
        title: "Config-Driven Dynamic Home Screen",
        detail:
          "Separated UI rendering from configuration so normal and festival-themed layouts, backgrounds, gradients, colors, and images render dynamically without hardcoding.",
      },
      {
        title: "Appointment Booking & Slot Confirmation",
        detail:
          "Built intuitive date and available time-slot selection with clear booking confirmation feedback.",
      },
      {
        title: "Daily Prescription Tracking",
        detail:
          "Implemented structured medication dose tracking organized across Morning, Afternoon, and Night schedules backed by mock healthcare APIs.",
      },
    ],
    challenges: [
      {
        title: "End-to-End Delivery in 48 Hours",
        detail:
          "Prioritized complete patient journeys (dynamic home, appointment booking, prescription tracking) and accessibility while maintaining strict TypeScript safety.",
      },
      {
        title: "Decoupling Visual Themes from Screen Code",
        detail:
          "Architected a reusable section configuration contract capable of rendering diverse visual styles cleanly.",
      },
    ],
    outcome:
      "Completed and submitted within the 48-hour window with installable APK, documentation, README screenshots, and walkthrough demo video.",
    tech: [
      "React Native CLI",
      "TypeScript",
      "React Navigation",
      "Config-Driven UI",
      "Mock APIs",
      "Android",
    ],
  },
  {
    id: "lawlord",
    name: "Lawlord",
    category: "Enterprise",
    badge: "AI Product Architecture",
    role: "Product & Application Design",
    status: "Concept & Architecture Study",
    desc: "AI-assisted legal discovery and lawyer-matching product architecture connecting unstructured user descriptions to legal categories and registered legal professionals.",
    overview:
      "A LegalTech product design and architecture study focused on helping users translate unstructured legal problems into structured categories (property, divorce, family law) and match with registered lawyers.",
    architecture:
      "7-stage conceptual workflow: User Registration → Conversational AI Intake → Issue Description → Legal Category Classification → Category Identification → Registered Lawyer DB Query → Targeted Recommendations.",
    milestones: [
      {
        title: "AI-Assisted Issue Classification Workflow",
        detail:
          "Designed the conversational intake flow to map natural-language legal descriptions into concrete practice areas such as property disputes, divorce, and family law.",
      },
      {
        title: "Structured Professional Discovery",
        detail:
          "Modeled the relationship between classified legal categories and a structured registry of legal professionals to avoid generic directory search.",
      },
    ],
    challenges: [
      {
        title: "Unstructured Input to Actionable Legal Categories",
        detail:
          "Addressed the product challenge of bridging conversational user descriptions with structured relational lawyer matching without producing generic recommendations.",
      },
    ],
    outcome:
      "Documented end-to-end LegalTech product architecture and classification-to-discovery workflow (concept and architecture phase — not claiming a deployed production model).",
    tech: [
      "AI Classification Design",
      "Conversational UX",
      "Full-Stack Architecture",
      "Discovery Modeling",
      "LegalTech",
    ],
  },
  {
    id: "wens-force",
    name: "WENS Force",
    category: "Mobile",
    badge: "Live on Play Store",
    role: "Software Engineer",
    status: "Live Production App",
    desc: "Workforce management solution for field operations and team productivity featuring real-time tracking, Firebase Cloud Messaging notifications, and operational workflows.",
    overview:
      "Production mobile workforce application built to coordinate field operations, track live team activity, and deliver reliable push notifications.",
    architecture:
      "Mobile field-operations client integrated with Firebase Authentication, Cloud Messaging (FCM), secure session handling, and RESTful backend APIs.",
    milestones: [
      {
        title: "Field Operations & Real-Time Tracking",
        detail:
          "Implemented live operational workflows and team coordination features tailored for field teams.",
      },
      {
        title: "Production Play Store Release",
        detail:
          "Shipped and maintained live builds on Google Play Store with Firebase notifications and API integrations.",
      },
    ],
    challenges: [
      {
        title: "Reliable Field Connectivity & Notifications",
        detail:
          "Ensured resilient session management and timely push delivery across varied Android field devices.",
      },
    ],
    outcome: "Published and maintained as a live workforce operations app on Google Play Store.",
    external: "https://play.google.com/store/apps/details?id=com.wensforceportal.wensforce",
    tech: ["Android", "Firebase", "Cloud Messaging", "REST APIs"],
  },
  {
    id: "bobis-entry",
    name: "Bobis Entry",
    category: "Mobile",
    badge: "Live on Play Store",
    role: "Software Engineer",
    status: "Live Production App",
    desc: "High-speed QR scanning and real-time ticket validation companion app engineered for event organizers to manage seamless venue access control.",
    overview:
      "Built for event staff and organizers to scan attendee tickets rapidly at live venues with instant server-side validation and duplicate-entry prevention.",
    architecture:
      "Low-latency QR scanner mobile application synchronized with the ticketing backend for real-time check-in validation.",
    milestones: [
      {
        title: "High-Speed QR Check-In Engine",
        detail:
          "Engineered responsive QR scanning with immediate validation feedback for high-throughput event queues.",
      },
      {
        title: "Live Ticketing Sync",
        detail:
          "Connected venue check-in events directly to the backend ticketing ledger to prevent duplicate entries.",
      },
    ],
    challenges: [
      {
        title: "Fast Validation Under Venue Queue Load",
        detail:
          "Kept scanning and verification latency minimal so organizers can admit attendees smoothly.",
      },
    ],
    outcome: "Published and maintained on Google Play Store for real-world event entry operations.",
    external: "https://play.google.com/store/apps/details?id=com.bobisentry",
    tech: ["Android", "QR Scanning", "Real-Time Validation", "REST APIs"],
  },
];
