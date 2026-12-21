"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, RotateCcw, X } from "lucide-react";
import { useSmoothScroll } from "./SmoothScrollProvider";
import { MagneticButton } from "./MagneticButton";

const NAV_ITEMS = [
  { id: "home", number: "01", label: "Home", href: "/#home" },
  { id: "about", number: "02", label: "About", href: "/#about" },
  { id: "experience", number: "03", label: "Experience", href: "/#experience" },
  { id: "projects", number: "04", label: "Projects", href: "/#projects" },
  { id: "skills", number: "05", label: "Skills", href: "/#skills" },
  { id: "achievements", number: "06", label: "Milestones", href: "/#achievements" },
];

interface NavbarProps {
  onReplayLoader?: () => void;
}

export function Navbar({ onReplayLoader }: NavbarProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { scrollTo } = useSmoothScroll();
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sectionIds = [
      "home",
      "about",
      "experience",
      "projects",
      "skills",
      "achievements",
      "education",
      "contact",
    ];

    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (!isHome) return;

      const probe = window.scrollY + Math.min(280, window.innerHeight * 0.35);
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (top <= probe) {
            const mapped =
              sectionIds[i] === "education" ? "achievements" : sectionIds[i];
            setActiveSection(mapped);
            break;
          }
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [mobileOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    setMobileOpen(false);
    if (isHome) {
      e.preventDefault();
      scrollTo(`#${id}`);
    }
  };

  return (
    <>
      <header className="pointer-events-none fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 lg:px-10 pt-3 sm:pt-4">
        <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-3">
          {/* Left Identity Pill */}
          <Link
            href="/"
            onClick={(e) => handleNavClick(e, "home")}
            className={`pointer-events-auto group inline-flex h-11 items-center gap-2.5 border px-3 backdrop-blur-md transition-all duration-300 ${
              scrolled
                ? "border-[#080808]/20 bg-white/95 shadow-[0_8px_24px_rgba(8,8,8,0.08)]"
                : "border-[#080808]/15 bg-white/90"
            }`}
          >
            <span className="flex h-6 w-6 items-center justify-center bg-[#080808] text-white font-display text-[10px] font-bold transition-transform duration-300 group-hover:scale-95">
              KC
            </span>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#080808]">
              Kanishk
            </span>
          </Link>

          {/* Center Architectural Navigation Dock (Desktop lg+) */}
          <nav
            aria-label="Primary navigation"
            className="pointer-events-auto hidden lg:flex h-11 items-center gap-1 border border-[#080808]/18 bg-white/95 p-1 backdrop-blur-md shadow-[0_10px_30px_rgba(8,8,8,0.08)]"
          >
            {NAV_ITEMS.map((item) => {
              const active = isHome && activeSection === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.id)}
                  aria-current={active ? "page" : undefined}
                  className={`flex h-full items-center px-3.5 xl:px-4 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors duration-200 ${
                    active
                      ? "bg-[#080808] text-white font-medium"
                      : "text-[#171717]/75 hover:bg-[#E5E5E5]/70 hover:text-[#080808]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Group */}
          <div className="pointer-events-auto flex items-center gap-2">
            {isHome && onReplayLoader ? (
              <button
                type="button"
                onClick={onReplayLoader}
                title="Replay system initialization"
                aria-label="Replay system initialization"
                className="hidden sm:inline-flex h-11 w-11 items-center justify-center border border-[#080808]/20 bg-white/95 text-[#080808] backdrop-blur-md transition-colors hover:bg-[#080808] hover:text-white cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            ) : null}

            <MagneticButton strength={0.18}>
              <Link
                href="/#contact"
                onClick={(e) => handleNavClick(e, "contact")}
                className="hidden sm:inline-flex h-11 items-center gap-2 border border-[#080808] bg-[#080808] px-4 font-mono text-[11px] uppercase tracking-[0.15em] text-white shadow-[0_8px_24px_rgba(8,8,8,0.12)] transition-colors hover:bg-[#171717]"
              >
                <span>Connect</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </MagneticButton>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className="inline-flex lg:hidden h-11 items-center gap-2 border border-[#080808]/25 bg-white/95 px-3.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#080808] backdrop-blur-md cursor-pointer"
            >
              <span>{mobileOpen ? "Close" : "Menu"}</span>
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen ? (
        <div
          className="dark-surface fixed inset-0 z-40 flex flex-col justify-between bg-[#080808] text-white px-6 pt-24 pb-10 lg:hidden overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <nav className="flex flex-col gap-2">
            {[
              ...NAV_ITEMS,
              { id: "education", number: "07", label: "Education", href: "/#education" },
              { id: "contact", number: "08", label: "Contact", href: "/#contact" },
            ].map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.id)}
                className="flex items-baseline justify-between border-b border-white/15 py-3.5 transition-colors hover:border-white"
              >
                <span className="font-sans text-2xl sm:text-3xl font-bold tracking-tight">
                  {item.label}
                </span>
                <span className="font-mono text-xs text-white/55">
                  /{item.number}
                </span>
              </Link>
            ))}
          </nav>

          <div className="space-y-4 pt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">
            <p>PROFILE {"//"} KC_001 — DATA ANALYTICS &amp; ML</p>
            {isHome && onReplayLoader ? (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onReplayLoader();
                }}
                className="inline-flex items-center gap-2 border border-white/30 px-4 py-2.5 text-white transition-colors hover:bg-white hover:text-[#080808] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>REPLAY SYSTEM INIT</span>
              </button>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  );
}
