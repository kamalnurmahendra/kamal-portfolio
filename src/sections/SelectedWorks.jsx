import { motion } from "motion/react";
import { ArrowUpRight, MoveUpRight } from "lucide-react";
import projects from "../data/projects";

function ProjectVisual({ project, featured = false }) {
  const { visual } = project;

  return (
    <div className={`group/visual relative flex overflow-hidden ${featured ? "aspect-[16/7] min-h-[260px]" : "aspect-[4/3]"}`} style={{ backgroundColor: visual.background }}>
      {/* Decorative shapes */}
      <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full opacity-50 blur-[1px] transition-transform duration-700 group-hover/visual:scale-125 sm:h-80 sm:w-80" style={{ backgroundColor: visual.accent }} />

      <div className="absolute -bottom-24 -left-16 h-56 w-56 rounded-full opacity-40 transition-transform duration-700 group-hover/visual:scale-110 sm:h-72 sm:w-72" style={{ backgroundColor: visual.accent }} />

      {/* Project identity */}
      <div className="relative z-10 flex w-full flex-col justify-between p-6 sm:p-8 lg:p-10">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] sm:text-xs" style={{ color: visual.foreground }}>
            {visual.label}
          </span>

          <span className="text-[9px] font-medium uppercase tracking-[0.16em] opacity-60 sm:text-[10px]" style={{ color: visual.foreground }}>
            Project {project.number}
          </span>
        </div>

        <div className="flex items-end justify-between gap-4">
          <h3 className={`max-w-[80%] font-semibold leading-[0.95] tracking-[-0.07em] ${featured ? "text-[clamp(2.2rem,6vw,5.5rem)]" : "text-[clamp(1.8rem,4vw,3.5rem)]"}`} style={{ color: visual.foreground }}>
            {visual.subtitle}
          </h3>

          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-500 group-hover/visual:rotate-45 sm:h-12 sm:w-12"
            style={{
              color: visual.foreground,
              borderColor: `${visual.foreground}55`,
            }}>
            <MoveUpRight size={20} strokeWidth={1.4} />
          </div>
        </div>
      </div>

      {/* Decorative bottom line */}
      <div className="absolute bottom-0 left-0 h-[3px] w-0 transition-all duration-700 group-hover/visual:w-full" style={{ backgroundColor: visual.foreground }} />
    </div>
  );
}

function ProjectCard({ project, index, featured = false }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.65,
        delay: index * 0.08,
      }}
      className={`group min-w-0 ${featured ? "md:col-span-2" : ""}`}>
      <div className="overflow-hidden">
        <ProjectVisual project={project} featured={featured} />
      </div>

      <div className="mt-5 flex flex-col gap-4 sm:mt-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="mb-3 flex flex-wrap items-center gap-2 text-[10px] font-medium uppercase tracking-[0.16em]" style={{ color: "var(--foreground-muted)" }}>
            <span>{project.number}</span>
            <span>/</span>
            <span>{project.category}</span>
          </div>

          <h3 className={`font-semibold tracking-[-0.045em] ${featured ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"}`} style={{ color: "var(--foreground)" }}>
            {project.title}
          </h3>

          <p className="mt-3 max-w-xl text-sm leading-7" style={{ color: "var(--foreground-muted)" }}>
            {project.description}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2 text-xs sm:mt-1" style={{ color: "var(--foreground-secondary)" }}>
          <span>{project.type}</span>
          <span style={{ color: "var(--border-strong)" }}>·</span>
          <span>{project.year}</span>
        </div>
      </div>
    </motion.article>
  );
}

function SelectedWorks() {
  return (
    <section
      id="works"
      className="section-padding scroll-mt-[var(--navbar-height)] overflow-hidden"
      style={{
        backgroundColor: "var(--background)",
        color: "var(--foreground)",
      }}>
      <div className="site-container">
        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between border-b pb-5"
          style={{ borderColor: "var(--border)" }}>
          <p className="eyebrow">02 / Selected Works</p>

          <span className="hidden text-xs sm:block" style={{ color: "var(--foreground-muted)" }}>
            A collection of projects
          </span>
        </motion.div>

        {/* SECTION INTRODUCTION */}
        <div className="grid gap-8 py-16 md:py-24 lg:grid-cols-12 lg:items-end">
          <motion.div initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="lg:col-span-8">
            <p className="eyebrow mb-5">Selected projects / 2024 — 2026</p>

            <h2 className="text-[clamp(3rem,7vw,7rem)] font-semibold leading-[0.92] tracking-[-0.08em]" style={{ color: "var(--foreground)" }}>
              Things I've
              <span className="block" style={{ color: "var(--foreground-muted)" }}>
                worked on.
              </span>
            </h2>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.15 }} className="lg:col-span-4 lg:pb-2">
            <p className="max-w-md text-sm leading-7 sm:text-[15px]" style={{ color: "var(--foreground-secondary)" }}>
              A selection of digital projects, creative explorations, and experiences shaped through curiosity, learning, and experimentation.
            </p>

            <div className="mt-7 flex items-center gap-3 text-xs" style={{ color: "var(--foreground-muted)" }}>
              <span className="text-2xl font-semibold tracking-[-0.06em]">{String(projects.length).padStart(2, "0")}</span>
              <span>Projects featured</span>
            </div>
          </motion.div>
        </div>

        {/* PROJECTS */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 md:gap-y-20">
          {projects.map((project, index) => (
            <ProjectCard key={project.number} project={project} index={index} featured={index === 0} />
          ))}
        </div>

        {/* CLOSING */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 flex flex-col gap-4 border-t pt-7 sm:mt-24 sm:flex-row sm:items-center sm:justify-between"
          style={{ borderColor: "var(--border)" }}>
          <p className="max-w-lg text-sm leading-7" style={{ color: "var(--foreground-secondary)" }}>
            Every project is an opportunity to explore something new, solve a problem, and keep growing.
          </p>

          <a href="#contact" className="group flex w-fit items-center gap-3 text-sm font-medium" style={{ color: "var(--foreground)" }}>
            Have a project in mind?
            <ArrowUpRight size={17} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default SelectedWorks;
