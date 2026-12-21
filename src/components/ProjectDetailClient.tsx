"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { SmoothScrollProvider } from "./SmoothScrollProvider";
import { CustomCursor } from "./CustomCursor";
import { Navbar } from "./Navbar";
import { ProjectVisuals } from "./ProjectVisuals";
import { MagneticButton } from "./MagneticButton";
import { Footer } from "./Footer";

interface ProjectDetailClientProps {
  project: ProjectItem;
  prevProject: ProjectItem;
  nextProject: ProjectItem;
}

export function ProjectDetailClient({
  project,
  prevProject,
  nextProject,
}: ProjectDetailClientProps) {
  const pageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-case-reveal]", {
        y: 32,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: "power3.out",
      });
    }, pageRef);

    return () => ctx.revert();
  }, [project.slug]);

  return (
    <SmoothScrollProvider>
      <CustomCursor />
      <Navbar />
      <main
        ref={pageRef}
        className="min-h-screen bg-white text-[#080808] bg-editorial-grid pt-24 pb-20"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          {/* Breadcrumb / Back Navigation */}
          <div
            data-case-reveal
            className="flex flex-wrap items-center justify-between gap-4 border-b border-[#080808]/15 pb-5 mb-12"
          >
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#080808] hover:opacity-70 transition-opacity"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>BACK TO PROJECTS</span>
            </Link>

            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#777777]">
              CASE STUDY // PROJECT {project.number}
            </span>
          </div>

          {/* Case Study Header */}
          <header className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-14">
            <div data-case-reveal className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em]">
                <span className="bg-[#080808] px-3 py-1 text-white">
                  {project.projectType}
                </span>
                <span className="border border-[#080808]/25 px-3 py-1 text-[#171717]">
                  {project.category}
                </span>
              </div>

              <h1 className="font-sans text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.02] text-[#080808]">
                {project.title}
              </h1>
            </div>

            <div data-case-reveal className="lg:col-span-4 space-y-4">
              <p className="text-base leading-relaxed text-[#171717]/85">
                {project.summary}
              </p>
              {project.liveDemoUrl ? (
                <MagneticButton>
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#080808] px-5 py-3 font-mono text-xs uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#171717]"
                  >
                    <span>OPEN LIVE DEMO</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </MagneticButton>
              ) : null}
            </div>
          </header>

          {/* Disclaimer Banner when applicable */}
          {project.disclaimer ? (
            <div
              data-case-reveal
              className="mb-12 border-l-4 border-[#080808] bg-[#E5E5E5]/55 p-5 font-mono text-xs leading-relaxed text-[#080808]"
            >
              {project.disclaimer}
            </div>
          ) : null}

          {/* Schematic Stage */}
          <div data-case-reveal className="mb-16">
            <ProjectVisuals variant={project.visualVariant} />
          </div>

          {/* Detailed Breakdown Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 border-t border-[#080808]/15 pt-12 mb-20">
            <div data-case-reveal className="lg:col-span-7 space-y-8">
              <section className="space-y-3">
                <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#777777]">
                  01 // OVERVIEW
                </h2>
                <p className="text-lg leading-[1.75] text-[#080808]">
                  {project.description}
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#777777]">
                  02 // KANISHK&apos;S CONTRIBUTION
                </h2>
                <p className="text-base leading-[1.75] text-[#171717]/85">
                  {project.contribution}
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#777777]">
                  03 // KEY FEATURES &amp; DELIVERABLES
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 border border-[#080808]/15 bg-white p-3.5 text-sm text-[#080808]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#080808]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            {/* Right Architecture Notes & Stack */}
            <aside data-case-reveal className="lg:col-span-5 space-y-8">
              <div className="border border-[#080808]/15 bg-[#080808] text-white p-6 sm:p-8 space-y-6">
                <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-white/60 border-b border-white/15 pb-3">
                  SYSTEM ARCHITECTURE NOTES
                </h2>
                <div className="space-y-5">
                  {project.architectureNotes.map((note) => (
                    <div key={note.label} className="space-y-1">
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/60">
                        {note.label}
                      </p>
                      <p className="text-sm leading-relaxed text-white/90">
                        {note.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-[#080808]/15 bg-white p-6 space-y-4">
                <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#777777]">
                  TECHNOLOGIES &amp; CONCEPTS
                </h2>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#080808]/20 px-3 py-1.5 font-mono text-xs text-[#080808]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </div>

          {/* Next / Previous Project Navigation */}
          <nav
            aria-label="Project case study pagination"
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-[#080808]/15 pt-10"
          >
            <Link
              href={`/projects/${prevProject.slug}`}
              className="group flex items-center justify-between border border-[#080808]/15 p-6 transition-colors hover:bg-[#080808] hover:text-white"
            >
              <div className="space-y-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#777777] group-hover:text-white/60">
                  PREVIOUS // {prevProject.number}
                </span>
                <p className="font-sans text-lg font-bold">
                  {prevProject.title}
                </p>
              </div>
              <ArrowLeft className="h-5 w-5 shrink-0" />
            </Link>

            <Link
              href={`/projects/${nextProject.slug}`}
              className="group flex items-center justify-between border border-[#080808]/15 p-6 text-right transition-colors hover:bg-[#080808] hover:text-white"
            >
              <ArrowRight className="h-5 w-5 shrink-0" />
              <div className="space-y-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#777777] group-hover:text-white/60">
                  NEXT // {nextProject.number}
                </span>
                <p className="font-sans text-lg font-bold">
                  {nextProject.title}
                </p>
              </div>
            </Link>
          </nav>
        </div>
      </main>
      <Footer />
    </SmoothScrollProvider>
  );
}
