import { PROJECT_STATUS } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Status pill used on every app, website and product: green for "Completed", amber for the rest.
 * Only the page-level badge should pulse (`pulse`), so lists of cards stay calm.
 */
export function StatusBadge({
  label = PROJECT_STATUS,
  pulse = false,
  className,
}: {
  label?: string;
  pulse?: boolean;
  className?: string;
}) {
  const completed = label === "Completed";

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold",
        completed ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-amber-200 bg-amber-50 text-amber-800",
        className,
      )}
    >
      <span
        className={cn("size-1.5 rounded-full", completed ? "bg-emerald-500" : "bg-amber-500", pulse && "animate-pulse")}
        aria-hidden="true"
      />
      {label}
    </span>
  );
}
