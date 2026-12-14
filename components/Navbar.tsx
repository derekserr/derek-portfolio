export default function Navbar() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-5 sm:px-8">
        <a
          href="#top"
          className="font-display text-xl tracking-tight text-ink"
        >
          Derek Serrano
        </a>

        <nav
          aria-label="Main navigation"
          className="flex items-center gap-4 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-muted sm:gap-7 sm:text-xs"
        >
          <a href="#projects" className="link-detail">
            Work
          </a>
          <a
            href="/serrano_resume_2026.pdf"
            target="_blank"
            rel="noreferrer"
            className="link-detail"
          >
            Resume
          </a>
          <a href="#contact" className="link-detail">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
