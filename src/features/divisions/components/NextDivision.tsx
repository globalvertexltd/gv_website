import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { DivisionId } from "@/types";
import { divisions } from "../data";

/** "Next division" link at the end of a division page (04 wraps back to 01). */
export function NextDivision({ current }: { current: DivisionId }) {
  const index = divisions.findIndex((d) => d.id === current);
  const next = divisions[(index + 1) % divisions.length];

  return (
    <Link
      href={next.href}
      className="group mt-6 flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md sm:p-6"
    >
      <div>
        <span className="text-xs font-medium text-slate-500">Next division</span>
        <p className="mt-1 font-display text-lg font-bold text-obsidian">
          <span className={`font-mono text-sm ${next.accent.label}`}>{next.number}</span> {next.title}
        </p>
      </div>
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-obsidian transition-colors group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white">
        <ArrowRight className="size-5" aria-hidden="true" />
      </span>
    </Link>
  );
}
