"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROFILE } from "@/data/profile";

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-about-reveal]", {
        y: 26,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 90%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="dark-surface relative w-full bg-[#080808] text-white bg-editorial-grid-dark py-24 sm:py-32 border-b border-white/10"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div
          data-about-reveal
          className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-6 mb-14"
        >
          <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#777777]">
            02 // ABOUT KANISHK
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/60">
            BVCOE &apos;27 · DATA ANALYTICS &amp; AI
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Sticky Editorial Dossier */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-8">
            <h2
              data-about-reveal
              className="font-display text-[clamp(2.1rem,3.6vw,3.5rem)] font-extrabold tracking-tight leading-[0.96]"
            >
              ANALYTICAL
              <br />
              RIGOR.
              <br />
              <span className="text-stroke-white">PRACTICAL SYSTEMS.</span>
            </h2>

            {/* Structured Coordinate Matrix */}
            <div
              data-about-reveal
              className="border border-white/15 bg-[#171717] p-5 sm:p-6 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
                <span>PROFILE MATRIX</span>
                <span>KC_001</span>
              </div>
              <dl className="grid grid-cols-1 gap-3.5 text-sm">
                <div className="flex justify-between gap-4 border-b border-white/10 pb-2.5">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#777777]">
                    INSTITUTION
                  </dt>
                  <dd className="text-right font-medium text-white">
                    Bharati Vidyapeeth College of Engineering
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/10 pb-2.5">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#777777]">
                    GRADUATION
                  </dt>
                  <dd className="text-right font-mono text-white">2027</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/10 pb-2.5">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#777777]">
                    CURRENT ROLE
                  </dt>
                  <dd className="text-right font-medium text-white">
                    Intern @ EESL
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#777777]">
                    PRIOR ROLE
                  </dt>
                  <dd className="text-right font-medium text-white">
                    Data Analyst Intern @ Axlero
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right Editorial Narrative */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-6">
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  data-about-reveal
                  className={
                    idx === 0
                      ? "font-sans text-xl sm:text-2xl font-semibold leading-[1.4] tracking-tight text-white"
                      : "text-base sm:text-[17px] leading-[1.75] text-[#E5E5E5]/82"
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Core Focus Index */}
            <div data-about-reveal className="pt-6 border-t border-white/15">
              <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#777777]">
                CORE FOCUS AREAS
              </p>
              <div className="flex flex-wrap gap-2.5">
                {PROFILE.coreAreas.map((area) => (
                  <span
                    key={area}
                    className="border border-white/20 bg-[#171717] px-3.5 py-2 font-mono text-xs uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-[#080808]"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
