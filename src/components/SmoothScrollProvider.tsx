"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ScrollOptions {
  offset?: number;
  immediate?: boolean;
}

interface ScrollContextValue {
  scrollTo: (
    target: string | number | HTMLElement,
    options?: ScrollOptions
  ) => void;
  reducedMotion: boolean;
}

const ScrollContext = createContext<ScrollContextValue>({
  scrollTo: () => {},
  reducedMotion: false,
});

export function useSmoothScroll() {
  return useContext(ScrollContext);
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);

    if (mediaQuery.matches || !window.matchMedia("(pointer: fine)").matches) {
      ScrollTrigger.refresh();
      return () => mediaQuery.removeEventListener("change", updatePreference);
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Ensure ScrollTrigger recalculates once fonts & layout settle
    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);

    return () => {
      window.clearTimeout(refreshTimer);
      mediaQuery.removeEventListener("change", updatePreference);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useCallback(
    (
      target: string | number | HTMLElement,
      options: ScrollOptions = {}
    ) => {
      const defaultOffset =
        typeof target === "string" && target !== "#home" && target !== "#projects"
          ? -72
          : 0;
      const offset = options.offset ?? defaultOffset;

      if (target === "#home") {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(0, { immediate: options.immediate ?? false });
        } else {
          window.scrollTo({ top: 0, behavior: options.immediate ? "auto" : "smooth" });
        }
        return;
      }

      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, {
          offset,
          immediate: options.immediate ?? false,
        });
        return;
      }

      if (typeof target === "number") {
        window.scrollTo({
          top: Math.max(0, target + offset),
          behavior: options.immediate ? "auto" : "smooth",
        });
        return;
      }

      const el =
        typeof target === "string" ? document.querySelector(target) : target;
      if (el) {
        const rect = el.getBoundingClientRect();
        const top = rect.top + window.scrollY + offset;
        window.scrollTo({
          top: Math.max(0, top),
          behavior: options.immediate ? "auto" : "smooth",
        });
      }
    },
    []
  );

  return (
    <ScrollContext.Provider value={{ scrollTo, reducedMotion }}>
      {children}
    </ScrollContext.Provider>
  );
}
