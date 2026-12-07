import { ArrowUpRight, ArrowUp } from "lucide-react";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Works", href: "#works" },
  { label: "Experience", href: "#experience" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="border-t border-[var(--border)] bg-[var(--background)]">
      <div className="site-container py-10 sm:py-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <a href="#home" className="inline-flex items-center text-2xl font-semibold tracking-[-0.07em]">
              KAMAL<span className="ml-0.5 text-sm">®</span>
            </a>

            <p className="mt-4 max-w-xs text-sm leading-7 text-[var(--foreground-secondary)]">
              Independent Creative Freelancer.
              <br />
              Designing ideas. Building experiences.
            </p>
          </div>

          <div>
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.14em] text-[var(--foreground-muted)]">Navigation</p>

            <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-10 gap-y-4 sm:grid-cols-3">
              {navigation.map((item) => (
                <a key={item.label} href={item.href} className="group inline-flex w-fit items-center gap-1 text-sm text-[var(--foreground-secondary)] transition-colors hover:text-[var(--foreground)]">
                  {item.label}
                  <ArrowUpRight size={12} className="opacity-0 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-[var(--border)] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[var(--foreground-muted)]">© {currentYear} KAMAL®. All rights reserved.</p>

          <a href="#home" className="group inline-flex items-center gap-2 text-xs font-medium text-[var(--foreground-secondary)] transition-colors hover:text-[var(--foreground)]">
            Back to top
            <span className="flex size-8 items-center justify-center rounded-full border border-[var(--border)] transition-colors group-hover:border-[var(--foreground)]">
              <ArrowUp size={14} />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
