import { motion } from "framer-motion";
import { Monitor, Server, Wrench, Sparkles } from "lucide-react";
import { skillGroups, currentlyLearning } from "../data/skills";
import TechIcon from "./TechIcon";

const categoryIconMap = {
  Frontend: Monitor,
  Backend: Server,
  "Tools & Deploy": Wrench,
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative py-24 md:py-32 px-5 md:px-8 overflow-hidden"
    >
      {/* ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-20 h-72 w-72 rounded-full bg-pine/5 blur-[160px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 bottom-0 h-72 w-72 rounded-full bg-terracotta/5 blur-[160px]"
      />

      <div className="max-w-6xl mx-auto relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-12 md:mb-16 max-w-2xl"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-pine">
              Skills
            </span>
            <span className="h-px w-16 bg-pine/40" />
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-semibold text-ink leading-tight mb-4">
            Tools I use to{" "}
            <span className="bg-gradient-to-r from-terracotta to-pine bg-clip-text text-transparent">
              ship real products.
            </span>
          </h2>
          <p className="text-inkmuted max-w-xl text-base md:text-lg leading-relaxed">
            A working stack — not a checklist. Every tool here has been used
            in at least one project currently live in production.
          </p>
        </motion.div>

        {/* Category grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {skillGroups.map((group, gi) => {
            const CategoryIcon = categoryIconMap[group.title] || Wrench;
            const a = group.accent;
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.55,
                  delay: gi * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group relative p-6 rounded-2xl bg-white/[0.02] border border-line ${a.hoverBorder} hover:bg-white/[0.04] ${a.shadow} transition-all duration-300`}
              >
                {/* Category header */}
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-2 rounded-lg ${a.bg} border ${a.border} ${a.text}`}
                    >
                      <CategoryIcon size={16} />
                    </div>
                    <h3 className="font-semibold text-ink">{group.title}</h3>
                  </div>
                  <span
                    className={`text-[10px] font-mono ${a.text} opacity-70`}
                  >
                    {group.items.length} skills
                  </span>
                </div>

                {/* Skill pills with icons */}
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill.name}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/[0.03] border border-line text-xs text-inkmuted ${a.hoverBorder} ${a.hoverText} transition-colors`}
                    >
                      <TechIcon
                        name={skill.icon}
                        size={11}
                        className={a.text}
                      />
                      {skill.name}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Currently learning strip */}
        {currentlyLearning.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="mt-8 md:mt-10 p-5 md:p-6 rounded-2xl border border-dashed border-line bg-white/[0.01]"
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-inkmuted">
                <Sparkles size={12} className="text-terracotta" />
                Currently learning
              </span>
              <span className="hidden md:block h-4 w-px bg-line" />
              <div className="flex flex-wrap gap-1.5">
                {currentlyLearning.map((skill) => (
                  <span
                    key={skill.name}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/[0.03] border border-line text-xs text-inkmuted hover:border-terracotta/40 hover:text-terracotta transition-colors"
                  >
                    <TechIcon
                      name={skill.icon}
                      size={11}
                      className="text-terracotta"
                    />
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}