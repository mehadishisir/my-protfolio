import * as Si from "react-icons/si";
import {
  Sparkles,
  ShieldCheck,
  FormInput,
  Zap,
  BarChart3,
  Package,
} from "lucide-react";

// Project stack name → react-icons/si key
const siKeyMap = {
  "Next.js": "SiNextdotjs",
  TypeScript: "SiTypescript",
  "Tailwind CSS": "SiTailwindcss",
  React: "SiReact",
  "Node.js": "SiNodedotjs",
  Express: "SiExpress",
  PostgreSQL: "SiPostgresql",
  Prisma: "SiPrisma",
  JWT: "SiJsonwebtokens",
  Stripe: "SiStripe",
  "Framer Motion": "SiFramer",
  "TanStack Query": "SiReactquery",
};

// Names that have no brand icon → lucide fallback
const lucideMap = {
  "shadcn/ui": Sparkles,
  Zod: ShieldCheck,
  "React Hook Form": FormInput,
  Zustand: Zap,
  Recharts: BarChart3,
};

export default function TechBadge({ name, accentText = "text-inkmuted" }) {
  const SiIcon = Si[siKeyMap[name]];
  const Icon = SiIcon || lucideMap[name] || Package;

  return (
    <span className="inline-flex items-center gap-1.5 text-[10px] font-mono px-2 py-1 rounded-md border border-line text-inkmuted">
      <Icon size={11} className={accentText} aria-hidden="true" />
      {name}
    </span>
  );
}