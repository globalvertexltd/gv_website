import { PROJECT_STATUS } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Amber "In Progress" pill used on every app, website and product.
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
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-800",
        className,
      )}
    >
      <span className={cn("size-1.5 rounded-full bg-amber-500", pulse && "animate-pulse")} aria-hidden="true" />
      {label}
    </span>
  );
}
