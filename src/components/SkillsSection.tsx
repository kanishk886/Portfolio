"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SKILL_CATEGORIES } from "@/data/experience";

gsap.registerPlugin(ScrollTrigger);

const NODE_COORDS: Record<string, { x: number; y: number }> = {
  programming: { x: 90, y: 78 },
  databases: { x: 250, y: 58 },
  "data-analytics": { x: 165, y: 168 },
  "machine-learning": { x: 325, y: 162 },
  "optimisation-backend": { x: 260, y: 264 },
  tools: { x: 100, y: 262 },
};

const NODE_EDGES: [string, string][] = [
  ["programming", "databases"],
  ["programming", "data-analytics"],
  ["programming", "machine-learning"],
  ["databases", "data-analytics"],
  ["databases", "optimisation-backend"],
  ["data-analytics", "machine-learning"],
  ["machine-learning", "optimisation-backend"],
  ["tools", "data-analytics"],
  ["tools", "optimisation-backend"],
];

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCatId, setActiveCatId] = useState<string>(SKILL_CATEGORIES[0].id);
  const [hoveredSkill, setHoveredSkill] = useState<{
    name: string;
    context: string;
  } | null>(null);

  const activeCategory =
    SKILL_CATEGORIES.find((c) => c.id === activeCatId) ?? SKILL_CATEGORIES[0];

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-skill-reveal]", {
        y: 24,
        duration: 0.7,
        stagger: 0.07,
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
      id="skills"
      ref={sectionRef}
      className="relative w-full bg-white text-[#080808] bg-editorial-grid py-24 sm:py-32 border-b border-[#080808]/15"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div
          data-skill-reveal
          className="flex flex-wrap items-end justify-between gap-6 border-b border-[#080808]/15 pb-8 mb-14"
        >
          <div className="space-y-3">
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#777777]">
              05 // TECHNICAL ARCHITECTURE
            </span>
            <h2 className="font-display text-[clamp(2.1rem,3.6vw,3.5rem)] font-extrabold tracking-tight leading-[0.96]">
              CONNECTED SKILL
              <br />
              TOPOLOGY.
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#171717]/75">
            Select a domain node to inspect tools, libraries, and engineering
            context across analytics, machine learning, and backend pipelines.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Interactive Connected Node Graph */}
          <div
            data-skill-reveal
            className="lg:col-span-5 border border-[#080808]/15 bg-[#080808] text-white p-6 space-y-5"
          >
            <div className="flex items-center justify-between border-b border-white/15 pb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">
              <span>DOMAIN GRAPH // INTERACTIVE</span>
              <span>{activeCategory.code}</span>
            </div>

            <svg
              role="img"
              aria-label="Interactive skill category network graph"
              viewBox="0 0 410 325"
              className="w-full h-auto"
            >
              {/* Connection edges */}
              {NODE_EDGES.map(([from, to]) => {
                const p1 = NODE_COORDS[from];
                const p2 = NODE_COORDS[to];
                const isConnected = from === activeCatId || to === activeCatId;
                return (
                  <line
                    key={`${from}-${to}`}
                    x1={p1.x}
                    y1={p1.y}
                    x2={p2.x}
                    y2={p2.y}
                    stroke={isConnected ? "#FFFFFF" : "rgba(255,255,255,0.18)"}
                    strokeWidth={isConnected ? 1.8 : 1}
                    strokeDasharray={isConnected ? undefined : "3 4"}
                  />
                );
              })}

              {/* Interactive nodes */}
              {SKILL_CATEGORIES.map((cat) => {
                const pos = NODE_COORDS[cat.id];
                const active = cat.id === activeCatId;
                return (
                  <g
                    key={cat.id}
                    onClick={() => {
                      setActiveCatId(cat.id);
                      setHoveredSkill(null);
                    }}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={`Select ${cat.title} skills`}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveCatId(cat.id);
                        setHoveredSkill(null);
                      }
                    }}
                  >
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={active ? 22 : 16}
                      fill={active ? "#FFFFFF" : "#171717"}
                      stroke="#FFFFFF"
                      strokeWidth={active ? 2 : 1.2}
                    />
                    <text
                      x={pos.x}
                      y={pos.y + 3.5}
                      textAnchor="middle"
                      fill={active ? "#080808" : "#FFFFFF"}
                      fontSize="9"
                      fontFamily="monospace"
                      fontWeight="700"
                    >
                      {cat.code.replace("CAT_", "")}
                    </text>
                    <text
                      x={pos.x}
                      y={pos.y + 36}
                      textAnchor="middle"
                      fill={active ? "#FFFFFF" : "#A3A3A3"}
                      fontSize="9"
                      fontFamily="monospace"
                    >
                      {cat.title.toUpperCase()}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Active Node Inspector */}
            <div className="border-t border-white/15 pt-4 min-h-[76px]">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
                {hoveredSkill ? "NODE CONTEXT" : "ACTIVE DOMAIN"}
              </p>
              <p className="mt-1.5 font-sans text-lg font-bold text-white">
                {hoveredSkill ? hoveredSkill.name : activeCategory.title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-white/75">
                {hoveredSkill ? hoveredSkill.context : activeCategory.summary}
              </p>
            </div>
          </div>

          {/* Right Modular Skill Grid */}
          <div data-skill-reveal className="lg:col-span-7 space-y-6">
            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2">
              {SKILL_CATEGORIES.map((cat) => {
                const active = cat.id === activeCatId;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setActiveCatId(cat.id);
                      setHoveredSkill(null);
                    }}
                    className={`px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.15em] transition-colors cursor-pointer ${
                      active
                        ? "bg-[#080808] text-white"
                        : "border border-[#080808]/20 bg-white text-[#080808] hover:border-[#080808]"
                    }`}
                  >
                    {cat.code.replace("CAT_", "")} · {cat.title}
                  </button>
                );
              })}
            </div>

            {/* Active Category Module */}
            <div className="border border-[#080808]/15 bg-white p-6 sm:p-8">
              <div className="flex items-baseline justify-between border-b border-[#080808]/10 pb-4 mb-6">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#777777]">
                    {activeCategory.code}
                  </span>
                  <h3 className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-[#080808]">
                    {activeCategory.title}
                  </h3>
                </div>
                <span className="font-mono text-xs text-[#777777]">
                  {activeCategory.items.length} ITEMS
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeCategory.items.map((skill, idx) => (
                  <div
                    key={`${activeCategory.id}-${skill.name}`}
                    onMouseEnter={() => setHoveredSkill(skill)}
                    onMouseLeave={() => setHoveredSkill(null)}
                    onFocus={() => setHoveredSkill(skill)}
                    onBlur={() => setHoveredSkill(null)}
                    tabIndex={0}
                    className="group flex items-start justify-between gap-3 border border-[#080808]/15 p-3.5 transition-colors hover:bg-[#080808] hover:text-white cursor-default"
                  >
                    <div className="space-y-1">
                      <p className="font-sans text-sm sm:text-base font-bold">
                        {skill.name}
                      </p>
                      <p className="text-xs text-[#777777] group-hover:text-white/75">
                        {skill.context}
                      </p>
                    </div>
                    <span className="font-mono text-[10px] text-[#777777] group-hover:text-white/60">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Complete Directory Overview Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {SKILL_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setActiveCatId(cat.id);
                    setHoveredSkill(null);
                  }}
                  className={`text-left border p-3.5 transition-colors cursor-pointer ${
                    cat.id === activeCatId
                      ? "border-[#080808] bg-[#E5E5E5]/45"
                      : "border-[#080808]/15 bg-white hover:border-[#080808]"
                  }`}
                >
                  <p className="font-mono text-[10px] text-[#777777]">
                    {cat.code}
                  </p>
                  <p className="mt-1 font-sans text-sm font-bold text-[#080808]">
                    {cat.title}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
