import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";

const contactEmail = "YOUR_EMAIL@example.com";

function Contact() {
  return (
    <section id="contact" className="section-padding" aria-labelledby="contact-heading">
      <div className="site-container">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] px-6 py-12 sm:px-10 sm:py-16 md:px-16 md:py-20">
          <div className="relative z-10">
            <p className="eyebrow mb-8">06 / Get in Touch</p>

            <div className="max-w-4xl">
              <h2 id="contact-heading" className="text-5xl font-medium leading-[1.02] tracking-[-0.065em] sm:text-6xl md:text-7xl lg:text-8xl">
                Have an idea?
                <br />
                <span className="text-[var(--foreground-muted)]">Let's build it.</span>
              </h2>

              <p className="mt-8 max-w-xl text-sm leading-7 text-[var(--foreground-secondary)] sm:text-base">I'm always open to meaningful collaborations, creative projects, and opportunities to build something useful together.</p>

              <a
                href={`mailto:${contactEmail}`}
                className="group mt-10 inline-flex items-center gap-4 rounded-full bg-[var(--foreground)] px-6 py-4 text-sm font-medium text-[var(--background)] transition-transform duration-300 hover:-translate-y-1">
                <Mail size={17} />
                Let's talk about your project
                <ArrowUpRight size={17} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
            </div>
          </div>

          <div className="pointer-events-none absolute -bottom-24 -right-20 size-72 rounded-full border border-[var(--border)] sm:size-96" />
          <div className="pointer-events-none absolute -bottom-12 -right-8 size-52 rounded-full border border-[var(--border)] sm:size-72" />
        </motion.div>

        <div className="mt-8 flex flex-col gap-3 text-xs text-[var(--foreground-muted)] sm:flex-row sm:items-center sm:justify-between">
          <span>Based in Indonesia</span>
          <span>Available for selected projects & collaborations</span>
        </div>
      </div>
    </section>
  );
}

export default Contact;
