import SectionRule from "./SectionRule";

export default function Piano() {
  return (
    <section
      id="piano"
      className="mx-auto max-w-6xl scroll-mt-24 px-6 pb-16 pt-6 sm:px-8 sm:pb-20 sm:pt-8"
    >
      <div className="mb-4 sm:mb-5">
        <h2 className="font-sans text-5xl font-extrabold leading-none tracking-[-0.055em] text-ink sm:text-6xl">
          Outside work
        </h2>
        <SectionRule className="mt-4" />
      </div>

      <div className="grid border-b border-line md:grid-cols-[0.82fr_1.18fr]">
        <div className="flex flex-col justify-center py-7 sm:py-9 md:pr-12">
          <p className="max-w-lg font-display text-3xl font-semibold leading-[1.42] tracking-[-0.025em] text-ink sm:text-4xl">
            Piano has always been an important part of my life. It gives me a
            reason to step away from screens and the constant pace of technology.
          </p>
        </div>

        <div className="flex justify-center border-t border-line bg-paper-deep p-6 pb-10 sm:p-8 sm:pb-12 md:border-l md:border-t-0 md:p-10 md:pb-14">
          <div className="piano-video-card">
            <video
              className="block aspect-[9/16] w-full border border-ink/30 bg-ink object-cover"
              controls
              preload="metadata"
              playsInline
              poster="/piano-poster-current.jpg"
              aria-label="Piano performance video"
            >
              <source src="/piano.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}
