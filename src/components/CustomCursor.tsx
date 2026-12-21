"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>("");

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    const xRing = gsap.quickTo(ring, "x", { duration: 0.28, ease: "power3.out" });
    const yRing = gsap.quickTo(ring, "y", { duration: 0.28, ease: "power3.out" });
    const xDot = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power2.out" });
    const yDot = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power2.out" });

    const onMove = (e: MouseEvent) => {
      ring.style.opacity = "1";
      dot.style.opacity = "1";
      xRing(e.clientX);
      yRing(e.clientY);
      xDot(e.clientX);
      yDot(e.clientY);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest("[data-cursor]") as HTMLElement | null;
      const isClickable = target?.closest("a, button");

      if (interactive) {
        const nextLabel = interactive.dataset.cursor || "";
        setLabel((prev) => (prev === nextLabel ? prev : nextLabel));
        gsap.to(ring, { scale: 1.85, duration: 0.2, overwrite: "auto" });
      } else if (isClickable) {
        setLabel((prev) => (prev === "" ? prev : ""));
        gsap.to(ring, { scale: 1.35, duration: 0.2, overwrite: "auto" });
      } else {
        setLabel((prev) => (prev === "" ? prev : ""));
        gsap.to(ring, { scale: 1, duration: 0.2, overwrite: "auto" });
      }
    };

    const onLeave = () => {
      ring.style.opacity = "0";
      dot.style.opacity = "0";
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div className="hidden [@media(pointer:fine)]:block motion-reduce:hidden">
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[90] -translate-x-1/2 -translate-y-1/2 opacity-0 transition-opacity duration-200 mix-blend-difference"
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/80">
          {label ? (
            <span className="font-mono text-[6px] uppercase tracking-wider text-white">
              {label}
            </span>
          ) : null}
        </div>
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[91] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white opacity-0 mix-blend-difference"
      />
    </div>
  );
}
