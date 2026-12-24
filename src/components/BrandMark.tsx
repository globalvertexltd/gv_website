import { cn } from "@/lib/utils";

/** Geometric vertex/prism logo used in the header and footer. */
export function BrandMark({ className, detailed = true }: { className?: string; detailed?: boolean }) {
  return (
    <svg className={cn("size-6", className)} viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <path
        d="M14 3L24 9V19L14 25L4 19V9L14 3Z"
        stroke="currentColor"
        strokeWidth={detailed ? 2 : 2.2}
        strokeLinejoin="round"
      />
      {detailed && (
        <path
          d="M14 3L14 14M14 14L24 9M14 14L4 9M14 14V25"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.85"
        />
      )}
      <circle cx="14" cy="14" r="2.2" fill="#34D399" />
    </svg>
  );
}
