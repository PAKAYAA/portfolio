"use client";

import { motion } from "framer-motion";

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
};

const slideUp = {
  hidden: { opacity: 0, y: 60 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
};

export default function Hero() {
  const scrollToProjects = () =>
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  const scrollToContact = () =>
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ background: "var(--bg-dark)" }}
    >
      {/* Dot grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.07) 1px, transparent 1px)",
          backgroundSize: "38px 38px",
          opacity: 0.8,
        }}
      />

      {/* Blue glow top-left */}
      <div
        className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(74,96,232,0.15) 0%, transparent 70%)",
        }}
      />

      {/* Decorative circles right */}
      <div
        className="absolute -right-48 top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full"
        style={{ border: "1px solid rgba(255,255,255,0.04)" }}
      />
      <div
        className="absolute -right-72 top-1/2 -translate-y-1/2 w-[760px] h-[760px] rounded-full"
        style={{ border: "1px solid rgba(255,255,255,0.03)" }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-8 md:px-16 w-full pt-24 pb-20">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2.5 mb-14 px-4 py-2 rounded-full"
          style={{ border: "1px solid rgba(74,96,232,0.25)", background: "rgba(74,96,232,0.08)" }}
        >
          <span
            className="w-2 h-2 rounded-full"
            style={{ background: "#22c55e", boxShadow: "0 0 6px #22c55e" }}
          />
          <span className="text-xs font-medium tracking-widest uppercase" style={{ color: "var(--muted)" }}>
            Available for work · Sri Lanka
          </span>
        </motion.div>

        {/* Name */}
        <motion.div variants={stagger} initial="hidden" animate="show">
          <div className="overflow-hidden mb-1">
            <motion.h1
              variants={slideUp}
              className="font-bold leading-none tracking-tighter text-white"
              style={{ fontSize: "clamp(3.5rem, 11vw, 9.5rem)" }}
            >
              Shaminda
            </motion.h1>
          </div>
          <div className="overflow-hidden">
            <motion.h1
              variants={slideUp}
              className="font-bold leading-none tracking-tighter"
              style={{
                fontSize: "clamp(3.5rem, 11vw, 9.5rem)",
                color: "var(--accent)",
              }}
            >
              Malaka
            </motion.h1>
          </div>
        </motion.div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="h-px mt-10 mb-10 max-w-2xl origin-left"
          style={{ background: "rgba(255,255,255,0.08)" }}
        />

        {/* Tagline + CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-8 max-w-4xl"
        >
          <p
            className="text-lg md:text-xl font-light leading-relaxed max-w-md"
            style={{ color: "var(--muted)" }}
          >
            Full Stack Developer & Problem Solver.
            <br />
            Building digital products that scale.
          </p>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={scrollToProjects}
              className="px-7 py-3.5 text-sm font-semibold rounded-full text-white transition-all duration-300 hover:scale-105 active:scale-95"
              style={{ background: "var(--accent)" }}
            >
              View Work
            </button>
            <button
              onClick={scrollToContact}
              className="px-7 py-3.5 text-sm font-semibold rounded-full text-white transition-all duration-300 hover:scale-105 active:scale-95"
              style={{ border: "1px solid rgba(255,255,255,0.15)" }}
            >
              Contact
            </button>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span
          className="text-xs tracking-widest uppercase"
          style={{ color: "var(--muted)" }}
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-10"
          style={{ background: "linear-gradient(to bottom, rgba(255,255,255,0.2), transparent)" }}
        />
      </motion.div>
    </section>
  );
}
