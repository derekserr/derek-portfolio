"use client";

import { useEffect, useRef } from "react";

export default function PortraitImage({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let animationFrame = 0;
    const updatePosition = () => {
      cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(() => {
        const bounds = frame.getBoundingClientRect();
        const distanceFromCenter =
          window.innerHeight / 2 - (bounds.top + bounds.height / 2);
        const offset = Math.max(-14, Math.min(14, distanceFromCenter * 0.035));
        frame.style.setProperty("--portrait-y", `${offset}px`);
      });
    };

    updatePosition();
    window.addEventListener("scroll", updatePosition, { passive: true });
    window.addEventListener("resize", updatePosition);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", updatePosition);
      window.removeEventListener("resize", updatePosition);
      frame.style.removeProperty("--portrait-y");
    };
  }, []);

  return (
    <div ref={frameRef} className="portrait-window">
      <img src={src} alt={alt} className="portrait-parallax-image" />
    </div>
  );
}
