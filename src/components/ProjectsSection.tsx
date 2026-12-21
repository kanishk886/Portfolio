"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/projects";
import { ProjectVisuals } from "./ProjectVisuals";
import { MagneticButton } from "./MagneticButton";
import { useSmoothScroll } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const mobileCarouselRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const getScrollDistance = () =>
          Math.max(0, track.scrollWidth - window.innerWidth);

        const tween = gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            end: () => `+=${getScrollDistance()}`,
            onUpdate: (self) => {
              setProgress(self.progress);
              const idx = Math.min(
                PROJECTS.length - 1,
                Math.round(self.progress * (PROJECTS.length - 1))
              );
              setActiveIndex(idx);
            },
          },
        });

        triggerRef.current = tween.scrollTrigger ?? null;

        return () => {
          triggerRef.current = null;
          tween.kill();
        };
      }
    );

    return () => {
      mm.revert();
    };
  }, []);

  const jumpToProject = (idx: number) => {
    const clampedIdx = Math.max(0, Math.min(PROJECTS.length - 1, idx));
    const st = triggerRef.current;

    if (st) {
      const targetScroll =
        st.start +
        ((st.end - st.start) * clampedIdx) / Math.max(1, PROJECTS.length - 1);
      setActiveIndex(clampedIdx);
      scrollTo(targetScroll, { offset: 0 });
      return;
    }

    // Desktop reduced-motion fallback (stacked cards)
    if (window.innerWidth >= 1024 && trackRef.current) {
      const card = trackRef.current.children[clampedIdx] as HTMLElement | undefined;
      if (card) {
        setActiveIndex(clampedIdx);
        scrollTo(card, { offset: -84 });
      }
      return;
    }

    // Mobile & tablet horizontal carousel
    const carousel = mobileCarouselRef.current;
    if (carousel) {
      const card = carousel.children[clampedIdx] as HTMLElement | undefined;
      if (card) {
        const style = window.getComputedStyle(carousel);
        const padLeft = parseFloat(style.paddingLeft) || 0;
        carousel.scrollTo({
          left: Math.max(0, card.offsetLeft - padLeft),
          behavior: "smooth",
        });
        setActiveIndex(clampedIdx);
        setProgress(clampedIdx / Math.max(1, PROJECTS.length - 1));
      }
    }
  };

  const handleMobileScroll = () => {
    const carousel = mobileCarouselRef.current;
    if (!carousel) return;
    const cards = Array.from(carousel.children) as HTMLElement[];
    if (cards.length === 0) return;

    const style = window.getComputedStyle(carousel);
    const padLeft = parseFloat(style.paddingLeft) || 0;
    const currentLeft = carousel.scrollLeft + padLeft;

    let closestIdx = 0;
    let closestDist = Infinity;
    cards.forEach((card, i) => {
      const dist = Math.abs(card.offsetLeft - currentLeft);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = i;
      }
    });

    setActiveIndex(closestIdx);
    setProgress(closestIdx / Math.max(1, PROJECTS.length - 1));
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="dark-surface relative w-full bg-[#080808] text-white bg-editorial-grid-dark border-b border-white/15 overflow-hidden lg:min-h-screen lg:flex lg:flex-col lg:justify-between"
    >
      {/* Top Pinned Editorial Control Rail */}
      <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-10 pt-20 pb-3">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/15 pb-4">
          <div className="space-y-1.5">
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#777777]">
              04 // SELECTED PROJECTS
            </span>
            <h2 className="font-display text-[clamp(2rem,3.4vw,3.25rem)] font-extrabold tracking-tight">
              CASE STUDIES &amp; SYSTEMS.
            </h2>
          </div>

          {/* Interactive Index Switcher & Progress */}
          <div className="flex items-center gap-4">
            <div
              className="flex items-center gap-1.5"
              role="group"
              aria-label="Project quick navigation"
            >
              {PROJECTS.map((project, idx) => (
                <button
                  key={project.slug}
                  type="button"
                  onClick={() => jumpToProject(idx)}
                  aria-label={`Jump to project ${project.number}: ${project.title}`}
                  aria-pressed={activeIndex === idx}
                  className={`px-3 py-1.5 font-mono text-[11px] transition-colors cursor-pointer ${
                    activeIndex === idx
                      ? "bg-white text-[#080808] font-semibold"
                      : "border border-white/25 text-white/75 hover:border-white hover:text-white"
                  }`}
                >
                  {project.number}
                </button>
              ))}
            </div>
            <span className="hidden sm:inline font-mono text-xs tracking-[0.18em] text-white/60">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(PROJECTS.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Continuous Scroll Progress Track */}
        <div className="mt-2.5 h-[2px] w-full bg-white/10">
          <div
            className="h-full bg-white transition-[width] duration-150 ease-out"
            style={{ width: `${Math.max(8, progress * 100)}%` }}
          />
        </div>
      </div>

      {/* Desktop Horizontal Pinned Track (lg+) */}
      <div className="hidden lg:flex lg:flex-1 lg:items-center pb-8">
        <div
          ref={trackRef}
          className="flex w-max items-stretch motion-reduce:w-full motion-reduce:flex-col motion-reduce:gap-8"
        >
          {PROJECTS.map((project) => (
            <div
              key={project.slug}
              className="w-screen shrink-0 px-5 sm:px-8 lg:px-10 motion-reduce:w-full"
            >
              <div className="mx-auto max-w-[1300px]">
                <ProjectSlideCard project={project} compactDesktop />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile & Tablet Touch-Friendly Carousel (< lg) */}
      <div className="lg:hidden pb-14 pt-2">
        <div
          ref={mobileCarouselRef}
          onScroll={handleMobileScroll}
          className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth px-5 sm:px-8 gap-5 no-scrollbar"
        >
          {PROJECTS.map((project) => (
            <div
              key={project.slug}
              className="w-[88vw] sm:w-[86vw] shrink-0 snap-start"
            >
              <ProjectSlideCard project={project} />
            </div>
          ))}
        </div>

        {/* Mobile Prev/Next Controls */}
        <div className="mt-6 flex items-center justify-between px-5 sm:px-8">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/55">
            SWIPE OR TAP CONTROLS
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous project"
              disabled={activeIndex === 0}
              onClick={() => jumpToProject(activeIndex - 1)}
              className="flex h-10 w-10 items-center justify-center border border-white/25 text-white transition-colors hover:bg-white hover:text-[#080808] disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-white cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next project"
              disabled={activeIndex === PROJECTS.length - 1}
              onClick={() => jumpToProject(activeIndex + 1)}
              className="flex h-10 w-10 items-center justify-center border border-white/25 text-white transition-colors hover:bg-white hover:text-[#080808] disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-white cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectSlideCard({
  project,
  compactDesktop = false,
}: {
  project: ProjectItem;
  compactDesktop?: boolean;
}) {
  return (
    <article
      className={`grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 border border-white/15 bg-[#171717]/85 items-center ${
        compactDesktop ? "p-6 xl:p-8" : "p-6 sm:p-8"
      }`}
    >
      {/* Left Narrative & Metadata */}
      <div className="lg:col-span-6 space-y-4">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em]">
          <span className="bg-white px-2.5 py-1 text-[#080808] font-bold">
            PROJECT {project.number}
          </span>
          <span className="border border-white/25 px-2.5 py-1 text-white/80">
            {project.projectType}
          </span>
          {project.featured ? (
            <span className="border border-white/40 px-2.5 py-1 text-white">
              FEATURED
            </span>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#777777]">
            {project.category}
          </p>
          <h3 className="font-sans text-2xl sm:text-3xl xl:text-[34px] font-bold tracking-tight text-white leading-[1.08]">
            {project.title}
          </h3>
        </div>

        <p className="text-sm leading-relaxed text-[#E5E5E5]/85">
          {project.description}
        </p>

        {/* Key Contributions / Highlights */}
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 border-y border-white/10 py-3">
          {project.highlights.slice(0, 4).map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-xs text-white/80"
            >
              <span className="mt-1.5 h-1 w-1 shrink-0 bg-white" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Disclaimer if applicable */}
        {project.disclaimer ? (
          <p className="border-l-2 border-white/40 bg-[#080808]/80 px-3 py-2 font-mono text-[10px] leading-relaxed text-white/75">
            {project.disclaimer}
          </p>
        ) : null}

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="border border-white/15 bg-[#080808] px-2.5 py-1 font-mono text-[10px] text-white/85"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <MagneticButton>
            <Link
              href={`/projects/${project.slug}`}
              data-cursor="CASE"
              className="inline-flex items-center gap-2 bg-white px-5 py-2.5 font-mono text-xs uppercase tracking-[0.18em] text-[#080808] transition-colors hover:bg-[#E5E5E5]"
            >
              <span>View Details</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </MagneticButton>

          {project.liveDemoUrl ? (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/30 px-4 py-2.5 font-mono text-xs uppercase tracking-[0.18em] text-white transition-colors hover:bg-white hover:text-[#080808]"
            >
              <span>Live Demo (Replica)</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ) : null}
        </div>
      </div>

      {/* Right Monochrome Data Visualization / Schematic */}
      <div className="lg:col-span-6">
        <ProjectVisuals variant={project.visualVariant} />
      </div>
    </article>
  );
}
