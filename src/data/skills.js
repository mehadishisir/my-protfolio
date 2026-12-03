// src/data/skills.js — grouped by role, icons use TechIcon names.
// Update items freely; just set `icon` to a TechIcon key (or any lucide name in the map).

const accents = {
  indigo: {
    text: "text-indigo-400",
    bg: "bg-indigo-500/10",
    border: "border-indigo-500/30",
    hoverBorder: "hover:border-indigo-500/40",
    hoverText: "hover:text-indigo-300",
    shadow: "hover:shadow-[0_10px_40px_-10px_rgba(99,102,241,0.35)]",
  },
  emerald: {
    text: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/30",
    hoverBorder: "hover:border-emerald-500/40",
    hoverText: "hover:text-emerald-300",
    shadow: "hover:shadow-[0_10px_40px_-10px_rgba(16,185,129,0.35)]",
  },
  rose: {
    text: "text-rose-400",
    bg: "bg-rose-500/10",
    border: "border-rose-500/30",
    hoverBorder: "hover:border-rose-500/40",
    hoverText: "hover:text-rose-300",
    shadow: "hover:shadow-[0_10px_40px_-10px_rgba(244,63,94,0.35)]",
  },
};

export const skillGroups = [
  {
    title: "Frontend",
    accent: accents.indigo,
    items: [
      { name: "Next.js", icon: "SiNextdotjs" },
      { name: "React", icon: "SiReact" },
      { name: "TypeScript", icon: "SiTypescript" },
      { name: "JavaScript", icon: "SiJavascript" },
      { name: "Tailwind CSS", icon: "SiTailwindcss" },
      { name: "shadcn/ui", icon: "Sparkles" },
      { name: "Framer Motion", icon: "SiFramer" },
      { name: "TanStack Query", icon: "Layers" },
      { name: "Zustand", icon: "Zap" },
      { name: "Vite", icon: "SiVite" },
    ],
  },
  {
    title: "Backend",
    accent: accents.emerald,
    items: [
      { name: "Node.js", icon: "SiNodedotjs" },
      { name: "Express", icon: "SiExpress" },
      { name: "PostgreSQL", icon: "SiPostgresql" },
      { name: "Prisma", icon: "SiPrisma" },
      { name: "JWT", icon: "SiJsonwebtokens" },
      { name: "Zod", icon: "SiZod" },
    ],
  },
  {
    title: "Tools & Deploy",
    accent: accents.rose,
    items: [
      { name: "Git", icon: "SiGit" },
      { name: "GitHub", icon: "SiGithub" },
      { name: "VS Code", icon: "SiVisualstudiocode" },
      { name: "Vercel", icon: "SiVercel" },
      { name: "Stripe", icon: "SiStripe" },
      { name: "Figma", icon: "SiFigma" },
    ],
  },
];

// Shows a growth mindset — recruiter loves this.
// Only list things you're ACTUALLY learning. Remove this array entirely if not applicable.
export const currentlyLearning = [
  { name: "Docker", icon: "SiDocker" },
  { name: "WebSockets", icon: "SiSocketdotio" },
];