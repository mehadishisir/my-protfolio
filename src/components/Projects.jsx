import { motion } from "framer-motion";
import { projects } from "../data/projects";
import { ProjectCard, FeaturedProject } from "./ProjectCard";

export default function Projects() {
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="relative overflow-hidden py-24 md:py-32 px-5 md:px-8"
    >
      {/* ambient glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-terracotta/10 blur-[120px]" />
      </div>

      <div className="max-w-6xl mx-auto">
        {/* header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-14 md:mb-20 max-w-2xl"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-pine">
              Projects
            </span>
            <span className="h-px w-16 bg-pine/40" />
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-semibold text-ink leading-tight mb-4">
            Things I've built,{" "}
            <span className="bg-gradient-to-r from-terracotta to-pine bg-clip-text text-transparent">
              shipped to production.
            </span>
          </h2>
          <p className="text-inkmuted text-base md:text-lg leading-relaxed">
            Three full-stack projects — each one starts from a real problem and
            ships a working solution. Explore the live site, read the code, or
            dive into a case study.
          </p>
        </motion.div>

        {/* featured */}
        {featured && <FeaturedProject project={featured} />}

        {/* rest */}
        <div className="grid md:grid-cols-2 gap-5 md:gap-6 mt-5 md:mt-6">
          {rest.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}