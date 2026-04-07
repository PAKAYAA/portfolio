"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const navLinks = ["about", "projects", "contact"] as const;

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-16 py-5 transition-all duration-500"
      style={{
        backdropFilter: scrolled ? "blur(16px)" : "none",
        backgroundColor: scrolled ? "rgba(9, 9, 14, 0.85)" : "transparent",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.05)" : "1px solid transparent",
      }}
    >
      {/* Logo mark */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="group flex items-center gap-2"
        aria-label="Go to top"
      >
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold transition-all duration-300 group-hover:scale-110"
          style={{ background: "var(--accent)" }}
        >
          SM
        </div>
        <span
          className="text-sm font-medium hidden sm:block transition-colors duration-300"
          style={{ color: "var(--muted)" }}
        >
          Shaminda Malaka
        </span>
      </button>

      {/* Nav links */}
      <ul className="flex items-center gap-8 list-none m-0 p-0">
        {navLinks.map((link) => (
          <li key={link}>
            <button
              onClick={() => scrollTo(link)}
              className="text-sm font-medium uppercase tracking-widest transition-colors duration-300"
              style={{ color: "var(--muted)" }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLButtonElement).style.color = "#fff")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLButtonElement).style.color =
                  "var(--muted)")
              }
            >
              {link}
            </button>
          </li>
        ))}
      </ul>
    </motion.nav>
  );
}
