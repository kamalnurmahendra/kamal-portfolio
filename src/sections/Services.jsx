import { motion } from "motion/react";
import { ArrowUpRight, Code2, LayoutTemplate, Smartphone, Wrench } from "lucide-react";

const services = [
  {
    number: "01",
    title: "Website Development",
    description: "Building functional websites with a clean structure, thoughtful details, and a focus on user experience.",
    icon: Code2,
    capabilities: ["React.js", "Vite", "Frontend Development"],
  },
  {
    number: "02",
    title: "Responsive Web Design",
    description: "Creating responsive layouts that feel consistent and comfortable across desktop, tablet, and mobile devices.",
    icon: LayoutTemplate,
    capabilities: ["Responsive Layout", "Visual Structure", "UI Design"],
  },
  {
    number: "03",
    title: "UI Implementation",
    description: "Translating design concepts into interactive interfaces with reusable components and clear visual hierarchy.",
    icon: Smartphone,
    capabilities: ["React Components", "Interactive UI", "CSS Styling"],
  },
  {
    number: "04",
    title: "Website Improvement",
    description: "Refining existing websites through layout adjustments, interface improvements, and practical frontend updates.",
    icon: Wrench,
    capabilities: ["UI Refinement", "Bug Fixing", "Optimization"],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: "easeOut",
    },
  },
};

function Services() {
  return (
    <section id="services" className="section-padding" aria-labelledby="services-heading">
      <div className="site-container">
        <div className="mb-12 flex flex-col gap-8 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow mb-5">05 / Services</p>

            <h2 id="services-heading" className="text-4xl font-medium leading-[1.08] tracking-[-0.055em] sm:text-5xl md:text-6xl">
              What I can
              <br />
              <span className="text-[var(--foreground-muted)]">bring to the table.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-[var(--foreground-secondary)] md:text-base">Practical digital solutions, thoughtful interfaces, and frontend experiences built with purpose.</p>
        </div>

        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }} className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <motion.article
                key={service.number}
                variants={cardVariants}
                className="group flex min-h-[320px] flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors duration-300 hover:border-[var(--border-strong)] sm:p-8 md:min-h-[350px]">
                <div>
                  <div className="mb-10 flex items-center justify-between">
                    <span className="text-xs font-medium tracking-[0.12em] text-[var(--foreground-muted)]">{service.number}</span>

                    <div className="flex size-11 items-center justify-center rounded-full border border-[var(--border)] text-[var(--foreground-secondary)] transition-all duration-300 group-hover:border-[var(--foreground)] group-hover:bg-[var(--foreground)] group-hover:text-[var(--background)]">
                      <Icon size={19} strokeWidth={1.6} />
                    </div>
                  </div>

                  <h3 className="mb-4 text-2xl font-medium tracking-[-0.04em] sm:text-3xl">{service.title}</h3>

                  <p className="max-w-lg text-sm leading-7 text-[var(--foreground-secondary)] sm:text-base">{service.description}</p>
                </div>

                <div className="mt-10 flex flex-wrap gap-2">
                  {service.capabilities.map((item) => (
                    <span key={item} className="rounded-full border border-[var(--border)] px-3 py-2 text-xs text-[var(--foreground-muted)]">
                      {item}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        <div className="mt-10 flex flex-col gap-5 border-t border-[var(--border)] pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-[var(--foreground-secondary)]">Have a project in mind? Let's make it happen.</p>

          <a href="#contact" className="group inline-flex w-fit items-center gap-3 text-sm font-medium text-[var(--foreground)]">
            Start a project
            <span className="flex size-9 items-center justify-center rounded-full border border-[var(--border)] transition-all duration-300 group-hover:border-[var(--foreground)] group-hover:bg-[var(--foreground)] group-hover:text-[var(--background)]">
              <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Services;
