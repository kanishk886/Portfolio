import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#080808] text-white bg-editorial-grid-dark flex items-center justify-center px-6">
      <div className="max-w-lg border border-white/15 bg-[#171717] p-8 sm:p-10 space-y-6">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#777777]">
          ERROR 404 // RECORD NOT FOUND
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight">
          ROUTE NOT INDEXED.
        </h1>
        <p className="text-sm sm:text-base leading-relaxed text-[#E5E5E5]/80">
          The requested portfolio record or case study does not exist or has not
          been published.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-white px-5 py-3 font-mono text-xs uppercase tracking-[0.18em] text-[#080808] transition-colors hover:bg-[#E5E5E5]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>RETURN TO PORTFOLIO</span>
        </Link>
      </div>
    </main>
  );
}
