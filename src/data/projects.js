// src/data/projects.js — real stack from READMEs
// To add screenshots: save at /public/projects/ambulink.png etc. and set `image`.

export const projects = [
  // ⭐ FEATURED — AmbuLink
  {
    id: "ambulink",
    name: "AmbuLink",
    tagline:
      "Real-time emergency ambulance dispatch — connecting patients, drivers, and admins in one coordinated system.",
    summary:
      "A full-stack emergency response platform with role-based dashboards, a multi-step request wizard, Stripe payments, and real-time status tracking — built on Next.js 16 App Router + PostgreSQL.",
    description:
      "AmbuLink is a production-quality emergency ambulance dispatch platform built as part of Programming Hero B7A7. It connects three roles — patient, driver, and admin — through dedicated dashboards protected by middleware-enforced role-based access control. Patients submit multi-step emergency requests and track status timelines; drivers receive assigned trips and update status sequentially (DISPATCHED → EN_ROUTE → PICKED_UP → GOING_TO_HOSPITAL → ARRIVED → COMPLETED); admins dispatch drivers and view Recharts-powered analytics. Auth uses JWT in HTTP-only cookies with email OTP verification and one-click demo login. Payments are handled via Stripe Checkout in test mode.",
    challenges:
      "Keeping role-based access consistent across three layers — middleware route protection (proxy.ts), server actions, and API calls — was the trickiest part, since a gap in any one layer could leak data. Building the multi-step request wizard with proper form state, validation, and Stripe redirect handling also needed careful coordination between TanStack Form, TanStack Query cache invalidation, and server sessions.",
    improvements:
      "Next: hospital-side admission coordination, a nearest-first auto-dispatch algorithm, SMS fallback when the patient has no internet, a driver rating system, and full E2E tests with Playwright covering all three role flows.",
    highlights: [
      "Three role-based dashboards (Patient / Driver / Admin) with middleware-protected routes",
      "Multi-step emergency request wizard with real-time status timeline",
      "Stripe Checkout integration + email OTP verification",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "TanStack Query",
      "Zustand",
      "PostgreSQL",
      "Prisma",
      "JWT",
      "Stripe",
      "Framer Motion",
    ],
    accentColor: {
      name: "red",
      text: "text-red-400",
      textStrong: "text-red-500",
      bg: "bg-red-500",
      bgSoft: "bg-red-500/10",
      border: "border-red-500/30",
      ring: "ring-red-500/40",
      gradient: "from-red-500 to-orange-500",
      glow: "shadow-[0_0_60px_-15px_rgba(239,68,68,0.5)]",
      hex: "#ef4444",
    },
    liveUrl:
      "https://ambu-link-emergency-ambulance-dispa-ashy.vercel.app/",
    githubUrl:
      "https://github.com/mehadishisir/AmbuLink-Emergency-Ambulance-Dispatch-System-Frontend",
    featured: true,
    year: "2025",
    role: "Full-Stack Developer",
    image: null,
    accent: "terracotta",
  },

  // GearUp
  {
    id: "gearup",
    name: "GearUp",
    tagline:
      "Rent sports & outdoor gear from people nearby — with role-based dashboards and secure cookie auth.",
    summary:
      "A full-stack sports & outdoor gear rental platform built with Next.js 16 App Router and a REST API. Browse, book, and manage rentals through a clean, responsive interface.",
    description:
      "GearUp is a rental marketplace where users browse sports and outdoor equipment, view gear details, and manage rentals through a role-based dashboard. Auth uses JWT stored in HTTP-only cookies, with route protection enforced by Next.js middleware. The frontend is fully typed with TypeScript, forms are validated via React Hook Form + Zod, and the UI is built on Tailwind CSS v4 with shadcn/ui components. It consumes a dedicated REST API built with Express, PostgreSQL, and Prisma.",
    challenges:
      "Designing type-safe forms with React Hook Form + Zod that stayed in sync with backend validation — without duplicating schemas or losing TypeScript inference — was the core challenge. Routing protected pages under middleware while still supporting public browsing (home, listing, detail pages) required careful route group structure in the App Router.",
    improvements:
      "Next: in-app chat between owner and renter, payment gateway integration (Stripe), post-rental reviews & ratings, and a map view for local gear discovery.",
    highlights: [
      "HttpOnly cookie JWT auth with middleware-protected routes",
      "Browse, filter, and book sports & outdoor gear via REST API",
      "Type-safe forms with React Hook Form + Zod + shadcn/ui",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "React Hook Form",
      "Zod",
      "Framer Motion",
      "PostgreSQL",
      "Prisma",
      "JWT",
    ],
    accentColor: {
      name: "emerald",
      text: "text-emerald-400",
      textStrong: "text-emerald-500",
      bg: "bg-emerald-500",
      bgSoft: "bg-emerald-500/10",
      border: "border-emerald-500/30",
      ring: "ring-emerald-500/40",
      gradient: "from-emerald-500 to-teal-500",
      glow: "shadow-[0_0_60px_-15px_rgba(16,185,129,0.45)]",
      hex: "#10b981",
    },
    liveUrl: "https://gearup-frontend-ten.vercel.app/",
    githubUrl: "https://github.com/mehadishisir/gearup_frontend",
    featured: false,
    year: "2025",
    role: "Full-Stack Developer",
    image: null,
    accent: "pine",
  },

  // DevPulse
  {
    id: "devpulse",
    name: "DevPulse",
    tagline: "Production-grade issue tracking REST API.",
    summary:
      "A backend-first issue tracking API modeled after real engineering team workflows — JWT auth, role-based permissions, and normalized PostgreSQL schema.",
    description:
      "DevPulse is a REST API for tracking software issues across a team — think a lightweight Jira core. It handles user authentication with access and refresh tokens, role-based permissions, issue CRUD with status / priority workflows, and relational data modeling in PostgreSQL with proper normalization. The project was built to practice production concerns: environment-based config, centralized error handling, and a clean modular architecture separating routes, controllers, services, and the data layer.",
    challenges:
      "The trickiest part was designing the PostgreSQL schema so relationships between users, projects, and issues stayed normalized without making queries painful. Deployment also threw a curveball — the live instance briefly failed because environment variables weren't set on the host, which became a useful lesson in separating local and production config.",
    improvements:
      "Next up: add real-time updates with WebSockets, build a frontend dashboard, add file attachments for bug reports, and write a full test suite with Jest before calling it production-ready.",
    highlights: [
      "JWT auth with access + refresh tokens and role-based access",
      "Normalized PostgreSQL schema with Prisma-style modular layers",
      "Clean architecture: routes → controllers → services → data",
    ],
    stack: ["Node.js", "TypeScript", "Express", "PostgreSQL", "JWT"],
    accentColor: {
      name: "indigo",
      text: "text-indigo-400",
      textStrong: "text-indigo-500",
      bg: "bg-indigo-500",
      bgSoft: "bg-indigo-500/10",
      border: "border-indigo-500/30",
      ring: "ring-indigo-500/40",
      gradient: "from-indigo-500 to-violet-500",
      glow: "shadow-[0_0_60px_-15px_rgba(99,102,241,0.45)]",
      hex: "#6366f1",
    },
    liveUrl: "https://dev-pulse-zm1u.vercel.app",
    githubUrl: "https://github.com/mehadishisir/devPulse",
    featured: false,
    year: "2025",
    role: "Backend Developer",
    image: null,
    accent: "pinedark",
  },
];

export const getProjectById = (id) => projects.find((p) => p.id === id);
export const featuredProject = projects.find((p) => p.featured);