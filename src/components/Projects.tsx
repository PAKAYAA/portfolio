"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const projects = [
  {
    number: "001",
    title: "E-Commerce Platform",
    description:
      "A full-featured online storefront with real-time inventory management, Stripe payments, and a rich admin dashboard. Handles thousands of concurrent users.",
    stack: ["Next.js", "Node.js", "PostgreSQL", "Stripe"],
    href: "#",
  },
  {
    number: "002",
    title: "Real-time Chat App",
    description:
      "Scalable messaging platform with WebSocket support, end-to-end encryption, message persistence, and Redis-powered pub/sub for instant delivery.",
    stack: ["React", "Socket.io", "Redis", "Docker"],
    href: "#",
  },
  {
    number: "003",
    title: "AI Analytics Dashboard",
    description:
      "Data visualisation platform powered by machine learning, surfacing actionable business intelligence through clean interactive charts and automated reports.",
    stack: ["React", "Python", "FastAPI", "TensorFlow"],
    href: "#",
  },
];

function ArrowRight() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M3.75 9h10.5M10 5l4.5 4-4.5 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Projects() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="projects"
      ref={ref}
      className="py-32 md:py-44"
      style={{ background: "var(--bg-dark)" }}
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
            02
          </span>
          <div
            className="w-14 h-px"
            style={{ background: "rgba(255,255,255,0.1)" }}
          />
          <span
            className="text-xs font-semibold uppercase tracking-widest"
            style={{ color: "var(--muted)" }}
          >
            Projects
          </span>
        </motion.div>

        {/* Project rows */}
        <div className="space-y-4">
          {projects.map((project, i) => (
            <motion.a
              key={project.number}
              href={project.href}
              initial={{ opacity: 0, y: 32 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.8,
                delay: i * 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group block rounded-2xl p-8 md:p-10 transition-all duration-400"
              style={{
                border: "1px solid rgba(255,255,255,0.07)",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.borderColor = "rgba(74,96,232,0.35)";
                el.style.background = "rgba(255,255,255,0.025)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.borderColor = "rgba(255,255,255,0.07)";
                el.style.background = "transparent";
              }}
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <span
                      className="text-xs font-mono"
                      style={{ color: "rgba(74,96,232,0.6)" }}
                    >
                      {project.number}
                    </span>
                    <div
                      className="w-8 h-px"
                      style={{ background: "rgba(255,255,255,0.1)" }}
                    />
                  </div>
                  <h3
                    className="text-2xl md:text-3xl font-bold mb-3 tracking-tight transition-colors duration-300"
                    style={{ color: "#fff" }}
                    data-hover-accent="true"
                  >
                    {project.title}
                  </h3>
                  <p
                    className="text-base leading-relaxed max-w-xl"
                    style={{ color: "var(--muted)" }}
                  >
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-col items-start md:items-end gap-4 shrink-0">
                  <div className="flex flex-wrap gap-2 md:justify-end">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 text-xs font-medium rounded-full"
                        style={{
                          background: "rgba(255,255,255,0.05)",
                          border: "1px solid rgba(255,255,255,0.08)",
                          color: "var(--muted)",
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div
                    className="flex items-center gap-2 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ color: "var(--accent)" }}
                  >
                    <span>View Project</span>
                    <ArrowRight />
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
