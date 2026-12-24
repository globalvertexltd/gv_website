"use client";

import { Printer } from "lucide-react";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print tap-target inline-flex items-center gap-2 self-start rounded-xl border border-slate-300 bg-white px-4 text-xs font-semibold text-obsidian shadow-sm transition-colors hover:bg-slate-50 sm:self-auto sm:text-sm"
    >
      <Printer className="size-4 text-slate-600" aria-hidden="true" />
      <span>Print / Save PDF</span>
    </button>
  );
}
