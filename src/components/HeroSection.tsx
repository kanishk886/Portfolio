"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { PortraitSlot } from "./PortraitSlot";
import { MagneticButton } from "./MagneticButton";
import { useSmoothScroll } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  ready: boolean;
}

type TechNodeKey = "python" | "sql" | "powerbi" | "ml";

const TECH_NODES: {
  key: TechNodeKey;
  label: string;
  x: number;
  y: number;
  connectTo: [number, number];
}[] = [
  { key: "python", label: "PYTHON", x: 180, y: 210, connectTo: [430, 155] },
  { key: "sql", label: "SQL", x: 430, y: 155, connectTo: [640, 280] },
  { key: "powerbi", label: "POWER BI", x: 640, y: 280, connectTo: [860, 210] },
  { key: "ml", label: "ML", x: 860, y: 210, connectTo: [1040, 210] },
];

export function HeroSection({ ready }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const surnameRef = useRef<HTMLSpanElement>(null);
  const gridBgRef = useRef<SVGSVGElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const quickXRef = useRef<gsap.QuickToFunc | null>(null);
  const quickYRef = useRef<gsap.QuickToFunc | null>(null);
  const [activeTechNode, setActiveTechNode] = useState<TechNodeKey | null>(null);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    if (!ready) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    const ctx = gsap.context(() => {
      if (!reduced) {
        gsap.from("[data-hero-reveal]", {
          y: 26,
          duration: 0.75,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform",
        });

        gsap.from(portraitWrapRef.current, {
          scale: 0.97,
          duration: 0.85,
          ease: "power3.out",
          clearProps: "transform",
        });

        gsap.to(portraitWrapRef.current, {
          yPercent: -6,
          scale: 0.97,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(surnameRef.current, {
          xPercent: -4,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        // Subtle downward scroll motion on selected background data nodes
        gsap.to("[data-scroll-node]", {
          y: 52,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        if (finePointer && spotlightRef.current) {
          quickXRef.current = gsap.quickTo(spotlightRef.current, "x", {
            duration: 0.45,
            ease: "power3.out",
          });
          quickYRef.current = gsap.quickTo(spotlightRef.current, "y", {
            duration: 0.45,
            ease: "power3.out",
          });
        }
      }
    }, sectionRef);

    return () => {
      quickXRef.current = null;
      quickYRef.current = null;
      ctx.revert();
    };
  }, [ready]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;

    if (spotlightRef.current && quickXRef.current && quickYRef.current) {
      spotlightRef.current.style.opacity = "1";
      quickXRef.current(relX);
      quickYRef.current(relY);
    }

    const nx = relX / rect.width - 0.5;
    const ny = relY / rect.height - 0.5;
    if (gridBgRef.current) {
      gsap.to(gridBgRef.current, {
        x: nx * 16,
        y: ny * 16,
        duration: 0.7,
        ease: "power2.out",
        overwrite: "auto",
      });
    }
  };

  const handleMouseLeave = () => {
    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = "0";
    }
  };

  const tickerItems = [
    ...PROFILE.coreAreas,
    "FASTAPI",
    "SNOWFLAKE",
    "XGBOOST",
    "LIGHTGBM",
  ];

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen w-full bg-white text-[#080808] bg-editorial-grid pt-20 pb-6 flex flex-col justify-between overflow-hidden border-b border-[#080808]/15"
    >
      {/* GPU-only subtle radial pointer glow */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-0 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 transition-opacity duration-300 hidden lg:block motion-reduce:hidden"
        style={{
          background:
            "radial-gradient(circle, rgba(8,8,8,0.065) 0%, rgba(8,8,8,0) 70%)",
        }}
      />

      {/* Background monochrome analytical vector network + schema + signal flow */}
      <svg
        ref={gridBgRef}
        aria-hidden="true"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.48]"
      >
        {/* Faint database schema wireframe in upper-center negative space */}
        <g opacity="0.22" stroke="#080808" fill="none" strokeWidth="1">
          <rect x="610" y="96" width="136" height="68" />
          <line x1="610" y1="116" x2="746" y2="116" />
          <line x1="610" y1="138" x2="746" y2="138" strokeDasharray="2 3" />
          <text
            x="620"
            y="110"
            fill="#080808"
            stroke="none"
            fontSize="7.5"
            fontFamily="monospace"
          >
            TBL_METRICS
          </text>
          <text
            x="620"
            y="131"
            fill="#080808"
            stroke="none"
            fontSize="7"
            fontFamily="monospace"
          >
            PK record_id
          </text>
          <text
            x="620"
            y="153"
            fill="#080808"
            stroke="none"
            fontSize="7"
            fontFamily="monospace"
          >
            FK signal_score
          </text>
        </g>

        {/* Base regression spline */}
        <path
          d="M -40 720 C 260 680, 410 420, 720 430 C 1020 440, 1180 180, 1480 130"
          fill="none"
          stroke="rgba(8,8,8,0.14)"
          strokeWidth="1.25"
        />
        {/* Animated signal pulse traveling along spline */}
        <path
          d="M -40 720 C 260 680, 410 420, 720 430 C 1020 440, 1180 180, 1480 130"
          fill="none"
          stroke="rgba(8,8,8,0.45)"
          strokeWidth="1.5"
          strokeDasharray="36 204"
          className="animate-signal-flow motion-reduce:animate-none"
        />
        <path
          d="M -40 760 C 310 740, 480 510, 760 490 C 1060 470, 1210 250, 1480 210"
          fill="none"
          stroke="rgba(8,8,8,0.08)"
          strokeDasharray="6 6"
          strokeWidth="1"
        />

        {/* Scroll-continuity vertical conduit leading into Section 02 */}
        <line
          x1="720"
          y1="430"
          x2="720"
          y2="900"
          stroke="rgba(8,8,8,0.14)"
          strokeDasharray="4 5"
        />

        {/* Interactive Tech-Linked Network Edges */}
        {TECH_NODES.map((node) => {
          const highlighted = activeTechNode === node.key;
          return (
            <line
              key={node.key}
              x1={node.x}
              y1={node.y}
              x2={node.connectTo[0]}
              y2={node.connectTo[1]}
              stroke={highlighted ? "#080808" : "rgba(8,8,8,0.13)"}
              strokeWidth={highlighted ? 1.8 : 1}
            />
          );
        })}

        {/* Static right-side constellation */}
        <g stroke="rgba(8,8,8,0.12)" strokeWidth="1">
          <line x1="1040" y1="210" x2="1280" y2="145" />
          <line x1="1040" y1="210" x2="1190" y2="395" />
        </g>

        {/* Interactive Tech Nodes */}
        {TECH_NODES.map((node, idx) => {
          const highlighted = activeTechNode === node.key;
          return (
            <g key={node.key} data-scroll-node>
              <circle
                cx={node.x}
                cy={node.y}
                r={highlighted ? 6 : 3.5}
                fill="#080808"
                opacity={highlighted ? 0.9 : 0.4}
              />
              <circle
                cx={node.x}
                cy={node.y}
                r={highlighted ? 16 : 11}
                fill="none"
                stroke="#080808"
                style={{ animationDelay: `${idx * 0.45}s` }}
                className="animate-node-pulse motion-reduce:animate-none"
              />
            </g>
          );
        })}

        {/* Additional decorative vertices */}
        {[
          [1040, 210],
          [1280, 145],
          [1190, 395],
          [720, 660],
        ].map(([cx, cy], idx) => (
          <g key={`${cx}-${cy}`} data-scroll-node>
            <circle cx={cx} cy={cy} r="3" fill="#080808" opacity="0.35" />
            <circle
              cx={cx}
              cy={cy}
              r="10"
              fill="none"
              stroke="#080808"
              style={{ animationDelay: `${idx * 0.6}s` }}
              className="animate-node-pulse motion-reduce:animate-none"
            />
          </g>
        ))}
      </svg>

      {/* Top Editorial Metadata Strip */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-10 pt-1">
        <div
          data-hero-reveal
          className="flex flex-wrap items-center justify-between gap-3 border-y border-[#080808]/15 py-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#777777]"
        >
          <span className="flex items-center gap-2 text-[#080808]">
            <span className="inline-block h-1.5 w-1.5 bg-[#080808] animate-pulse" />
            EDITION 01 {"//"} PORTFOLIO INDEX
          </span>
          <span>
            {PROFILE.roleLines[0]} · {PROFILE.roleLines[1]}
          </span>
          <span className="hidden md:inline">B.TECH CS &apos;27 · NEW DELHI</span>
        </div>
      </div>

      {/* Main Editorial Cover Composition */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-10 py-4 lg:py-5">
        <div className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-6 items-center">
            {/* Left Editorial Column */}
            <div className="lg:col-span-7 space-y-5 lg:space-y-6 relative z-20">
              <div data-hero-reveal className="space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#777777]">
                  01 / SUBJECT PROFILE — {PROFILE.id}
                </p>
                <div className="relative">
                  {/* Subtle layered depth echo */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none select-none hidden sm:block absolute top-[3px] left-[3px] font-display font-extrabold tracking-[-0.04em] leading-[0.88] text-[clamp(2.25rem,5.1vw,5.15rem)] text-[#080808]/[0.06]"
                  >
                    {PROFILE.firstName}
                  </span>
                  <h1 className="relative font-display font-extrabold tracking-[-0.04em] leading-[0.88] text-[clamp(2.25rem,5.1vw,5.15rem)] text-[#080808]">
                    <span className="block">{PROFILE.firstName}</span>
                    <span
                      ref={surnameRef}
                      className="block text-stroke-black transition-colors duration-300 hover:text-[#080808]"
                    >
                      {PROFILE.lastName}
                    </span>
                  </h1>
                </div>
              </div>

              {/* Tagline & Supporting Introduction */}
              <div
                data-hero-reveal
                className="max-w-xl space-y-2.5 border-l-2 border-[#080808] pl-4 sm:pl-5"
              >
                <p className="font-sans text-xl sm:text-2xl font-bold tracking-tight text-[#080808]">
                  &ldquo;{PROFILE.tagline}&rdquo;
                </p>
                <p className="text-sm sm:text-base leading-relaxed text-[#171717]/80">
                  {PROFILE.intro}
                </p>
              </div>

              {/* Concise Editorial Status Strip */}
              <div
                data-hero-reveal
                className="flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-[#080808]/12 py-3 max-w-xl text-xs sm:text-sm text-[#171717]"
              >
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 bg-[#080808]" />
                  <span>{PROFILE.status.current}</span>
                </div>
                <div className="text-[#777777]">{PROFILE.status.previous}</div>
              </div>

              {/* Action CTAs */}
              <div
                data-hero-reveal
                className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1"
              >
                <MagneticButton>
                  <a
                    href="#projects"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo("#projects");
                    }}
                    data-cursor="VIEW"
                    className="group inline-flex items-center gap-2.5 bg-[#080808] px-6 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#171717]"
                  >
                    <span>View Projects</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </MagneticButton>

                <MagneticButton>
                  <a
                    href="#about"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo("#about");
                    }}
                    className="inline-flex items-center gap-2 border border-[#080808] bg-white px-6 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-[#080808] transition-colors hover:bg-[#080808] hover:text-white"
                  >
                    <span>Explore My Work</span>
                  </a>
                </MagneticButton>

                <MagneticButton>
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo("#contact");
                    }}
                    className="inline-flex items-center gap-2 px-4 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-[#080808] underline underline-offset-4 decoration-[#080808]/40 hover:decoration-[#080808]"
                  >
                    <span>Contact Me</span>
                  </a>
                </MagneticButton>
              </div>

              {/* Subtle Empty-Space Data Artifacts + Interactive Node Chips (Desktop) */}
              <div
                data-hero-reveal
                className="hidden lg:flex flex-wrap items-center justify-between gap-4 max-w-xl pt-1"
              >
                <div className="flex items-center gap-2">
                  {TECH_NODES.map((node) => {
                    const active = activeTechNode === node.key;
                    return (
                      <button
                        key={node.key}
                        type="button"
                        onMouseEnter={() => setActiveTechNode(node.key)}
                        onMouseLeave={() => setActiveTechNode(null)}
                        onFocus={() => setActiveTechNode(node.key)}
                        onBlur={() => setActiveTechNode(null)}
                        className={`border px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.16em] transition-colors cursor-default ${
                          active
                            ? "border-[#080808] bg-[#080808] text-white"
                            : "border-[#080808]/15 bg-white/80 text-[#777777] hover:border-[#080808] hover:text-[#080808]"
                        }`}
                      >
                        {node.label}
                      </button>
                    );
                  })}
                </div>

                <code className="font-mono text-[9.5px] text-[#777777]/80">
                  SELECT insight FROM data WHERE signal &gt; 0.95;
                </code>
              </div>
            </div>

            {/* Right Integrated Portrait Composition */}
            <div className="lg:col-span-5 relative z-10">
              <div
                ref={portraitWrapRef}
                data-cursor="SUBJECT"
                className="relative mx-auto max-w-[340px] lg:max-w-[360px] xl:max-w-[400px] lg:ml-auto lg:mr-0"
              >
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -top-3.5 -right-3.5 h-full w-full border border-[#080808]/20 bg-[#E5E5E5]/45 -z-10"
                />
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -bottom-3 -left-3 h-16 w-16 border-b border-l border-[#080808]/25 -z-10"
                />
                <PortraitSlot className="aspect-[4/5] max-h-[460px] w-full shadow-[0_24px_60px_rgba(8,8,8,0.1)]" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Kinetic Ticker + Scroll Rail */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <div
          data-hero-reveal
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#080808]/15 pt-3.5"
        >
          {/* Smooth GPU-only Marquee Strip */}
          <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <div className="flex w-max items-center gap-6 animate-marquee motion-reduce:animate-none font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#171717]">
              {[...tickerItems, ...tickerItems].map((item, i) => (
                <span
                  key={`${item}-${i}`}
                  className="inline-flex items-center gap-6 shrink-0"
                >
                  <span>{item}</span>
                  <span className="h-1 w-1 bg-[#080808]/35" />
                </span>
              ))}
            </div>
          </div>

          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#about");
            }}
            className="shrink-0 inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#080808] hover:opacity-70 transition-opacity"
          >
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
