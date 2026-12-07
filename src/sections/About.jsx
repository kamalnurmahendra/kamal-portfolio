import { motion } from "motion/react";
import { ArrowDownRight, ArrowUpRight, Code2, Lightbulb, Palette, Sparkles } from "lucide-react";

const capabilities = [
  {
    number: "01",
    title: "Creative Thinking",
    description: "Exploring ideas, finding perspectives, and turning concepts into purposeful solutions.",
    icon: Lightbulb,
    label: "Ideas & Concepts",
  },
  {
    number: "02",
    title: "Visual Design",
    description: "Creating clear and thoughtful visual experiences through composition, layout, and detail.",
    icon: Palette,
    label: "Visual & Interface",
  },
  {
    number: "03",
    title: "Digital Creation",
    description: "Combining creativity and technology to shape engaging digital experiences.",
    icon: Sparkles,
    label: "Digital Experiences",
  },
  {
    number: "04",
    title: "Frontend Development",
    description: "Bringing ideas to life through responsive interfaces and modern web technologies.",
    icon: Code2,
    label: "Web Development",
  },
];

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

function About() {
  return (
    <section
      id="about"
      className="section-padding scroll-mt-[var(--navbar-height)]"
      style={{
        backgroundColor: "var(--background)",
        color: "var(--foreground)",
      }}>
      <div className="site-container">
        {/* SECTION HEADER */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between border-b pb-5"
          style={{ borderColor: "var(--border)" }}>
          <p className="eyebrow">01 / About Me</p>

          <span className="hidden text-xs sm:block" style={{ color: "var(--foreground-muted)" }}>
            Getting to know me
          </span>
        </motion.div>

        {/* INTRODUCTION */}
        <div className="grid gap-10 py-16 md:py-24 lg:grid-cols-12 lg:gap-12">
          <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.7 }} className="lg:col-span-7">
            <p className="eyebrow mb-6">A little about who I am</p>

            <h2 className="max-w-3xl text-[clamp(2.8rem,6vw,6rem)] font-semibold leading-[0.98] tracking-[-0.075em]" style={{ color: "var(--foreground)" }}>
              Creativity meets
              <span className="block" style={{ color: "var(--foreground-muted)" }}>
                purpose and
              </span>
              technology.
            </h2>
          </motion.div>

          <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.7, delay: 0.15 }} className="flex flex-col justify-end lg:col-span-5 lg:pb-2">
            <span className="mb-5 text-xs font-medium uppercase tracking-[0.16em]" style={{ color: "var(--foreground-muted)" }}>
              Hello, I'm Kamal.
            </span>

            <p className="text-[15px] leading-8 sm:text-base" style={{ color: "var(--foreground-secondary)" }}>
              I'm an independent creative freelancer interested in the intersection of design, creativity, and technology. I enjoy exploring ideas and turning them into digital experiences that are not only visually engaging, but also
              useful and meaningful.
            </p>

            <p className="mt-5 text-[14px] leading-7" style={{ color: "var(--foreground-muted)" }}>
              For me, good digital work is about more than how something looks. It's about how thoughtfully it works and how people experience it.
            </p>

            <a
              href="#contact"
              className="group mt-8 flex w-fit items-center gap-3 border-b pb-3 text-sm font-medium transition-opacity hover:opacity-60"
              style={{
                color: "var(--foreground)",
                borderColor: "var(--foreground)",
              }}>
              Let's work together
              <ArrowUpRight size={17} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
          </motion.div>
        </div>

        {/* CAPABILITIES INTRO */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-between gap-6 border-t py-10 md:flex-row md:items-end md:py-12"
          style={{ borderColor: "var(--border)" }}>
          <div>
            <p className="eyebrow mb-4">What I Bring</p>

            <h3 className="text-3xl font-semibold tracking-[-0.06em] sm:text-4xl">Areas of focus.</h3>
          </div>

          <p className="max-w-md text-sm leading-7" style={{ color: "var(--foreground-muted)" }}>
            A combination of creative perspectives and technical approaches to make ideas happen.
          </p>
        </motion.div>

        {/* CAPABILITIES */}
        <div className="grid grid-cols-1 border-l border-t sm:grid-cols-2" style={{ borderColor: "var(--border)" }}>
          {capabilities.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.number}
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                }}
                className="group relative flex min-h-[245px] flex-col border-b border-r p-6 transition-colors duration-300 sm:p-8 lg:min-h-[270px] lg:p-10"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--background)",
                }}
                whileHover={{
                  backgroundColor: "var(--surface-soft)",
                }}>
                <div className="flex items-center justify-between">
                  <span className="text-xs tabular-nums" style={{ color: "var(--foreground-muted)" }}>
                    {item.number}
                  </span>

                  <Icon size={21} strokeWidth={1.4} style={{ color: "var(--foreground-secondary)" }} className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </div>

                <div className="mt-auto pt-12">
                  <span className="mb-3 block text-[10px] font-medium uppercase tracking-[0.16em]" style={{ color: "var(--foreground-muted)" }}>
                    {item.label}
                  </span>

                  <h4 className="text-xl font-semibold tracking-[-0.04em] sm:text-2xl">{item.title}</h4>

                  <p className="mt-3 max-w-sm text-sm leading-7" style={{ color: "var(--foreground-muted)" }}>
                    {item.description}
                  </p>
                </div>

                <ArrowDownRight
                  size={18}
                  className="absolute bottom-8 right-8 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:translate-y-1 group-hover:opacity-100"
                  style={{ color: "var(--foreground-secondary)" }}
                />
              </motion.article>
            );
          })}
        </div>

        {/* CLOSING STATEMENT */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="mt-16 flex flex-col gap-5 border-t pt-7 sm:mt-20 md:flex-row md:items-center md:justify-between"
          style={{ borderColor: "var(--border)" }}>
          <p className="max-w-xl text-sm leading-7" style={{ color: "var(--foreground-secondary)" }}>
            Always curious. Always learning. Always looking for better ways to turn ideas into something meaningful.
          </p>

          <span className="text-[10px] font-medium uppercase tracking-[0.18em]" style={{ color: "var(--foreground-muted)" }}>
            Think · Create · Build
          </span>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
