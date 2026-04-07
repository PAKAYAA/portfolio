export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="py-8"
      style={{
        background: "var(--bg-dark)",
        borderTop: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      <div className="max-w-7xl mx-auto px-8 md:px-16 flex flex-col sm:flex-row items-center justify-between gap-3">
        <span className="text-sm" style={{ color: "var(--muted)" }}>
          © {year} Shaminda Malaka
        </span>
        <span className="text-sm" style={{ color: "rgba(138,138,158,0.5)" }}>
          Built with Next.js & Framer Motion
        </span>
      </div>
    </footer>
  );
}
