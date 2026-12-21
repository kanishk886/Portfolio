"use client";

import { useEffect } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Award,
  ExternalLink,
  FileText,
  Maximize2,
  X,
} from "lucide-react";
import type { CertificateRecord } from "@/data/experience";

interface CertificateBlockProps {
  certificates: CertificateRecord[];
  variant?: "light" | "dark";
  onOpen: (certificate: CertificateRecord) => void;
}

/**
 * Renders one or more certificate preview/slot blocks on light or dark editorial cards.
 */
export function CertificateBlock({
  certificates,
  variant = "dark",
  onOpen,
}: CertificateBlockProps) {
  if (certificates.length === 0) return null;

  const isLight = variant === "light";
  const multi = certificates.length > 1;

  return (
    <div
      className={`border-t pt-5 space-y-4 ${
        isLight ? "border-[#080808]/12" : "border-white/12"
      }`}
    >
      <div
        className={`flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.18em] ${
          isLight ? "text-[#777777]" : "text-white/55"
        }`}
      >
        <span className="inline-flex items-center gap-1.5">
          <Award
            className={`h-3.5 w-3.5 shrink-0 ${
              isLight ? "text-[#080808]" : "text-white/75"
            }`}
          />
          <span>
            {multi
              ? `CERTIFICATES // ${certificates[0].issuer}`
              : `CERTIFICATE // ${certificates[0].issuer}`}
          </span>
        </span>
        {multi ? (
          <span className={isLight ? "text-[#080808]" : "text-white/80"}>
            {String(certificates.length).padStart(2, "0")} RECORDS
          </span>
        ) : null}
      </div>

      <div
        className={
          multi ? "grid grid-cols-1 sm:grid-cols-2 gap-4" : "space-y-4"
        }
      >
        {certificates.map((certificate) => {
          const certFile = certificate.file ?? null;
          const isPdf = certFile?.toLowerCase().endsWith(".pdf") ?? false;

          return (
            <div key={certificate.title} className="space-y-3">
              {certFile && !isPdf ? (
                <button
                  type="button"
                  onClick={() => onOpen(certificate)}
                  className={`group/cert relative block w-full aspect-[16/10] overflow-hidden border cursor-pointer ${
                    isLight
                      ? "border-[#080808]/15 bg-[#F5F5F5] focus-visible:outline-[#080808]"
                      : "border-white/15 bg-[#0D0D0D] focus-visible:outline-white"
                  }`}
                  aria-label={`View ${certificate.title}`}
                >
                  <Image
                    src={certFile}
                    alt={certificate.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 580px"
                    className="object-cover object-top transition-transform duration-500 group-hover/cert:scale-[1.02]"
                  />
                  <span
                    className={`absolute right-3 bottom-3 inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] backdrop-blur-sm transition-colors ${
                      isLight
                        ? "border-[#080808]/25 bg-white/90 text-[#080808] group-hover/cert:bg-[#080808] group-hover/cert:text-white"
                        : "border-white/25 bg-[#080808]/85 text-white group-hover/cert:bg-white group-hover/cert:text-[#080808]"
                    }`}
                  >
                    <Maximize2 className="h-3 w-3" />
                    <span>Expand</span>
                  </span>
                </button>
              ) : null}

              <div className="flex flex-wrap items-center justify-between gap-3">
                {certFile ? (
                  <button
                    type="button"
                    onClick={() => onOpen(certificate)}
                    className={`inline-flex items-center justify-between gap-2 border px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                      multi ? "w-full" : ""
                    } ${
                      isLight
                        ? "border-[#080808] bg-[#080808] text-white hover:bg-white hover:text-[#080808]"
                        : "border-white/25 bg-[#080808] text-white hover:bg-white hover:text-[#080808]"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2 text-left">
                      {isPdf ? (
                        <FileText className="h-3.5 w-3.5 shrink-0" />
                      ) : (
                        <Maximize2 className="h-3.5 w-3.5 shrink-0" />
                      )}
                      <span>
                        {multi ? certificate.title : "View Certificate"}
                      </span>
                    </span>
                    <span className="text-[10px] opacity-70">
                      {isPdf ? "PDF" : "IMG"}
                    </span>
                  </button>
                ) : (
                  <div
                    className={`flex items-center justify-between gap-3 w-full border border-dashed px-4 py-3 ${
                      isLight
                        ? "border-[#080808]/25 bg-[#E5E5E5]/25"
                        : "border-white/20 bg-[#0D0D0D]/60"
                    }`}
                  >
                    <span
                      className={`font-mono text-[11px] ${
                        isLight ? "text-[#171717]/80" : "text-white/65"
                      }`}
                    >
                      {certificate.title}
                    </span>
                    <span
                      className={`shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] ${
                        isLight ? "text-[#777777]" : "text-white/45"
                      }`}
                    >
                      SLOT READY
                    </span>
                  </div>
                )}

                {certificate.verifyUrl ? (
                  <a
                    href={certificate.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                      isLight
                        ? "text-[#171717]/75 hover:text-[#080808]"
                        : "text-white/75 hover:text-white"
                    }`}
                  >
                    <span>Verify</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface CertificateModalProps {
  certificate: CertificateRecord | null;
  onClose: () => void;
}

/**
 * Full-screen lightbox modal for inspecting PDF or image certificates.
 */
export function CertificateModal({
  certificate,
  onClose,
}: CertificateModalProps) {
  useEffect(() => {
    if (!certificate) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [certificate, onClose]);

  if (!certificate || !certificate.file) return null;

  const isPdf = certificate.file.toLowerCase().endsWith(".pdf");

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={certificate.title}
      onClick={onClose}
      className="dark-surface fixed inset-0 z-50 flex items-center justify-center bg-[#080808]/90 backdrop-blur-sm p-4 sm:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex w-full max-w-5xl flex-col border border-white/20 bg-[#171717] text-white shadow-2xl"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 px-5 py-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/55">
              {certificate.issuer}
            </p>
            <h3 className="font-sans text-base sm:text-lg font-bold text-white">
              {certificate.title}
            </h3>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={certificate.file}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-white/25 bg-[#080808] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-white transition-colors hover:bg-white hover:text-[#080808]"
            >
              <span>Open Original</span>
              <ExternalLink className="h-3 w-3" />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close certificate preview"
              className="inline-flex h-9 w-9 items-center justify-center border border-white/25 bg-[#080808] text-white transition-colors hover:bg-white hover:text-[#080808] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-6 bg-[#0D0D0D]">
          {isPdf ? (
            <>
              <iframe
                src={certificate.file}
                title={certificate.title}
                className="hidden sm:block h-[72vh] w-full border border-white/15 bg-white"
              />
              <div className="sm:hidden flex flex-col items-center justify-center gap-4 border border-white/15 bg-[#080808] p-6 text-center">
                <FileText className="h-10 w-10 text-white/75" />
                <div className="space-y-1">
                  <p className="font-sans text-sm font-semibold text-white">
                    {certificate.title}
                  </p>
                  <p className="font-mono text-[11px] text-white/60">
                    Mobile browsers open PDFs in your device&apos;s native viewer.
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                  <a
                    href={certificate.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-white bg-white px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#080808]"
                  >
                    <span>Open PDF</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={certificate.file}
                    download
                    className="inline-flex items-center gap-2 border border-white/30 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-white"
                  >
                    <span>Download</span>
                  </a>
                </div>
              </div>
            </>
          ) : (
            <div className="relative h-[70vh] w-full border border-white/15 bg-[#080808]">
              <Image
                src={certificate.file}
                alt={certificate.title}
                fill
                sizes="(max-width: 1024px) 95vw, 1000px"
                className="object-contain p-2 sm:p-4"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
