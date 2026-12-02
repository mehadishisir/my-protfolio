import { useEffect } from "react";
import { motion } from "framer-motion";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ExternalLink,
  Github,
  Calendar,
  User,
  Target,
  TrendingUp,
  Sparkles,
} from "lucide-react";
import { getProjectById } from "../data/projects";

// Shared fade-up animation preset (stagger via index)
const fadeUp = (i = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
});

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = getProjectById(id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  // ── Not found ──────────────────────────────────────────────
  if (!project) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-5 text-center">
        <h1 className="font-display text-3xl text-ink mb-3">
          Project not found
        </h1>
        <p className="text-inkmuted mb-6 max-w-md">
          The project you're looking for doesn't exist — it may have been
          renamed or removed.
        </p>
        <button
          onClick={() => navigate("/")}
          className="font-mono text-sm text-terracotta hover:underline focus-ring"
        >
          ← Back to home
        </button>
      </div>
    );
  }

  const accent = project.accentColor;

  return (
    <div className="relative min-h-screen bg-paper text-ink">
      {/* Ambient accent glow at the top */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-gradient-to-b ${accent.gradient} opacity-[0.08] blur-3xl`}
      />

      <div className="relative max-w-5xl mx-auto px-5 md:px-8 py-16 md:py-24">
        {/* Back link */}
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 text-sm font-mono text-inkmuted hover:text-ink transition-colors focus-ring"
        >
          <ArrowLeft size={16} /> Back to projects
        </Link>

        {/* ── Hero ──────────────────────────────────────────── */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 mb-16"
        >
          {project.featured && (
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 mb-5 rounded-full border text-[11px] font-mono uppercase tracking-widest ${accent.bgSoft} ${accent.border} ${accent.text}`}
            >
              <Sparkles size={12} /> Featured
            </span>
          )}

          <h1
            className={`inline-block font-display text-4xl md:text-6xl font-semibold leading-tight mb-4 bg-gradient-to-r ${accent.gradient} bg-clip-text text-transparent`}
          >
            {project.name}
          </h1>

          <p className="text-lg md:text-xl text-inkmuted max-w-3xl leading-relaxed mb-6">
            {project.tagline}
          </p>

          {/* Meta chips */}
          <div className="flex flex-wrap items-center gap-2 mb-8">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-inkmuted border border-line rounded-full px-3 py-1.5">
              <User size={12} /> {project.role}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-inkmuted border border-line rounded-full px-3 py-1.5">
              <Calendar size={12} /> {project.year}
            </span>
          </div>

          {/* Primary CTAs */}
          <div className="flex flex-wrap gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium text-white ${accent.bg} hover:opacity-90 transition-opacity ${accent.glow} focus-ring`}
            >
              <ExternalLink size={16} /> Live Demo
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium text-ink border border-line hover:bg-white/5 transition-colors focus-ring"
            >
              <Github size={16} /> View Code
            </a>
          </div>
        </motion.header>

        {/* ── Highlights ────────────────────────────────────── */}
        <section className="mb-16">
          <SectionLabel>Highlights</SectionLabel>
          <div className="grid md:grid-cols-3 gap-4 mt-4">
            {project.highlights.map((h, i) => (
              <motion.div
                key={h}
                {...fadeUp(i)}
                className={`p-5 rounded-2xl border ${accent.border} bg-white/[0.02] backdrop-blur-sm`}
              >
                <div
                  className={`w-8 h-8 rounded-lg ${accent.bgSoft} ${accent.text} flex items-center justify-center text-xs font-mono mb-3`}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
                <p className="text-sm text-ink leading-relaxed">{h}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── Tech stack ────────────────────────────────────── */}
        <section className="mb-16">
          <SectionLabel>Tech Stack</SectionLabel>
          <div className="flex flex-wrap gap-2 mt-4">
            {project.stack.map((t) => (
              <span
                key={t}
                className="text-xs font-mono px-3 py-1.5 rounded-full border border-line text-inkmuted"
              >
                {t}
              </span>
            ))}
          </div>
        </section>

        {/* ── About ─────────────────────────────────────────── */}
        <section className="mb-16">
          <SectionLabel>About this project</SectionLabel>
          <p className="mt-4 text-inkmuted leading-relaxed">
            {project.description}
          </p>
        </section>

        {/* ── Challenge & What's next ───────────────────────── */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          <motion.div
            {...fadeUp(0)}
            className="p-6 rounded-2xl border border-line bg-white/[0.02]"
          >
            <div className="flex items-center gap-2 mb-3 text-ink">
              <Target size={16} className={accent.text} />
              <h3 className="font-semibold">The Challenge</h3>
            </div>
            <p className="text-sm text-inkmuted leading-relaxed">
              {project.challenges}
            </p>
          </motion.div>

          <motion.div
            {...fadeUp(1)}
            className="p-6 rounded-2xl border border-line bg-white/[0.02]"
          >
            <div className="flex items-center gap-2 mb-3 text-ink">
              <TrendingUp size={16} className={accent.text} />
              <h3 className="font-semibold">What's Next</h3>
            </div>
            <p className="text-sm text-inkmuted leading-relaxed">
              {project.improvements}
            </p>
          </motion.div>
        </div>

        {/* ── Bottom CTA ────────────────────────────────────── */}
        <motion.div
          {...fadeUp(0)}
          className={`relative overflow-hidden rounded-3xl border ${accent.border} p-8 md:p-10 text-center`}
        >
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${accent.gradient} opacity-[0.06]`}
          />
          <div className="relative">
            <h2 className="font-display text-2xl md:text-3xl mb-3">
              Try it live
            </h2>
            <p className="text-inkmuted mb-6 max-w-lg mx-auto">
              Explore {project.name} on your own — or dig into the code on
              GitHub.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium text-white ${accent.bg} hover:opacity-90 transition-opacity focus-ring`}
              >
                <ExternalLink size={16} /> Open {project.name}
              </a>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium text-ink border border-line hover:bg-white/5 transition-colors focus-ring"
              >
                <Github size={16} /> Source code
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

// ── Small helper ─────────────────────────────────────────────
function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-3">
      <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-inkmuted">
        {children}
      </span>
      <span className="h-px flex-1 bg-line" />
    </div>
  );
}