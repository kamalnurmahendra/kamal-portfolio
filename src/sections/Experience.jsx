import { motion } from "motion/react";
import { ArrowUpRight, BriefcaseBusiness, Code2, Layers3, Palette, Wrench } from "lucide-react";

const experiences = [
  {
    number: "01",
    role: "Frontend Development Intern",
    company: "Campus Digital Indonesia",
    type: "Internship",
    description: "Worked on frontend website development using React.js, including website layouts, reusable components, navigation, and interface improvements.",
    activities: ["React.js components", "Website layout implementation", "Git and version control", "Frontend and API integration"],
  },
  {
    number: "02",
    role: "Independent Creative Projects",
    company: "Personal Projects",
    type: "Creative Exploration",
    description: "Exploring ideas and developing digital projects across web experiences, e-commerce, and mobile application concepts.",
    activities: ["Digital product exploration", "Website development", "Interface design", "Creative problem solving"],
  },
];

const skillGroups = [
  {
    title: "Development",
    description: "Building and developing digital experiences.",
    icon: Code2,
    skills: ["HTML", "CSS", "JavaScript", "React.js", "Tailwind CSS"],
  },
  {
    title: "Creative & Interface",
    description: "Creating clear and thoughtful user interfaces.",
    icon: Palette,
    skills: ["UI Design", "Responsive Layout", "Visual Composition"],
  },
  {
    title: "Tools & Workflow",
    description: "Tools used throughout the development process.",
    icon: Wrench,
    skills: ["VS Code", "Git", "GitHub", "Vite"],
  },
  {
    title: "Exploration",
    description: "Technologies explored through personal projects.",
    icon: Layers3,
    skills: ["Flutter", "Laravel", "Bootstrap"],
  },
];

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

function Experience() {
  return (
    <section id="experience" className="section-padding" style={{ background: "var(--background)", color: "var(--foreground)" }}>
      <div className="site-container">
        {/* EXPERIENCE HEADER */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="mb-14 flex items-center justify-between border-b pb-5 md:mb-20"
          style={{ borderColor: "var(--border)" }}>
          <p className="eyebrow">03 / Experience</p>
          <span className="text-xs" style={{ color: "var(--foreground-muted)" }}>
            My professional journey
          </span>
        </motion.div>

        {/* EXPERIENCE INTRO */}
        <div className="mb-16 grid gap-8 md:mb-20 md:grid-cols-12 md:items-end">
          <motion.h2 variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-[clamp(2.8rem,6vw,6rem)] font-semibold leading-[0.98] tracking-[-0.065em] md:col-span-8">
            The journey
            <br />
            behind the <span style={{ color: "var(--foreground-muted)" }}>work.</span>
          </motion.h2>

          <motion.p
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="max-w-md text-sm leading-7 md:col-span-4 md:justify-self-end"
            style={{ color: "var(--foreground-secondary)" }}>
            Every experience is an opportunity to learn, experiment, and develop a better understanding of creativity and technology.
          </motion.p>
        </div>

        {/* EXPERIENCE LIST */}
        <div className="mb-28 md:mb-36">
          <div className="mb-8 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <BriefcaseBusiness size={18} strokeWidth={1.5} style={{ color: "var(--foreground-secondary)" }} />
              <h3 className="text-lg font-semibold tracking-tight">Selected Experience</h3>
            </div>

            <span className="text-xs" style={{ color: "var(--foreground-muted)" }}>
              02 entries
            </span>
          </div>

          <div style={{ borderTop: "1px solid var(--border)" }}>
            {experiences.map((item, index) => (
              <motion.article
                key={item.number}
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                className="grid gap-6 border-b py-9 md:grid-cols-12 md:gap-10 md:py-12"
                style={{ borderColor: "var(--border)" }}>
                {/* NUMBER & TYPE */}
                <div className="flex items-start justify-between md:col-span-2 md:flex-col md:gap-3">
                  <span className="text-xs font-medium tracking-wider" style={{ color: "var(--foreground-muted)" }}>
                    {item.number}
                  </span>

                  <span
                    className="rounded-full border px-3 py-1.5 text-[10px] uppercase tracking-wider md:rounded-none md:border-0 md:px-0"
                    style={{
                      borderColor: "var(--border)",
                      color: "var(--foreground-secondary)",
                    }}>
                    {item.type}
                  </span>
                </div>

                {/* ROLE & DESCRIPTION */}
                <div className="md:col-span-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="text-xl font-semibold leading-snug tracking-[-0.04em] md:text-2xl">{item.role}</h4>

                      <p className="mt-2 text-sm" style={{ color: "var(--foreground-secondary)" }}>
                        {item.company}
                      </p>
                    </div>

                    <ArrowUpRight size={19} strokeWidth={1.5} className="mt-1 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" style={{ color: "var(--foreground-muted)" }} />
                  </div>

                  <p className="mt-6 max-w-xl text-sm leading-7" style={{ color: "var(--foreground-secondary)" }}>
                    {item.description}
                  </p>
                </div>

                {/* ACTIVITIES */}
                <div className="md:col-span-4 md:pt-1">
                  <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.18em]" style={{ color: "var(--foreground-muted)" }}>
                    Key Activities
                  </p>

                  <ul className="space-y-3">
                    {item.activities.map((activity) => (
                      <li key={activity} className="flex items-start gap-3 text-xs leading-5" style={{ color: "var(--foreground-secondary)" }}>
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full" style={{ background: "var(--foreground-muted)" }} />
                        {activity}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* SEPARATE SKILLS AREA */}
        <section id="skills" className="border-t pt-12 md:pt-16" style={{ borderColor: "var(--border)" }}>
          <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.65 }} className="mb-12 grid gap-6 md:mb-16 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="eyebrow mb-5">04 / Skills & Tools</p>

              <h3 className="text-[clamp(2.4rem,5vw,4.8rem)] font-semibold leading-[1] tracking-[-0.06em]">
                What I work
                <br />
                <span style={{ color: "var(--foreground-muted)" }}>with.</span>
              </h3>
            </div>

            <p className="max-w-sm text-sm leading-7 md:col-span-5 md:justify-self-end" style={{ color: "var(--foreground-secondary)" }}>
              A collection of technologies, creative disciplines, and tools that I use and continue to explore.
            </p>
          </motion.div>

          {/* SKILL CARDS */}
          <div className="grid gap-3 sm:grid-cols-2">
            {skillGroups.map((group, index) => {
              const Icon = group.icon;

              return (
                <motion.article
                  key={group.title}
                  variants={reveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: index * 0.08 }}
                  className="flex min-h-[230px] flex-col justify-between rounded-sm border p-6 md:min-h-[250px] md:p-8"
                  style={{
                    background: "var(--surface)",
                    borderColor: "var(--border)",
                  }}>
                  <div>
                    <div className="mb-7 flex items-center justify-between">
                      <Icon size={21} strokeWidth={1.5} style={{ color: "var(--foreground-secondary)" }} />

                      <span className="text-[10px] tracking-widest" style={{ color: "var(--foreground-muted)" }}>
                        0{index + 1}
                      </span>
                    </div>

                    <h4 className="text-lg font-semibold tracking-tight">{group.title}</h4>

                    <p className="mt-2 text-xs leading-6" style={{ color: "var(--foreground-secondary)" }}>
                      {group.description}
                    </p>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border px-3 py-2 text-[11px] transition-colors duration-300"
                        style={{
                          borderColor: "var(--border)",
                          color: "var(--foreground-secondary)",
                        }}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* CLOSING STATEMENT */}
        <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.7 }} className="mt-20 border-t pt-8 md:mt-28 md:pt-10" style={{ borderColor: "var(--border)" }}>
          <p className="max-w-3xl text-2xl font-medium leading-relaxed tracking-[-0.04em] md:text-4xl">
            Still learning. Still exploring. <span style={{ color: "var(--foreground-muted)" }}>Always creating.</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default Experience;
