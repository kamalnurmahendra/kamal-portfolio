import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";

import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Works", href: "#works" },
  { label: "Experience", href: "#experience" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("#home");

  // Menentukan menu aktif berdasarkan posisi scroll.
  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.map((link) => document.getElementById(link.href.slice(1))).filter(Boolean);

      const marker = window.scrollY + 180;
      let currentSection = "#home";

      sections.forEach((section) => {
        const sectionTop = section.getBoundingClientRect().top + window.scrollY;

        if (sectionTop <= marker) {
          currentSection = `#${section.id}`;
        }
      });

      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 10;

      if (atBottom) {
        currentSection = "#contact";
      }

      setActiveLink(currentSection);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  // Menutup menu mobile dengan tombol Escape.
  useEffect(() => {
    if (!menuOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  const handleNavigation = (event, href) => {
    event.preventDefault();

    setActiveLink(href);
    setMenuOpen(false);

    const target = document.getElementById(href.slice(1));

    if (!target) {
      console.warn(`Section ${href} tidak ditemukan.`);
      return;
    }

    const navbarHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--navbar-height")) || 76;

    const targetPosition = target.getBoundingClientRect().top + window.scrollY - navbarHeight;

    window.history.pushState(null, "", href);

    window.scrollTo({
      top: targetPosition,
      behavior: "smooth",
    });
  };

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl"
      style={{
        height: "var(--navbar-height)",
        backgroundColor: "color-mix(in srgb, var(--background) 88%, transparent)",
        borderColor: "var(--border)",
      }}>
      <nav className="site-container flex h-full items-center justify-between" aria-label="Main navigation">
        {/* BRAND */}
        <a href="#home" onClick={() => handleNavigation("#home")} className="group relative z-10 text-[21px] font-semibold tracking-[-0.075em]" style={{ color: "var(--foreground)" }} aria-label="KAMAL home">
          KAMAL
          <span style={{ color: "var(--foreground-muted)" }}>®</span>
        </a>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => {
            const isActive = activeLink === link.href;

            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleNavigation(link.href)}
                aria-current={isActive ? "location" : undefined}
                className="relative py-2 text-[12px] font-medium transition-colors duration-200"
                style={{
                  color: isActive ? "var(--foreground)" : "var(--foreground-muted)",
                }}>
                {link.label}

                {isActive && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    className="absolute -bottom-1 left-0 h-[2px] w-full rounded-full"
                    style={{
                      backgroundColor: "var(--foreground)",
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                    }}
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* RIGHT ACTIONS */}
        <div className="flex items-center gap-3">
          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMenuOpen((current) => !current)}
            className="flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden"
            style={{
              color: "var(--foreground)",
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
            }}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? "close" : "open"}
                initial={{
                  opacity: 0,
                  rotate: -45,
                  scale: 0.8,
                }}
                animate={{
                  opacity: 1,
                  rotate: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  rotate: 45,
                  scale: 0.8,
                }}
                transition={{ duration: 0.16 }}>
                {menuOpen ? <X size={19} /> : <Menu size={19} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </nav>

      {/* MOBILE NAVIGATION */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{
              duration: 0.24,
              ease: "easeInOut",
            }}
            className="overflow-hidden border-b lg:hidden"
            style={{
              backgroundColor: "var(--background)",
              borderColor: "var(--border)",
            }}>
            <div className="site-container pb-7 pt-3">
              <div className="flex flex-col">
                {navLinks.map((link, index) => {
                  const isActive = activeLink === link.href;

                  return (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      onClick={() => handleNavigation(link.href)}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.2,
                        delay: index * 0.035,
                      }}
                      className="flex items-center justify-between border-b py-4 text-[15px] font-medium"
                      style={{
                        color: isActive ? "var(--foreground)" : "var(--foreground-secondary)",
                        borderColor: "var(--border)",
                      }}>
                      {link.label}

                      {isActive && (
                        <ArrowUpRight
                          size={17}
                          style={{
                            color: "var(--foreground-muted)",
                          }}
                        />
                      )}
                    </motion.a>
                  );
                })}
              </div>

              <p className="mt-6 text-[10px] uppercase tracking-[0.16em]" style={{ color: "var(--foreground-muted)" }}>
                KAMAL® — Independent Creative Freelancer
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
