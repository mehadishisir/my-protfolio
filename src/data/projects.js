// src/data/projects.js
// ✅ All URLs verified — point to live deployments.
//
// To add real screenshots later:
//   1. Save image at /public/projects/ambulink.png (etc.)
//   2. Set `image: "/projects/ambulink.png"` on the project
//
// Compat fields (`image`, `accent`) are kept so the existing ProjectDetail
// page doesn't break. Next step we'll either refactor or drop that page.

export const projects = [
  // ─────────────────────────────────────────────────────────────
  // ⭐ FEATURED — AmbuLink
  // ─────────────────────────────────────────────────────────────
  {
    id: "ambulink",
    name: "AmbuLink",
    tagline: "Real-time emergency ambulance dispatch — in seconds, not minutes.",
    summary:
      "A full-stack emergency response platform that connects patients with nearby ambulances in real time. Built around one problem: in an emergency, finding an available ambulance fast can be the difference between life and death.",
    description:
      "AmbuLink is a full-stack emergency ambulance dispatch system built to digitize and accelerate emergency medical response. Patients book an ambulance in one tap using their live location, while drivers receive incoming requests on a dedicated dashboard and accept trips in real time. Socket.IO powers live tracking so both patient and driver can see each other's position on a map as the ambulance approaches.",
    challenges:
      "The hardest part was coordinating real-time state between patient and driver over WebSockets while keeping the UI resilient to connection drops. Designing an interface that stays usable under high-stress emergency conditions — big touch targets, minimal steps, clear feedback — also forced a rethink of how a 'normal' form should look.",
    improvements:
      "Next: hospital integration for direct admission coordination, multi-ambulance nearest-first dispatch algorithm, SMS fallback when internet is unstable, and a test suite for the socket layer.",
    highlights: [
      "Real-time ambulance tracking on a live map",
      "One-tap SOS booking with automatic location detection",
      "Driver dashboard with trip accept / complete workflow",
    ],
    stack: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "Socket.IO",
      "JWT",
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
      "https://github.com/mehadishisir/AmbuLink-Emergency-Ambulance-Dispatch-System-Frontend.git",
    featured: true,
    year: "2025",
    role: "Full-Stack Developer",
    // compat
    image: null,
    accent: "terracotta",
  },

  // ─────────────────────────────────────────────────────────────
  // GearUp
  // ─────────────────────────────────────────────────────────────
  {
    id: "gearup",
    name: "GearUp",
    tagline: "Rent sports & outdoor gear from people nearby.",
    summary:
      "A peer-to-peer rental marketplace for sports and outdoor equipment. Owners list gear they're not using; renters find, book, and manage it — all in one flow.",
    description:
      "GearUp is a full-stack marketplace where people can rent out or book sports and outdoor gear. Owners create listings with photos, pricing, and availability. Renters search by category, location, and date, then book directly — with a dashboard to manage incoming and outgoing bookings. Authentication and role-based access (renter / owner) are handled with JWT.",
    challenges:
      "Preventing double-bookings when two renters requested the same item for overlapping dates was the core challenge — solved by moving availability checks to the API layer before confirming any booking. Building a UI that felt trustworthy (clear item condition, owner info, booking history) for peer-to-peer transactions also took careful iteration.",
    improvements:
      "Planned: in-app chat between owner and renter, payment gateway integration (Stripe / SSLCommerz), reviews & ratings after each rental, and a map view for local gear discovery.",
    highlights: [
      "Search & filter gear by category, location, and availability",
      "Date-based booking with server-side availability validation",
      "Unified dashboard for renters and owners to manage bookings",
    ],
    stack: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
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
    githubUrl: "https://github.com/mehadishisir/gearup_frontend.git",
    featured: false,
    year: "2025",
    role: "Full-Stack Developer",
    // compat
    image: null,
    accent: "pine",
  },

  // ─────────────────────────────────────────────────────────────
  // DevPulse
  // ─────────────────────────────────────────────────────────────
  {
    id: "devpulse",
    name: "DevPulse",
    tagline: "Production-grade issue tracking REST API.",
    summary:
      "A backend-first issue tracking API modeled after the workflow real engineering teams use — users, projects, issues, roles, and status workflows.",
    description:
      "DevPulse is a REST API for tracking software issues across a team — think a lightweight Jira core. It handles user authentication with access and refresh tokens, role-based permissions, issue CRUD with status / priority workflows, and relational data modeling in PostgreSQL with proper normalization. The project was built to practice production concerns: environment-based config, centralized error handling, and a clean modular architecture separating routes, controllers, services, and the data layer.",
    challenges:
      "The trickiest part was designing the PostgreSQL schema so relationships between users, projects, and issues stayed normalized without making queries painful. Deployment also threw a curveball — the live instance briefly failed because environment variables (database URL, JWT secret, port) weren't set on the host, which turned into a useful lesson in separating local and production config properly.",
    improvements:
      "Next up: add real-time updates with WebSockets so issue status changes reflect instantly, build out a proper frontend dashboard, add file attachments for bug reports, and write a full test suite with Jest before calling it production-ready.",
    highlights: [
      "JWT auth with access + refresh tokens and role-based access",
      "Normalized PostgreSQL schema for users, projects, and issues",
      "Clean modular architecture: routes → controllers → services → data",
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
    // compat
    image: null,
    accent: "pinedark",
  },
];

// Helpers
export const getProjectById = (id) => projects.find((p) => p.id === id);
export const featuredProject = projects.find((p) => p.featured);