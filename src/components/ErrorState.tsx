import Link from "next/link";
import { RotateCcw } from "lucide-react";
import { site } from "@/lib/site";

/** Shared fallback UI for the error.tsx boundaries. */
export function ErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-start justify-center px-4 py-20 sm:px-6 lg:px-8">
      <span className="rounded-full border border-red-200 bg-red-50 px-2.5 py-1 font-mono text-xs font-semibold text-red-700">
        Error
      </span>
      <h1 className="fluid-h1 mt-4 font-display font-extrabold text-obsidian">Something went wrong</h1>
      <p className="mt-3 text-base text-slate-600">
        Please try again. If the problem continues, email us at{" "}
        <a href={`mailto:${site.email}`} className="break-anywhere font-medium text-blue-600 hover:underline">
          {site.email}
        </a>
        .
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onRetry}
          className="tap-cta inline-flex items-center justify-center gap-2 rounded-xl bg-obsidian px-6 text-sm font-semibold text-white transition-colors hover:bg-blue-600"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          Try again
        </button>
        <Link
          href="/"
          className="tap-cta inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 text-sm font-semibold text-obsidian transition-colors hover:bg-slate-50"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}
