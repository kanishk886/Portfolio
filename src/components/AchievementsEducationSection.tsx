"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ACHIEVEMENTS,
  EDUCATION,
  type CertificateRecord,
} from "@/data/experience";
import { CertificateBlock, CertificateModal } from "./CertificateViewer";

gsap.registerPlugin(ScrollTrigger);

export function AchievementsEducationSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeCert, setActiveCert] = useState<CertificateRecord | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-ach-card]", {
        y: 26,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: "#achievements",
          start: "top 90%",
          once: true,
        },
      });

      gsap.from("[data-edu-card]", {
        y: 26,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: "#education",
          start: "top 90%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef}>
      {/* SECTION 06 — ACHIEVEMENTS */}
      <section
        id="achievements"
        className="dark-surface relative w-full bg-[#080808] text-white bg-editorial-grid-dark py-24 sm:py-32 border-b border-white/15"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/15 pb-8 mb-14">
            <div className="space-y-3">
              <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#777777]">
                06 // ACHIEVEMENTS &amp; REPRESENTATION
              </span>
              <h2 className="font-display text-[clamp(2.1rem,3.6vw,3.5rem)] font-extrabold tracking-tight leading-[0.96]">
                CAMPUS &amp; TECHNICAL
                <br />
                MILESTONES.
              </h2>
            </div>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-white/55">
              VERIFIED RECORDS // {String(ACHIEVEMENTS.length).padStart(2, "0")}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {ACHIEVEMENTS.map((item) => (
              <article
                key={item.index}
                data-ach-card
                className="group relative flex flex-col justify-between border border-white/15 bg-[#171717] p-8 sm:p-10 transition-colors hover:border-white"
              >
                <div className="space-y-6">
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-display text-6xl sm:text-7xl font-extrabold leading-none text-stroke-white group-hover:text-white transition-colors">
                      {item.index}
                    </span>
                    <span className="border border-white/20 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/75">
                      {item.meta}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-sans text-xl sm:text-2xl font-bold tracking-tight text-white">
                      {item.title}
                    </h3>
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#E5E5E5]/70">
                      {item.subtitle}
                    </p>
                  </div>

                  <p className="text-sm sm:text-base leading-relaxed text-[#E5E5E5]/80">
                    {item.detail}
                  </p>
                </div>

                {item.certificate ? (
                  <div className="mt-8">
                    <CertificateBlock
                      certificates={[item.certificate]}
                      variant="dark"
                      onOpen={setActiveCert}
                    />
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 07 — EDUCATION */}
      <section
        id="education"
        className="relative w-full bg-white text-[#080808] bg-editorial-grid py-24 sm:py-32 border-b border-[#080808]/15"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#080808]/15 pb-8 mb-14">
            <div className="space-y-3">
              <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#777777]">
                07 // ACADEMIC FOUNDATION
              </span>
              <h2 className="font-display text-[clamp(2.1rem,3.6vw,3.5rem)] font-extrabold tracking-tight leading-[0.96]">
                EDUCATION.
              </h2>
            </div>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#777777]">
              B.TECH COMPUTER SCIENCE · 2023–2027
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {EDUCATION.map((edu) => (
              <article
                key={edu.index}
                data-edu-card
                className="border border-[#080808]/15 bg-white p-8 sm:p-10 flex flex-col justify-between space-y-6 transition-colors hover:border-[#080808]"
              >
                <div className="flex items-center justify-between border-b border-[#080808]/10 pb-4 font-mono text-xs uppercase tracking-[0.18em]">
                  <span className="text-[#080808] font-semibold">
                    EDU_{edu.index}
                  </span>
                  <span className="border border-[#080808]/25 px-2.5 py-1 text-[10px]">
                    {edu.status}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="font-sans text-xl sm:text-2xl font-bold tracking-tight text-[#080808]">
                    {edu.institution}
                  </h3>
                  <p className="text-base sm:text-lg font-medium text-[#171717]">
                    {edu.degree}
                  </p>
                </div>

                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#777777]">
                  {edu.duration}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CertificateModal
        certificate={activeCert}
        onClose={() => setActiveCert(null)}
      />
    </div>
  );
}
