"use client";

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
        }}
      />

      {/* Blue glow top-left */}
      <div
        className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(74,96,232,0.18) 0%, transparent 70%)",
        }}
      />

      {/* Decorative rings right */}
      <div
        className="absolute -right-48 top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full pointer-events-none"
        style={{ border: "1px solid rgba(255,255,255,0.04)" }}
      />
      <div
        className="absolute -right-72 top-1/2 -translate-y-1/2 w-[760px] h-[760px] rounded-full pointer-events-none"
        style={{ border: "1px solid rgba(255,255,255,0.025)" }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-8 md:px-16 w-full pt-24 pb-20">

        {/* Status badge — CSS animation */}
        <div
          className="inline-flex items-center gap-2.5 mb-14 px-4 py-2 rounded-full hero-fade-1"
          style={{
            border: "1px solid rgba(74,96,232,0.25)",
            background: "rgba(74,96,232,0.08)",
          }}
        >
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{
              background: "#22c55e",
              boxShadow: "0 0 6px #22c55e",
            }}
          />
          <span
            className="text-xs font-medium tracking-widest uppercase"
            style={{ color: "var(--muted)" }}
          >
            Available for work · Sri Lanka
          </span>
        </div>

        {/* Name */}
        <div className="mb-0">
          <div className="overflow-hidden">
            <h1
              className="font-bold leading-none tracking-tighter text-white hero-slide-1"
              style={{ fontSize: "clamp(3.5rem, 11vw, 9.5rem)" }}
            >
              Shaminda
            </h1>
          </div>
          <div className="overflow-hidden">
            <h1
              className="font-bold leading-none tracking-tighter hero-slide-2"
              style={{
                fontSize: "clamp(3.5rem, 11vw, 9.5rem)",
                color: "var(--accent)",
              }}
            >
              Malaka
            </h1>
          </div>
        </div>

        {/* Divider */}
        <div
          className="h-px mt-10 mb-10 max-w-2xl hero-line"
          style={{ background: "rgba(255,255,255,0.08)" }}
        />

        {/* Tagline + CTAs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 max-w-4xl hero-fade-2">
          <p
            className="text-lg md:text-xl font-light leading-relaxed max-w-md"
            style={{ color: "var(--muted)" }}
          >
            Full Stack Developer &amp; Problem Solver.
            <br />
            Building digital products that scale.
          </p>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={scrollToProjects}
              className="px-7 py-3.5 text-sm font-semibold rounded-full text-white transition-all duration-300 hover:scale-105 active:scale-95 hover:opacity-90"
              style={{ background: "var(--accent)" }}
            >
              View Work
            </button>
            <button
              onClick={scrollToContact}
              className="px-7 py-3.5 text-sm font-semibold rounded-full text-white transition-all duration-300 hover:scale-105 active:scale-95"
              style={{ border: "1px solid rgba(255,255,255,0.18)" }}
            >
              Contact
            </button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 hero-fade-3">
        <span className="text-xs tracking-widest uppercase" style={{ color: "var(--muted)" }}>
          Scroll
        </span>
        <div
          className="w-px h-10 scroll-bounce"
          style={{
            background: "linear-gradient(to bottom, rgba(255,255,255,0.25), transparent)",
          }}
        />
      </div>
    </section>
  );
}
