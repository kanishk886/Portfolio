"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Check, Copy, Lock } from "lucide-react";
import { CONTACT_CONFIG, type ContactChannel } from "@/data/contact";

gsap.registerPlugin(ScrollTrigger);

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [copiedConfig, setCopiedConfig] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-contact-reveal]", {
        y: 28,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 92%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCopyConfigPath = async () => {
    try {
      await navigator.clipboard.writeText("src/data/contact.ts");
      setCopiedConfig(true);
      setStatusMessage(
        "Copied config path (src/data/contact.ts) — update publishPersonalDetails and approvedValue when ready."
      );
      window.setTimeout(() => setCopiedConfig(false), 2400);
    } catch {
      setStatusMessage(
        "Configure verified channels inside src/data/contact.ts by setting publishPersonalDetails: true."
      );
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="dark-surface relative w-full bg-[#080808] text-white bg-editorial-grid-dark py-24 sm:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        {/* Top Tag */}
        <div
          data-contact-reveal
          className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-6 mb-14"
        >
          <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#777777]">
            08 // CONTACT &amp; COLLABORATION
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 border border-white/20 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/75">
              {CONTACT_CONFIG.publishPersonalDetails ? (
                <Check className="h-3 w-3" />
              ) : (
                <Lock className="h-3 w-3" />
              )}
              <span>
                {CONTACT_CONFIG.publishPersonalDetails
                  ? "VERIFIED CHANNELS ACTIVE"
                  : "CONFIGURABLE PLACEHOLDER MODE"}
              </span>
            </span>

            {!CONTACT_CONFIG.publishPersonalDetails ? (
              <button
                type="button"
                onClick={handleCopyConfigPath}
                className="inline-flex items-center gap-1.5 border border-white/25 bg-[#171717] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white transition-colors hover:bg-white hover:text-[#080808] cursor-pointer"
              >
                {copiedConfig ? (
                  <Check className="h-3 w-3" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
                <span>{copiedConfig ? "COPIED PATH" : "CONFIG FILE"}</span>
              </button>
            ) : null}
          </div>
        </div>

        {/* Oversized Headline & Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-14">
          <div data-contact-reveal className="lg:col-span-7 min-w-0">
            <h2 className="font-display font-extrabold tracking-[-0.04em] leading-[0.94] text-[clamp(2.25rem,4.5vw,4.5rem)] text-white">
              {CONTACT_CONFIG.headline}
            </h2>
          </div>

          <div data-contact-reveal className="lg:col-span-5 min-w-0 space-y-4">
            <p className="text-base sm:text-lg leading-relaxed text-[#E5E5E5]/85">
              {CONTACT_CONFIG.supportingText}
            </p>
            {!CONTACT_CONFIG.publishPersonalDetails ? (
              <p className="border-l-2 border-white/40 pl-4 font-mono text-[11px] leading-relaxed text-white/65">
                {CONTACT_CONFIG.privacyNotice}
              </p>
            ) : null}
          </div>
        </div>

        {/* Interactive status readout when clicking placeholder channels */}
        {statusMessage ? (
          <div
            role="status"
            aria-live="polite"
            className="mb-6 flex items-center justify-between gap-4 border border-white/25 bg-[#171717] px-4 py-3 font-mono text-xs text-white/85"
          >
            <span>{statusMessage}</span>
            <button
              type="button"
              onClick={() => setStatusMessage(null)}
              className="shrink-0 text-[10px] uppercase tracking-[0.18em] text-white/60 hover:text-white cursor-pointer"
            >
              DISMISS
            </button>
          </div>
        ) : null}

        {/* Configurable Contact Channels Grid */}
        <div
          data-contact-reveal
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {CONTACT_CONFIG.channels.map((channel) => (
            <ContactChannelCard
              key={channel.id}
              channel={channel}
              onPlaceholderClick={() =>
                setStatusMessage(
                  `${channel.label} is currently withheld in placeholder mode. Edit src/data/contact.ts to publish.`
                )
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactChannelCard({
  channel,
  onPlaceholderClick,
}: {
  channel: ContactChannel;
  onPlaceholderClick: () => void;
}) {
  const isApproved =
    CONTACT_CONFIG.publishPersonalDetails &&
    channel.status === "approved" &&
    Boolean(channel.approvedValue);

  const displayValue = isApproved
    ? channel.approvedValue!
    : (channel.placeholderValue ?? "Withheld in placeholder mode");

  const cardInner = (
    <div className="group flex h-full flex-col justify-between border border-white/15 bg-[#171717] p-6 sm:p-7 text-left transition-colors hover:border-white">
      <div className="flex items-center justify-between w-full font-mono text-[10px] uppercase tracking-[0.2em] text-[#777777]">
        <span>{channel.label}</span>
        <span>{isApproved ? "ACTIVE" : "PLACEHOLDER"}</span>
      </div>

      <div className="my-5 flex items-center justify-between gap-4 w-full">
        <p className="font-mono text-xs sm:text-sm break-all text-white">
          {displayValue}
        </p>
        {isApproved ? (
          <ArrowUpRight className="h-4 w-4 shrink-0 text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        ) : (
          <Lock className="h-3.5 w-3.5 shrink-0 text-white/40 group-hover:text-white/80 transition-colors" />
        )}
      </div>

      <p className="font-mono text-[10px] text-white/50">{channel.note}</p>
    </div>
  );

  if (isApproved) {
    const href = `${channel.hrefPrefix ?? ""}${channel.approvedValue}`;
    const isExternal = href.startsWith("http");
    return (
      <a
        href={href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className="block"
      >
        {cardInner}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onPlaceholderClick}
      className="block w-full cursor-pointer"
    >
      {cardInner}
    </button>
  );
}
