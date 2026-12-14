"use client";

import { useEffect } from "react";
import SectionRule from "./SectionRule";

type Project = {
  title: string;
  description: string;
  tags: string[];
  github?: string;
  demo?: string;
  devpost?: string;
  video?: string;
  image?: string;
};

const projects: Project[] = [
  {
    title: "Hephaestus — Gesture-Based 3D Modelling System",
    description:
      "A gesture-controlled 3D modelling application that enables basic CAD operations using hand tracking from a webcam. Built with Python, Open3D, and PySide6, with gesture recognition powered by Google MediaPipe and communication between ML and UI subsystems handled through a custom TCP protocol.",
    tags: ["Python", "Open3D", "PySide6", "MediaPipe", "TCP"],
    github: "https://github.com/noahbetik/Hephaestus",
    video: "https://www.youtube.com/embed/exWLhkqOrlg?modestbranding=1&rel=0",
    demo: "https://www.youtube.com/watch?v=exWLhkqOrlg",
  },
  {
    title: "Crypto Trading System",
    description:
      "An automated cryptocurrency trading system built during a hackathon. The platform analyzes market data and executes trades using algorithmic strategies while providing a real-time dashboard for monitoring performance.",
    tags: ["Python", "APIs", "Algorithmic Trading", "Finance"],
    github: "https://github.com/greendolph1n/CryptoTrader",
    video: "https://www.youtube.com/embed/S8L2iBN94BE?modestbranding=1&rel=0",
    demo: "https://www.youtube.com/watch?v=S8L2iBN94BE",
    devpost:
      "https://devpost.com/software/cryptotrader-4t8z5a?ref_content=user-portfolio&ref_feature=in_progress",
  },
  {
    title: "Distributed Rate Limiter",
    description:
      "A distributed rate-limiting service designed to coordinate request throttling across multiple nodes. Implements token bucket algorithms and explores backend infrastructure concepts such as consistency, concurrency, and scalable request control.",
    tags: [
      "Distributed Systems",
      "Rate Limiting",
      "Token Bucket",
      "Concurrency",
      "Backend Infrastructure",
    ],
    github: "https://github.com/greendolph1n/distributed-rate-limiter",
    image: "/ratelimiter-preview.png",
    demo: "https://limiter.derekserrano.dev",
  },
];

function ProjectLinks({ project }: { project: Project }) {
  const links = [
    { label: "GitHub", href: project.github },
    { label: "Demo", href: project.demo },
    { label: "Devpost", href: project.devpost },
  ].filter((link): link is { label: string; href: string } => Boolean(link.href));

  return (
    <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
      {links.map(({ label, href }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noreferrer"
          className="link-detail text-ink"
        >
          {label} <span className="link-arrow" aria-hidden="true">
            ↗
          </span>
        </a>
      ))}
    </div>
  );
}

export default function Projects() {
  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const root = document.documentElement;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    root.classList.add("motion-ready");
    document.querySelectorAll(".project-reveal").forEach((project) => {
      observer.observe(project);
    });

    return () => {
      observer.disconnect();
      root.classList.remove("motion-ready");
    };
  }, []);

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl scroll-mt-24 px-6 pb-12 pt-12 sm:px-8 sm:pb-16 sm:pt-16"
    >
      <div className="mb-6 sm:mb-8">
        <h2 className="font-display text-3xl leading-tight tracking-tight text-ink sm:text-4xl">
          Projects
        </h2>
        <SectionRule className="mt-4" />
      </div>

      <div>
        {projects.map((project, index) => (
          <article
            key={project.title}
            className="project-reveal grid gap-7 border-b border-line py-9 last:border-b-0 sm:py-11 md:grid-cols-[minmax(14rem,0.78fr)_minmax(0,1.22fr)] md:gap-12"
          >
            <div className="flex flex-col justify-center">
              <p className="font-mono text-xs tracking-[0.12em] text-rust">
                0{index + 1}
              </p>
              <h3 className="mt-3 max-w-md font-display text-3xl leading-tight tracking-tight text-ink sm:text-4xl">
                {project.title}
              </h3>
              <p className="mt-4 max-w-lg text-sm leading-6 text-muted sm:text-base sm:leading-7">
                {project.description}
              </p>

              <ProjectLinks project={project} />

              <ul
                aria-label={`${project.title} technologies`}
                className="mt-6 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-moss"
              >
                {project.tags.map((tag, tagIndex) => (
                  <li key={tag}>
                    {tagIndex > 0 && (
                      <span className="mr-3 text-rust" aria-hidden="true">
                        /
                      </span>
                    )}
                    {tag}
                  </li>
                ))}
              </ul>
            </div>

            <div className="project-media self-center border border-ink/15 bg-paper-deep p-1.5">
              {project.video ? (
                <div className="aspect-video w-full overflow-hidden bg-ink">
                  <iframe
                    src={project.video}
                    title={project.title}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <a
                  href={project.image}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${project.title} preview image`}
                  className="block"
                >
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    className="aspect-video w-full object-cover"
                  />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
