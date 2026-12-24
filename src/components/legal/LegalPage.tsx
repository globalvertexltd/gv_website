import type { ReactNode } from "react";
import type { TocItem } from "@/types";
import { PrintButton } from "./PrintButton";

type Props = {
  title: string;
  intro: string;
  badges: ReactNode;
  toc: TocItem[];
  children: ReactNode;
};

/** Shared editorial layout for /privacy and /terms: header, table of contents, article. */
export function LegalPage({ title, intro, badges, toc, children }: Props) {
  return (
    <div className="view-enter mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-8 sm:flex-row sm:items-end">
        <div>
          <div className="mb-3 flex flex-wrap items-center gap-2">
            {badges}
          </div>
          <h1 className="fluid-h1 font-display font-extrabold text-obsidian">{title}</h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">{intro}</p>
        </div>
        <PrintButton />
      </div>

      {/* Collapsible table of contents for mobile and tablet */}
      <details className="no-print mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:hidden">
        <summary className="tap-target flex cursor-pointer list-none items-center justify-between font-display text-sm font-bold text-obsidian">
          <span>Jump to Section</span>
          <span className="font-mono text-xs text-blue-600">Toggle TOC</span>
        </summary>
        <nav aria-label="Table of contents" className="mt-3 space-y-1 border-t border-slate-100 pt-3">
          {toc.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="tap-target flex items-center rounded-xl px-3 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-blue-600"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </details>

      <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <aside className="no-print sticky top-28 hidden lg:col-span-3 lg:block">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">Contents</h2>
            <nav aria-label="Table of contents" className="space-y-1">
              {toc.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="block rounded-lg px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-obsidian"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </aside>

        <article className="print-full space-y-8 rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-700 shadow-sm sm:p-10 sm:text-[15px] lg:col-span-9">
          {children}
        </article>
      </div>
    </div>
  );
}

/** One numbered section of a legal document. The first one has no top border. */
export function LegalSection({
  id,
  title,
  first = false,
  children,
}: {
  id: string;
  title: string;
  first?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={first ? "scroll-mt-24 space-y-3" : "scroll-mt-24 space-y-3 border-t border-slate-100 pt-6"}
    >
      <h2 id={`${id}-title`} className="font-display text-xl font-bold text-obsidian">
        {title}
      </h2>
      {children}
    </section>
  );
}

export function MailLink({ email, className = "" }: { email: string; className?: string }) {
  return (
    <a href={`mailto:${email}`} className={`font-medium text-blue-600 hover:underline ${className}`}>
      {email}
    </a>
  );
}
