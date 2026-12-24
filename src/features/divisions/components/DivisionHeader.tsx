import { StatusBadge } from "@/components/StatusBadge";
import type { Division } from "../data";

/** Top of every division page: status, regions, number + title, intro. */
export function DivisionHeader({ division, statusText }: { division: Division; statusText: string }) {
  return (
    <div className="max-w-3xl">
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <StatusBadge label={statusText} pulse className="text-xs" />
        <span className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
          Planned: UK &middot; US &middot; India &middot; EU
        </span>
      </div>
      <p className={`font-mono text-xs font-semibold tracking-wider uppercase ${division.accent.label}`}>
        {division.number} &middot; {division.category}
      </p>
      <h1 className="fluid-h1 mt-1.5 font-display font-extrabold text-obsidian">{division.title}</h1>
      <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">{division.intro}</p>
    </div>
  );
}
