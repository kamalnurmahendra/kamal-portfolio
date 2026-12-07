import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] scroll-mt-[var(--navbar-height)] flex-col justify-end overflow-hidden"
      style={{
        backgroundColor: "var(--background)",
        color: "var(--foreground)",
        paddingTop: "calc(var(--navbar-height) + 64px)",
        paddingBottom: "clamp(40px, 6vw, 84px)",
      }}>
      <div className="site-container w-full">
        {/* INTRO LABEL */}
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }} className="mb-8 flex items-center gap-3 md:mb-12">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-40" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>

          <span className="text-[10px] font-medium uppercase tracking-[0.2em] sm:text-[11px]" style={{ color: "var(--foreground-secondary)" }}>
            Independent Creative Freelancer
            <span className="mx-2 opacity-40">/</span>
            Indonesia
          </span>
        </motion.div>

        {/* MAIN CONTENT */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
          {/* HEADLINE */}
          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: 0.1 }} className="lg:col-span-9">
            <h1 className="max-w-[1100px] text-[clamp(3.25rem,9.2vw,8.6rem)] font-semibold leading-[0.9] tracking-[-0.085em]" style={{ color: "var(--foreground)" }}>
              Designing ideas
              <span style={{ color: "var(--foreground-muted)" }}>.</span>
              <br />
              Building
              <br />
              <span style={{ color: "var(--foreground-muted)" }}>experiences.</span>
            </h1>
          </motion.div>

          {/* SIDE INFORMATION */}
          <motion.aside
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.35 }}
            className="hidden border-l pb-1 pl-5 lg:col-span-3 lg:block"
            style={{ borderColor: "var(--border-strong)" }}>
            <span className="text-[10px] font-medium uppercase tracking-[0.18em]" style={{ color: "var(--foreground-muted)" }}>
              My approach
            </span>

            <p className="mt-4 max-w-[230px] text-[13px] leading-7" style={{ color: "var(--foreground-secondary)" }}>
              Exploring ideas through thoughtful design, creative thinking, and purposeful digital development.
            </p>

            <div className="mt-8">
              <span className="text-[10px] font-medium uppercase tracking-[0.18em]" style={{ color: "var(--foreground-muted)" }}>
                Based in
              </span>

              <p className="mt-2 text-[13px] font-medium">Indonesia</p>
            </div>
          </motion.aside>
        </div>

        {/* BOTTOM INTRODUCTION */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.4 }}
          className="mt-10 flex flex-col justify-between gap-7 border-t pt-6 sm:mt-12 sm:pt-7 md:flex-row md:items-end lg:mt-16"
          style={{ borderColor: "var(--border)" }}>
          <div className="max-w-[510px]">
            <span className="mb-3 block text-[10px] font-medium uppercase tracking-[0.18em]" style={{ color: "var(--foreground-muted)" }}>
              A little introduction
            </span>

            <p className="text-[14px] leading-7 sm:text-[15px] sm:leading-8" style={{ color: "var(--foreground-secondary)" }}>
              I'm Kamal, an independent creative freelancer passionate about turning ideas into thoughtful, functional, and meaningful digital experiences.
            </p>
          </div>

          <a href="#works" className="group flex w-fit shrink-0 items-center gap-4 border-b pb-3 text-[13px] font-medium transition-opacity hover:opacity-60" style={{ borderColor: "var(--foreground)" }}>
            Explore my work
            <ArrowUpRight size={17} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </motion.div>

        {/* SCROLL INDICATOR */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 0.75 }} className="mt-8 flex items-center gap-3 sm:mt-10" style={{ color: "var(--foreground-muted)" }}>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}>
            <ArrowDown size={14} />
          </motion.span>

          <span className="text-[9px] font-medium uppercase tracking-[0.2em]">Scroll to explore</span>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
