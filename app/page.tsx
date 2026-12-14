import Contact from "@/components/Contact";
import Navbar from "@/components/Navbar";
import PortraitImage from "@/components/PortraitImage";
import Projects from "@/components/Projects";
import Piano from "@/components/Piano";

export default function Home() {
  return (
    <main id="top" className="min-h-screen bg-paper text-ink">
      <Navbar />

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 sm:px-8 sm:py-20 md:min-h-[calc(100svh-4.5rem)] md:grid-cols-[1.1fr_0.8fr] md:gap-16 md:py-14">
        <div className="max-w-2xl">
          <p className="hero-enter hero-enter-1 mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-muted sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-rust" aria-hidden="true" />
            Derek Serrano <span className="text-rust">/</span> Software engineer
          </p>

          <h1 className="hero-enter hero-enter-2 max-w-[12ch] font-display text-[clamp(3.5rem,7.2vw,6.5rem)] leading-[0.94] tracking-[-0.055em] text-ink">
            I build software.
          </h1>

          <p className="hero-enter hero-enter-3 mt-7 max-w-xl text-base leading-7 text-muted sm:mt-8 sm:text-lg sm:leading-8">
            I’m Derek Serrano, a software engineer. My projects range from
            distributed services to full-stack apps and interactive tools.
          </p>

          <div className="hero-enter hero-enter-4 mt-9 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm font-medium">
            <a
              href="#projects"
              className="link-detail text-ink"
            >
              Explore projects{" "}
              <span
                className="link-arrow link-arrow--down"
                aria-hidden="true"
              >
                ↘
              </span>
            </a>
            <a
              href="/serrano_resume_2026.pdf"
              target="_blank"
              rel="noreferrer"
              className="link-detail text-muted hover:text-ink"
            >
              Resume <span className="link-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          </div>
        </div>

        <figure className="hero-portrait-enter mx-auto w-full max-w-[26rem] border border-ink/15 bg-paper-deep p-2 shadow-[0_12px_28px_rgba(36,52,45,0.08)] md:ml-auto">
          <PortraitImage
            src="/derek-portrait-rome.jpeg"
            alt="Derek Serrano standing in front of a carved stone arch in Rome"
          />
        </figure>
      </section>

      <Projects />
      <Piano />
      <Contact />
    </main>
  );
}
