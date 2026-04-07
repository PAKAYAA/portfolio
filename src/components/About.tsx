"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const skills = [
  "React", "Next.js", "TypeScript", "Node.js",
  "PostgreSQL", "MongoDB", "Docker", "AWS",
  "GraphQL", "Redis", "Python", "Git",
];

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="about"
      ref={ref}
      className="py-32 md:py-44"
      style={{ background: "var(--bg-primary)" }}
    >
      <div className="max-w-7xl mx-auto px-8 md:px-16">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-20"
        >
          <span
            className="text-sm font-mono font-semibold"
            style={{ color: "var(--accent)" }}
          >
            01
          </span>
          <div className="w-14 h-px" style={{ background: "var(--border-light)" }} />
          <span
            className="text-xs font-semibold uppercase tracking-widest"
            style={{ color: "var(--muted)" }}
          >
            About
          </span>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 md:gap-28 items-start">
          {/* Bio column */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3
              className="text-4xl md:text-5xl font-bold leading-tight tracking-tight mb-8"
              style={{ color: "var(--text-primary)" }}
            >
              Crafting elegant solutions to complex problems.
            </h3>
            <div
              className="space-y-5 text-lg leading-relaxed"
              style={{ color: "var(--muted)" }}
            >
              <p>
                I&apos;m a Full Stack Developer with a passion for building high-quality
                web applications that deliver real value. I combine technical depth
                with an eye for clean, purposeful design.
              </p>
              <p>
                From architecting scalable backends to crafting smooth frontend
                experiences, I enjoy every layer of the stack. I believe great
                software lives at the intersection of engineering excellence and
                user empathy.
              </p>
            </div>
          </motion.div>

          {/* Skills column */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <p
              className="text-xs font-semibold uppercase tracking-widest mb-7"
              style={{ color: "var(--muted)" }}
            >
              Technologies
            </p>
            <div className="flex flex-wrap gap-2.5">
              {skills.map((skill, i) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.45 + i * 0.04 }}
                  className="px-4 py-2 text-sm font-medium rounded-full cursor-default transition-all duration-300"
                  style={{
                    border: "1px solid var(--border-light)",
                    color: "var(--text-primary)",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLSpanElement;
                    el.style.borderColor = "var(--accent)";
                    el.style.color = "var(--accent)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLSpanElement;
                    el.style.borderColor = "var(--border-light)";
                    el.style.color = "var(--text-primary)";
                  }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
