export default function Contact() {
  return (
    <footer id="contact" className="scroll-mt-24 bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-20 sm:px-8 sm:py-24 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
        <div>
          <h2 className="font-display text-5xl leading-[1.04] tracking-tight sm:text-6xl">
            Let’s connect.
          </h2>
        </div>

        <div>
          <p className="max-w-xl text-base leading-8 text-paper/70 sm:text-lg">
            Open to software opportunities, interesting projects, and thoughtful
            conversations about engineering.
          </p>

          <div className="mt-9 flex flex-wrap gap-x-8 gap-y-4 text-base">
            <a
              href="mailto:derek.joab@icloud.com"
              className="link-detail text-paper hover:text-[#d38a68]"
            >
              Email <span className="link-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
            <a
              href="https://github.com/derekserr"
              target="_blank"
              rel="noreferrer"
              className="link-detail text-paper/75 hover:text-paper"
            >
              GitHub <span className="link-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
            <a
              href="https://www.linkedin.com/in/derek-serrano/"
              target="_blank"
              rel="noreferrer"
              className="link-detail text-paper/75 hover:text-paper"
            >
              LinkedIn <span className="link-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
