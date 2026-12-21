"use client";

import Image from "next/image";
import { PORTRAIT_CONFIG } from "@/data/profile";

interface PortraitSlotProps {
  className?: string;
  compact?: boolean;
}

/**
 * Replaceable hero & editorial portrait slot.
 * Renders Kanishk's background-removed cutout when `PORTRAIT_CONFIG.src` is set,
 * or a high-contrast neutral monochrome editorial silhouette + telemetry frame meanwhile.
 */
export function PortraitSlot({ className = "" }: PortraitSlotProps) {
  const hasRealPortrait = Boolean(PORTRAIT_CONFIG.src);

  return (
    <div
      tabIndex={0}
      className={`group relative flex flex-col select-none overflow-hidden bg-[#171717] text-white border border-[#080808]/15 ${className}`}
      data-portrait-slot
    >
      {/* Subtle architectural coordinate grid inside frame */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-editorial-grid-dark opacity-70"
      />

      {/* Corner registration crosshairs & precision L-brackets */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-11 left-3 z-20 h-3 w-3 border-t border-l border-white/45 transition-colors duration-300 group-hover:border-white"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-11 right-3 z-20 h-3 w-3 border-t border-r border-white/45 transition-colors duration-300 group-hover:border-white"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 left-3 z-20 h-3 w-3 border-b border-l border-white/45 transition-colors duration-300 group-hover:border-white"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-14 left-3 z-20 font-mono text-[8.5px] uppercase tracking-[0.2em] text-white/40"
      >
        NODE_01
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-14 right-3 z-20 font-mono text-[8.5px] uppercase tracking-[0.2em] text-white/40"
      >
        42.0°N
      </span>

      {/* Top slot metadata strip */}
      <div className="relative z-10 flex shrink-0 items-center justify-between border-b border-white/10 bg-[#080808]/60 px-4 py-2.5 font-mono text-[10px] tracking-[0.18em] text-white/60">
        <span>{PORTRAIT_CONFIG.slotCode}</span>
        <span>{hasRealPortrait ? "LIVE_ASSET" : "SLOT_READY"}</span>
      </div>

      {/* Main visual stage */}
      <div className="relative flex flex-1 min-h-0 w-full items-end justify-center pt-4 overflow-hidden">
        {/* Background geometric orbital / regression arcs behind subject */}
        <svg
          aria-hidden="true"
          viewBox="0 0 420 440"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
        >
          <circle
            cx="210"
            cy="190"
            r="138"
            fill="none"
            stroke="rgba(255,255,255,0.22)"
            strokeDasharray="4 6"
          />
          <circle
            cx="210"
            cy="190"
            r="92"
            fill="none"
            stroke="rgba(255,255,255,0.14)"
          />
          <line
            x1="28"
            y1="190"
            x2="392"
            y2="190"
            stroke="rgba(255,255,255,0.12)"
            strokeDasharray="2 5"
          />
          <line
            x1="210"
            y1="26"
            x2="210"
            y2="414"
            stroke="rgba(255,255,255,0.12)"
            strokeDasharray="2 5"
          />
          <circle cx="112" cy="92" r="3" fill="#ffffff" />
          <circle cx="308" cy="92" r="3" fill="#ffffff" />
          <circle cx="348" cy="190" r="2.5" fill="#777777" />
          <circle cx="72" cy="190" r="2.5" fill="#777777" />
          <line
            x1="112"
            y1="92"
            x2="210"
            y2="190"
            stroke="rgba(255,255,255,0.14)"
          />
          <line
            x1="308"
            y1="92"
            x2="210"
            y2="190"
            stroke="rgba(255,255,255,0.14)"
          />
          <circle
            cx="210"
            cy="190"
            r="165"
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeDasharray="2 8"
          />
        </svg>

        {hasRealPortrait && PORTRAIT_CONFIG.src ? (
          <div className="relative z-10 h-full w-full flex items-end justify-center px-3 pt-2">
            <Image
              src={PORTRAIT_CONFIG.src}
              alt={PORTRAIT_CONFIG.alt}
              fill
              priority
              sizes="(max-width: 768px) 90vw, 40vw"
              className="object-contain object-bottom grayscale contrast-[1.12] transition-[filter,transform] duration-500 ease-out group-hover:grayscale-0 group-hover:contrast-100 group-hover:scale-[1.02] group-focus-visible:grayscale-0 group-focus-visible:contrast-100 drop-shadow-[0_24px_40px_rgba(0,0,0,0.65)]"
            />
            {/* Subtle hover scan hairline (GPU transform only) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-white/55 opacity-0 -translate-y-2 transition-all duration-700 ease-out group-hover:opacity-100 group-hover:translate-y-[380px] motion-reduce:hidden"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#080808]/70 to-transparent"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 right-3 z-20 border border-white/20 bg-[#080808]/80 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-white/75 transition-colors duration-300 group-hover:bg-white group-hover:text-[#080808]"
            >
              COLOR ON HOVER
            </span>
          </div>
        ) : (
          <div className="relative z-10 flex h-full w-full items-end justify-center px-6">
            <svg
              role="img"
              aria-label="Temporary neutral monochrome portrait placeholder for Kanishk Chauhan"
              viewBox="0 0 360 390"
              preserveAspectRatio="xMidYMax meet"
              className="h-full max-h-[380px] w-auto"
            >
              <defs>
                <linearGradient id="silhouetteTone" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#E5E5E5" stopOpacity="0.95" />
                  <stop offset="55%" stopColor="#8C8C8C" stopOpacity="0.88" />
                  <stop offset="100%" stopColor="#262626" stopOpacity="0.95" />
                </linearGradient>
                <pattern
                  id="scanLines"
                  width="6"
                  height="6"
                  patternUnits="userSpaceOnUse"
                >
                  <line
                    x1="0"
                    y1="0"
                    x2="6"
                    y2="0"
                    stroke="rgba(8,8,8,0.22)"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>

              <rect
                x="58"
                y="34"
                width="244"
                height="356"
                fill="none"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="1"
              />

              <path
                d="M180 68 C209 68 229 89 229 120 C229 150 209 174 180 174 C151 174 131 150 131 120 C131 89 151 68 180 68 Z"
                fill="url(#silhouetteTone)"
              />
              <path
                d="M180 68 C209 68 229 89 229 120 C229 150 209 174 180 174 C151 174 131 150 131 120 C131 89 151 68 180 68 Z"
                fill="url(#scanLines)"
              />

              <path
                d="M158 168 L202 168 L210 198 C252 207 288 240 296 304 L302 390 L58 390 L64 304 C72 240 108 207 150 198 Z"
                fill="url(#silhouetteTone)"
              />
              <path
                d="M158 168 L202 168 L210 198 C252 207 288 240 296 304 L302 390 L58 390 L64 304 C72 240 108 207 150 198 Z"
                fill="url(#scanLines)"
              />

              <polyline
                points="152,200 180,270 208,200"
                fill="none"
                stroke="#080808"
                strokeWidth="2"
                opacity="0.7"
              />
              <line
                x1="180"
                y1="270"
                x2="180"
                y2="390"
                stroke="#080808"
                strokeWidth="1.5"
                opacity="0.55"
              />

              <line
                x1="44"
                y1="120"
                x2="58"
                y2="120"
                stroke="rgba(255,255,255,0.45)"
              />
              <line
                x1="302"
                y1="120"
                x2="316"
                y2="120"
                stroke="rgba(255,255,255,0.45)"
              />
              <text
                x="180"
                y="354"
                textAnchor="middle"
                fill="#FFFFFF"
                opacity="0.75"
                fontSize="10"
                fontFamily="monospace"
                letterSpacing="3"
              >
                KANISHK CHAUHAN
              </text>
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}
