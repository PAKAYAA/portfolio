"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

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
          <span className="text-sm font-mono font-semibold" style={{ color: "var(--accent)" }}>
            01
          </span>
          <div className="w-14 h-px" style={{ background: "var(--border-light)" }} />
          <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--muted)" }}>
            About
          </span>
        </motion.div>

        {/* Three-column layout: photo | bio | skills */}
        <div className="grid md:grid-cols-[1fr_1.4fr_1fr] gap-12 md:gap-16 items-start">

          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            {/* Accent border behind photo */}
            <div
              className="absolute -bottom-3 -right-3 w-full h-full rounded-2xl"
              style={{ border: "2px solid var(--accent)", opacity: 0.25 }}
            />
            <div
              className="relative overflow-hidden rounded-2xl"
              style={{ aspectRatio: "3/4" }}
            >
              <Image
                src="/poto.png"
                alt="Shaminda Malaka"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover object-top grayscale"
                priority
              />
              {/* Subtle gradient overlay at bottom */}
              <div
                className="absolute bottom-0 left-0 right-0 h-24"
                style={{
                  background: "linear-gradient(to top, rgba(242,239,232,0.4), transparent)",
                }}
              />
            </div>
          </motion.div>

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3
              className="text-3xl md:text-4xl font-bold leading-tight tracking-tight mb-7"
              style={{ color: "var(--text-primary)" }}
            >
              Crafting elegant solutions to complex problems.
            </h3>
            <div className="space-y-5 text-base leading-relaxed" style={{ color: "var(--muted)" }}>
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

          {/* Skills */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <p
              className="text-xs font-semibold uppercase tracking-widest mb-6"
              style={{ color: "var(--muted)" }}
            >
              Technologies
            </p>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, i) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.5 + i * 0.04 }}
                  className="px-3.5 py-1.5 text-sm font-medium rounded-full cursor-default transition-all duration-300"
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
