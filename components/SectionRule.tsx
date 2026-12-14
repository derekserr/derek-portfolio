"use client";

import { useEffect, useRef } from "react";

export default function SectionRule({ className = "" }: { className?: string }) {
  const ruleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rule = ruleRef.current;
    if (
      !rule ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          rule.classList.add("is-drawn");
          observer.unobserve(rule);
        }
      },
      { threshold: 0.5 },
    );

    rule.classList.add("is-ready");
    observer.observe(rule);

    return () => {
      observer.disconnect();
      rule.classList.remove("is-ready", "is-drawn");
    };
  }, []);

  return (
    <div
      ref={ruleRef}
      className={`section-rule ${className}`}
      aria-hidden="true"
    >
      <span className="section-rule__line" />
    </div>
  );
}
