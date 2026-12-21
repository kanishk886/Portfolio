"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";

const SEQUENCE_STEPS = [
  "SYSTEM INITIALIZATION",
  "PROFILE: KC_001",
  "LOADING PERSONAL PROFILE",
  "CONNECTING DATA STRUCTURES",
  "PROCESSING EXPERIENCE",
  "LOADING SELECTED PROJECTS",
  "ESTABLISHING CONNECTION",
];

const SESSION_KEY = "kc_portfolio_initialized";

interface SystemLoaderProps {
  onComplete: () => void;
  forceReplay?: boolean;
}

export function SystemLoader({
  onComplete,
  forceReplay = false,
}: SystemLoaderProps) {
  const [visible, setVisible] = useState(false);
  const [percent, setPercent] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const dismissedRef = useRef(false);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const dismissLoader = useCallback(() => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage access errors in restricted mobile webviews
    }

    const el = containerRef.current;
    if (!el) {
      setVisible(false);
      onCompleteRef.current();
      return;
    }

    gsap.killTweensOf(el);
    gsap.to(el, {
      yPercent: -100,
      duration: 0.65,
      ease: "power4.inOut",
      onComplete: () => {
        setVisible(false);
        onCompleteRef.current();
      },
    });
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      alreadySeen = false;
    }
    const hasHash = Boolean(window.location.hash);

    if (reduced || ((alreadySeen || hasHash) && !forceReplay)) {
      const raf = requestAnimationFrame(() => {
        onCompleteRef.current();
      });
      return () => cancelAnimationFrame(raf);
    }

    const startRaf = requestAnimationFrame(() => {
      dismissedRef.current = false;
      setVisible(true);
      setPercent(0);
      setStepIndex(0);

      const counter = { value: 0 };
      const tl = gsap.timeline({
        onComplete: dismissLoader,
      });

      tl.to(counter, {
        value: 100,
        duration: 1.5,
        ease: "power2.inOut",
        onUpdate: () => {
          const rounded = Math.round(counter.value);
          setPercent(rounded);
          const idx = Math.min(
            SEQUENCE_STEPS.length - 1,
            Math.floor((rounded / 100) * SEQUENCE_STEPS.length)
          );
          setStepIndex(idx);
        },
      });

      tlRef.current = tl;
    });

    // Guarantee loader dismissal even if mobile browser throttles GSAP frames
    const fallbackTimer = window.setTimeout(() => {
      tlRef.current?.kill();
      dismissLoader();
    }, 3000);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        tlRef.current?.kill();
        dismissLoader();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      cancelAnimationFrame(startRaf);
      window.clearTimeout(fallbackTimer);
      tlRef.current?.kill();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [dismissLoader, forceReplay]);

  const handleSkip = () => {
    tlRef.current?.kill();
    dismissLoader();
  };

  if (!visible) return null;

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio initialization sequence"
      className="dark-surface fixed inset-0 z-[100] flex flex-col justify-between bg-[#080808] text-white p-6 sm:p-10 md:p-14 bg-editorial-grid-dark"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-white/15 pb-4 font-mono text-xs tracking-[0.2em]">
        <div className="flex items-center gap-3">
          <span className="inline-block h-2 w-2 rounded-full bg-white animate-pulse" />
          <span>KC_001 {"//"} PORTFOLIO_RUNTIME</span>
        </div>
        <button
          type="button"
          onClick={handleSkip}
          className="border border-white/30 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-white transition-colors hover:bg-white hover:text-[#080808] cursor-pointer"
        >
          SKIP [ESC]
        </button>
      </div>

      {/* Center Data Network & Sequence Feed */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center my-auto py-8">
        <div className="lg:col-span-7 space-y-5">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#777777]">
            {SEQUENCE_STEPS[stepIndex]}
          </p>
          <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[0.95]">
            TURNING DATA
            <br />
            <span className="text-stroke-white">INTO MEANING.</span>
          </h2>
          <div className="space-y-1.5 pt-2 font-mono text-[11px] text-white/60">
            {SEQUENCE_STEPS.map((step, i) => (
              <div
                key={step}
                className={`flex items-center gap-3 transition-opacity duration-200 ${
                  i <= stepIndex ? "opacity-100" : "opacity-25"
                }`}
              >
                <span className="w-6 text-white/40">0{i + 1}</span>
                <span>{i < stepIndex ? "[OK]" : i === stepIndex ? "[>>]" : "[..]"}</span>
                <span>{step}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Network Topology SVG */}
        <div className="hidden lg:flex lg:col-span-5 justify-end">
          <svg
            aria-hidden="true"
            viewBox="0 0 320 320"
            className="w-full max-w-[300px] border border-white/15 bg-[#171717]/60 p-4"
          >
            <g stroke="rgba(255,255,255,0.22)" strokeWidth="1">
              <line x1="45" y1="70" x2="160" y2="50" />
              <line x1="160" y1="50" x2="275" y2="95" />
              <line x1="45" y1="70" x2="115" y2="165" />
              <line x1="160" y1="50" x2="115" y2="165" />
              <line x1="160" y1="50" x2="225" y2="180" />
              <line x1="275" y1="95" x2="225" y2="180" />
              <line x1="115" y1="165" x2="225" y2="180" />
              <line x1="115" y1="165" x2="75" y2="265" />
              <line x1="225" y1="180" x2="255" y2="265" />
              <line x1="75" y1="265" x2="255" y2="265" />
            </g>
            {[
              [45, 70],
              [160, 50],
              [275, 95],
              [115, 165],
              [225, 180],
              [75, 265],
              [255, 265],
            ].map(([cx, cy], idx) => (
              <g key={`${cx}-${cy}`}>
                <circle
                  cx={cx}
                  cy={cy}
                  r={idx <= stepIndex ? 6 : 3.5}
                  fill={idx <= stepIndex ? "#FFFFFF" : "#777777"}
                />
                <circle
                  cx={cx}
                  cy={cy}
                  r={12}
                  fill="none"
                  stroke="rgba(255,255,255,0.2)"
                />
              </g>
            ))}
          </svg>
        </div>
      </div>

      {/* Bottom Progress Bar */}
      <div className="space-y-3 border-t border-white/15 pt-5">
        <div className="flex items-end justify-between font-mono text-xs tracking-[0.2em]">
          <span className="text-white/60">INITIALIZING WORKSPACE VIEW</span>
          <span className="text-2xl sm:text-3xl font-semibold tabular-nums">
            {String(percent).padStart(3, "0")}%
          </span>
        </div>
        <div className="h-[2px] w-full bg-white/15 overflow-hidden">
          <div
            className="h-full bg-white transition-[width] duration-75 ease-out"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
    </div>
  );
}
