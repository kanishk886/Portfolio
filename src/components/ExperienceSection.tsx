"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EXPERIENCES, type CertificateRecord } from "@/data/experience";
import { CertificateBlock, CertificateModal } from "./CertificateViewer";

gsap.registerPlugin(ScrollTrigger);

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const [activeCert, setActiveCert] = useState<CertificateRecord | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 65%",
              end: "bottom 80%",
              scrub: true,
            },
          }
        );
      }

      gsap.from("[data-exp-card]", {
        y: 28,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 88%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative w-full bg-white text-[#080808] bg-editorial-grid py-24 sm:py-32 border-b border-[#080808]/15"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#080808]/15 pb-8 mb-16">
          <div className="space-y-3">
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#777777]">
              03 // EXPERIENCE TIMELINE
            </span>
            <h2 className="font-display text-[clamp(2.1rem,3.6vw,3.5rem)] font-extrabold tracking-tight leading-[0.96]">
              CHRONOLOGY OF
              <br />
              APPLIED WORK.
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#171717]/75">
            Hands-on progression from foundational data science training to
            prescriptive supply-chain analytics and enterprise SQL environments.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative pl-6 sm:pl-10 lg:pl-14">
          {/* Static background spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2 sm:left-3.5 w-[1px] bg-[#080808]/15"
          />
          {/* Animated ScrollTrigger spine */}
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2 sm:left-3.5 w-[2px] origin-top bg-[#080808]"
          />

          <div className="space-y-12 sm:space-y-16">
            {EXPERIENCES.map((exp) => (
              <article
                key={exp.id}
                data-exp-card
                className="group relative border border-[#080808]/15 bg-white p-6 sm:p-8 lg:p-10 transition-colors hover:border-[#080808]"
              >
                {/* Timeline node marker */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[22px] sm:-left-[34px] lg:-left-[50px] top-8 flex h-3.5 w-3.5 items-center justify-center border border-[#080808] bg-white"
                >
                  <span className="h-1.5 w-1.5 bg-[#080808] transition-transform duration-300 group-hover:scale-125" />
                </span>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left Meta Column */}
                  <div className="lg:col-span-5 space-y-3">
                    <div className="flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-[#777777]">
                      <span className="text-[#080808] font-semibold">
                        EXP_{exp.index}
                      </span>
                      <span>/</span>
                      <span>{exp.duration}</span>
                    </div>

                    <h3 className="font-sans text-xl sm:text-2xl font-bold tracking-tight text-[#080808]">
                      {exp.organization}
                    </h3>

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <span className="bg-[#080808] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-white">
                        {exp.role}
                      </span>
                      <span className="border border-[#080808]/20 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#171717]">
                        {exp.meta}
                      </span>
                    </div>
                  </div>

                  {/* Right Responsibilities & Tech */}
                  <div className="lg:col-span-7 space-y-6">
                    <div>
                      <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#777777]">
                        KEY RESPONSIBILITIES &amp; EXPOSURE
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                        {exp.responsibilities.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-[#171717]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1 w-1 shrink-0 bg-[#080808]"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="border-t border-[#080808]/10 pt-4">
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="border border-[#080808]/15 bg-[#E5E5E5]/35 px-2.5 py-1 font-mono text-[11px] text-[#080808]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {exp.certificates?.length ? (
                      <CertificateBlock
                        certificates={exp.certificates}
                        variant="light"
                        onOpen={setActiveCert}
                      />
                    ) : null}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <CertificateModal
        certificate={activeCert}
        onClose={() => setActiveCert(null)}
      />
    </section>
  );
}
