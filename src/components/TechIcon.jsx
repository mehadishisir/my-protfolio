import * as Si from "react-icons/si";
import { Sparkles, Zap, Layers, Package } from "lucide-react";

// lucide fallbacks — these always exist
const lucideMap = { Sparkles, Zap, Layers, Package };

export default function TechIcon({ name, size = 12, className = "" }) {
  if (!name) return <Package size={size} className={className} aria-hidden="true" />;

  // 1. Try Simple Icons (react-icons/si) — namespace access NEVER crashes
  const SiIcon = Si[name];
  if (SiIcon) return <SiIcon size={size} className={className} aria-hidden="true" />;

  // 2. Try lucide
  const LucideIcon = lucideMap[name];
  if (LucideIcon) return <LucideIcon size={size} className={className} aria-hidden="true" />;

  // 3. Safe fallback
  return <Package size={size} className={className} aria-hidden="true" />;
}