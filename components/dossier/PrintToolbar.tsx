"use client";

import Link from "next/link";
import { Download } from "lucide-react";

export function PrintToolbar() {
  return (
    <div className="print:hidden sticky top-0 z-40 border-b border-hairline bg-paper/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[210mm] items-center justify-between gap-4 px-5 sm:px-6 lg:px-0">
        <Link
          href="/"
          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary transition-colors hover:text-ink sm:text-[11px]"
        >
          <span aria-hidden="true">←</span>
          <span>Back to Portfolio</span>
        </Link>

        <div className="flex items-center gap-4">
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary sm:inline">
            A4 · 1 PAGE · SET MARGINS DEFAULT
          </span>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-none bg-ink px-3.5 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-paper transition-colors hover:bg-[#2A2927] sm:px-4 sm:py-2.5 sm:text-[11px]"
          >
            <Download
              className="h-3.5 w-3.5"
              strokeWidth={1.25}
              aria-hidden="true"
            />
            <span className="hidden sm:inline">Print / Save as 1-Page PDF</span>
            <span className="sm:hidden">Save 1-Page PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
}
