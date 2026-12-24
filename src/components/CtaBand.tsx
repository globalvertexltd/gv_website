import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { site } from "@/lib/site";

type Props = {
  title?: string;
  text?: string;
};

/** Dark closing call-to-action shown at the end of the home and division pages. */
export function CtaBand({
  title = "Have a project in mind?",
  text = "Tell us about a website, app or software idea, or ask about our products. We reply to every message by email.",
}: Props) {
  return (
    <section
      aria-labelledby="cta-title"
      className="relative overflow-hidden rounded-3xl bg-obsidian px-6 py-10 text-white shadow-xl sm:px-10 sm:py-12 lg:px-14"
    >
      <div
        className="pointer-events-none absolute -top-24 -right-16 size-72 rounded-full bg-blue-600/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-28 left-10 size-64 rounded-full bg-emerald-500/15 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold tracking-wider text-emerald-400 uppercase">
            Get in touch
          </span>
          <h2 id="cta-title" className="fluid-h2 mt-2 font-display font-bold">
            {title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">{text}</p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <Link
            href="/contact"
            className="tap-cta inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-semibold text-obsidian shadow-md transition-colors hover:bg-blue-50"
          >
            Start a project
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <a
            href={`mailto:${site.email}`}
            className="tap-cta inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 px-6 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
          >
            <Mail className="size-4 text-emerald-400" aria-hidden="true" />
            Email us
          </a>
        </div>
      </div>
    </section>
  );
}
