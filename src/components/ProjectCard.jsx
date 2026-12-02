import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ExternalLink, Github, ArrowUpRight, Sparkles } from "lucide-react";

const cardMotion = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};

// ── Visual (image বা gradient placeholder) ─────────────────
function ProjectVisual({ project, className = "" }) {
  const accent = project.accentColor;
  const hasImage = Boolean(project.image);

  return (
    <div
      className={`relative overflow-hidden rounded-xl border ${accent.border} bg-slate-950 ${className}`}
    >
      {hasImage ? (
        <img
          src={project.image}
          alt={`${project.name} preview`}
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />
      ) : (
        <>
          <div
            aria-hidden="true"
            className={`absolute inset-0 bg-gradient-to-br ${accent.gradient} opacity-25`}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />
          <div className="relative flex items-center justify-center h-full p-6 text-center">
            <div>
              <div
                className={`font-mono text-[10px] uppercase tracking-[0.3em] ${accent.text} mb-2`}
              >
                {project.year} · {project.role}
              </div>
              <div className="font-display text-2xl md:text-3xl font-semibold text-ink tracking-tight">
                {project.name}
              </div>
            </div>
          </div>
        </>
      )}

      <div
        className={`absolute top-3 right-3 z-10 text-[10px] font-mono px-2 py-1 rounded-md ${accent.bgSoft} ${accent.text} border ${accent.border} backdrop-blur-sm`}
      >
        {project.stack[0]}
      </div>
    </div>
  );
}

// ── Grid card ───────────────────────────────────────────────
export function ProjectCard({ project, index = 0 }) {
  const accent = project.accentColor;

  return (
    <motion.article
      {...cardMotion}
      transition={{ ...cardMotion.transition, delay: index * 0.08 }}
      whileHover={{ y: -6 }}
      style={{ "--accent": accent.hex }}
      className="group relative flex flex-col rounded-3xl border border-line bg-white/[0.02] p-4 transition-colors hover:border-[color:var(--accent)]"
    >
      <ProjectVisual project={project} className="aspect-[16/10] mb-5" />

      <div className="px-1 flex-1 flex flex-col">
        <h3 className="text-xl font-semibold text-ink mb-1.5 transition-colors group-hover:text-[color:var(--accent)]">
          {project.name}
        </h3>
        <p className="text-sm text-inkmuted leading-relaxed mb-4 line-clamp-2">
          {project.tagline}
        </p>

        <ul className="space-y-1.5 mb-4">
          {project.highlights.slice(0, 2).map((h) => (
            <li
              key={h}
              className="flex items-start gap-2 text-xs text-inkmuted"
            >
              <span
                className={`mt-1.5 w-1 h-1 rounded-full ${accent.bg} shrink-0`}
              />
              <span className="leading-relaxed">{h}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.stack.slice(0, 4).map((t) => (
            <span
              key={t}
              className="text-[10px] font-mono px-2 py-1 rounded-md border border-line text-inkmuted"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center gap-2 pt-2 border-t border-line">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 px-3 py-2 mt-2 rounded-lg text-xs font-medium text-white ${accent.bg} hover:opacity-90 transition-opacity focus-ring`}
          >
            <ExternalLink size={12} /> Live
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2 mt-2 rounded-lg text-xs font-medium text-ink border border-line hover:bg-white/5 transition-colors focus-ring"
          >
            <Github size={12} /> Code
          </a>
          <Link
            to={`/projects/${project.id}`}
            className="ml-auto inline-flex items-center gap-1 mt-2 text-xs font-mono text-inkmuted hover:text-ink transition-colors"
          >
            Details <ArrowUpRight size={12} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

// ── Featured hero card (AmbuLink) ───────────────────────────
export function FeaturedProject({ project }) {
  const accent = project.accentColor;

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`relative grid md:grid-cols-2 gap-8 md:gap-12 items-center p-6 md:p-10 rounded-3xl border ${accent.border} bg-white/[0.02] overflow-hidden`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-32 -right-32 w-96 h-96 rounded-full bg-gradient-to-br ${accent.gradient} opacity-20 blur-3xl`}
      />

      {/* Left: content */}
      <div className="relative order-2 md:order-1">
        <div className="flex items-center gap-2 mb-5">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full ${accent.bgSoft} ${accent.border} border ${accent.text} text-[10px] font-mono uppercase tracking-widest`}
          >
            <Sparkles size={12} /> Featured
          </span>
          <span className="text-[10px] font-mono text-inkmuted">
            {project.year} · {project.role}
          </span>
        </div>

        <h3
          className={`font-display text-3xl md:text-5xl font-semibold leading-tight mb-4 bg-gradient-to-r ${accent.gradient} bg-clip-text text-transparent`}
        >
          {project.name}
        </h3>

        <p className="text-inkmuted text-base md:text-lg leading-relaxed mb-6 max-w-xl">
          {project.tagline}
        </p>

        <ul className="space-y-2.5 mb-7">
          {project.highlights.map((h) => (
            <li
              key={h}
              className="flex items-start gap-3 text-sm text-ink/90"
            >
              <span
                className={`mt-1.5 w-1.5 h-1.5 rounded-full ${accent.bg} shrink-0`}
              />
              <span className="leading-relaxed">{h}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-1.5 mb-7">
          {project.stack.map((t) => (
            <span
              key={t}
              className="text-[11px] font-mono px-2.5 py-1 rounded-md border border-line text-inkmuted"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium text-white ${accent.bg} hover:opacity-90 transition-opacity ${accent.glow} focus-ring`}
          >
            <ExternalLink size={15} /> Live Demo
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium text-ink border border-line hover:bg-white/5 transition-colors focus-ring"
          >
            <Github size={15} /> Source
          </a>
          <Link
            to={`/projects/${project.id}`}
            className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl text-sm font-mono text-inkmuted hover:text-ink transition-colors"
          >
            Case study <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>

      {/* Right: visual */}
      <div className="relative order-1 md:order-2">
        <ProjectVisual
          project={project}
          className="aspect-[4/3] md:aspect-[5/4]"
        />
      </div>
    </motion.article>
  );
}