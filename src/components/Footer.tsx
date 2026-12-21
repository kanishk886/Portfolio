"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUp, ArrowUpRight, Lock, RotateCcw } from "lucide-react";
import { CONTACT_CONFIG } from "@/data/contact";
import { useSmoothScroll } from "./SmoothScrollProvider";
import { MagneticButton } from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger);

const FOOTER_NAV = [
  { id: "home", label: "Home", href: "/#home" },
  { id: "about", label: "About", href: "/#about" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

const SOCIAL_IDS = ["linkedin", "github", "email"] as const;

interface FooterProps {
  onReplayLoader?: () => void;
}

export function Footer({ onReplayLoader }: FooterProps) {
  const footerRef = useRef<HTMLElement>(null);
  const nameLayerRef = useRef<HTMLParagraphElement>(null);
  const ghostLayerRef = useRef<HTMLParagraphElement>(null);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-footer-col]", {
        y: 26,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 88%",
          once: true,
        },
      });

      if (nameLayerRef.current) {
        gsap.fromTo(
          nameLayerRef.current,
          { yPercent: 22 },
          {
            yPercent: 0,
            ease: "none",
            scrollTrigger: {
              trigger: footerRef.current,
              start: "top bottom",
              end: "bottom bottom",
              scrub: true,
            },
          }
        );
      }

      if (ghostLayerRef.current) {
        gsap.fromTo(
          ghostLayerRef.current,
          { xPercent: -3 },
          {
            xPercent: 1.5,
            ease: "none",
            scrollTrigger: {
              trigger: footerRef.current,
              start: "top bottom",
              end: "bottom bottom",
              scrub: true,
            },
          }
        );
      }
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    if (isHome) {
      e.preventDefault();
      scrollTo(`#${id}`);
    }
  };

  const socialChannels = SOCIAL_IDS.map((id) =>
    CONTACT_CONFIG.channels.find((c) => c.id === id)
  ).filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <footer
      ref={footerRef}
      className="dark-surface relative w-full overflow-hidden border-t border-white/15 bg-[#0D0D0D] text-white bg-editorial-grid-dark pt-20 pb-8"
    >
      {/* Subtle top transition gradient from #080808 into #0D0D0D */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#080808] to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-10">
        {/* Top Editorial Metadata Line */}
        <div
          data-footer-col
          className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-5 mb-14 font-mono text-[10px] uppercase tracking-[0.22em] text-white/45"
        >
          <span>INDEX // CLOSING SIGNATURE</span>
          <span>KC_001 · DATA ANALYTICS &amp; DATA SCIENCE</span>
        </div>

        {/* Main 3-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-10 pb-16">
          {/* Left: Identity & Taglines */}
          <div data-footer-col className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center border border-white/30 bg-white text-[#080808] font-display text-xs font-extrabold">
                KC
              </span>
              <h2 className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Kanishk Chauhan
              </h2>
            </div>

            <div className="space-y-2 border-l border-white/25 pl-4">
              <p className="font-sans text-lg sm:text-xl font-semibold text-white/95">
                &ldquo;Turning Data Into Meaning.&rdquo;
              </p>
              <p className="text-sm leading-relaxed text-[#E5E5E5]/65">
                Building insights. Exploring possibilities.
              </p>
            </div>
          </div>

          {/* Center: Navigation */}
          <div data-footer-col className="md:col-span-3 space-y-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#777777]">
              NAVIGATION
            </p>
            <nav aria-label="Footer navigation" className="grid grid-cols-2 md:grid-cols-1 gap-2.5">
              {FOOTER_NAV.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className="group relative inline-flex w-fit items-center gap-2 py-0.5 text-sm text-white/80 transition-colors hover:text-white"
                >
                  <span>{item.label}</span>
                  <span className="h-[1px] w-0 bg-white transition-all duration-300 group-hover:w-4" />
                </Link>
              ))}
            </nav>
          </div>

          {/* Right: Social Links (Configurable / Privacy-Safe) */}
          <div data-footer-col className="md:col-span-4 space-y-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#777777]">
              SOCIAL &amp; PROFILES
            </p>
            <div className="space-y-2.5">
              {socialChannels.map((channel) => {
                const isApproved =
                  CONTACT_CONFIG.publishPersonalDetails &&
                  channel.status === "approved" &&
                  Boolean(channel.approvedValue);

                const labelTitle =
                  channel.id === "linkedin"
                    ? "LinkedIn"
                    : channel.id === "github"
                      ? "GitHub"
                      : "Email";

                if (isApproved) {
                  const href = `${channel.hrefPrefix ?? ""}${channel.approvedValue}`;
                  const isExternal = href.startsWith("http");
                  return (
                    <a
                      key={channel.id}
                      href={href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="group flex items-center justify-between border border-white/12 bg-[#171717]/75 px-4 py-3 text-sm text-white transition-all hover:border-white/50 hover:bg-[#171717]"
                    >
                      <span>{labelTitle}</span>
                      <ArrowUpRight className="h-4 w-4 text-white/60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                    </a>
                  );
                }

                return (
                  <Link
                    key={channel.id}
                    href="/#contact"
                    onClick={(e) => handleLinkClick(e, "contact")}
                    className="group flex items-center justify-between border border-white/12 bg-[#171717]/55 px-4 py-3 text-sm text-white/75 transition-all hover:border-white/40 hover:text-white"
                  >
                    <span className="flex items-center gap-2">
                      <span>{labelTitle}</span>
                      <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/40">
                        {"// CONFIGURABLE"}
                      </span>
                    </span>
                    <Lock className="h-3.5 w-3.5 text-white/40 transition-opacity group-hover:opacity-100" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Monumental Viewport-Spanning Faded Name Typography */}
      <div
        aria-hidden="true"
        className="relative w-full overflow-hidden border-y border-white/10 py-4 sm:py-6 select-none"
      >
        {/* Subtle horizontal calibration hairline */}
        <div className="pointer-events-none absolute inset-x-0 top-1/2 h-[1px] bg-white/[0.04]" />

        {/* Background outlined ghost layer */}
        <p
          ref={ghostLayerRef}
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 whitespace-nowrap text-center font-display font-extrabold uppercase tracking-[-0.045em] leading-[0.84] text-[clamp(1.95rem,8.1vw,7.75rem)] text-transparent opacity-30"
          style={{ WebkitTextStroke: "1px rgba(255,255,255,0.14)" }}
        >
          KANISHK CHAUHAN
        </p>

        {/* Primary faded gradient-masked signature */}
        <div className="overflow-hidden px-3 sm:px-6">
          <p
            ref={nameLayerRef}
            className="whitespace-nowrap text-center font-display font-extrabold uppercase tracking-[-0.045em] leading-[0.86] text-[clamp(1.95rem,8.1vw,7.75rem)] bg-gradient-to-b from-white/35 via-[#777777]/20 to-transparent bg-clip-text text-transparent"
          >
            KANISHK CHAUHAN
          </p>
        </div>
      </div>

      {/* Bottom Utility Bar */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-10 pt-7">
        <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.16em] text-white/55">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="text-white/80">© 2026 Kanishk Chauhan.</span>
            <span>Designed &amp; Developed with curiosity.</span>
          </div>

          <div className="flex items-center gap-4">
            {onReplayLoader ? (
              <button
                type="button"
                onClick={onReplayLoader}
                className="inline-flex items-center gap-1.5 text-white/65 transition-colors hover:text-white cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>REPLAY INIT</span>
              </button>
            ) : null}

            <MagneticButton strength={0.2}>
              <button
                type="button"
                onClick={() => scrollTo("#home")}
                className="group inline-flex items-center gap-2 border border-white/25 bg-[#171717] px-4 py-2 text-white transition-colors hover:bg-white hover:text-[#080808] cursor-pointer"
              >
                <span>Back to Top</span>
                <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
              </button>
            </MagneticButton>
          </div>
        </div>
      </div>
    </footer>
  );
}
