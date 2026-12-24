import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Cloud,
  Code2,
  MessageSquare,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { AppPreview } from "@/components/home/AppPreview";
import { apps } from "@/features/apps/data";
import { divisions, projects } from "@/features/divisions/data";
import { site } from "@/lib/site";
import type { DivisionId } from "@/types";

export const metadata: Metadata = {
  title: { absolute: "Global Vertex Ltd | Mobile Apps, Websites, SaaS & Online Retail" },
  description: site.description,
  alternates: { canonical: "/" },
};

const divisionIcons: Record<DivisionId, LucideIcon> = {
  apps: Smartphone,
  websites: Code2,
  saas: Cloud,
  retail: ShoppingBag,
};

const regions = [
  { label: "UK", className: "text-emerald-400 hover:border-emerald-500" },
  { label: "EU", className: "text-blue-400 hover:border-blue-500" },
  { label: "USA", className: "text-indigo-400 hover:border-indigo-500" },
  { label: "India", className: "text-amber-400 hover:border-amber-500" },
];

export default function HomePage() {
  return (
    <div className="view-enter">
      {/* Hero */}
      <section className="hero-mesh relative border-b border-slate-200/80">
        <div className="bg-dot-grid pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:px-8 lg:py-24 xl:gap-16">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-sm">
              <span className="size-2 shrink-0 rounded-full bg-emerald-500" aria-hidden="true" />
              <span>UK Registered Company &middot; Global Digital Operations</span>
            </div>

            <h1 className="fluid-hero font-display font-extrabold text-obsidian">
              Precision UK Retail &amp;{" "}
              <span className="bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Global Software
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg lg:text-xl">
              <strong className="font-semibold text-obsidian">
                Global Vertex Ltd is a UK company building mobile apps, websites and SaaS products.
              </strong>{" "}
              We combine thoughtfully engineered iOS, Android and web software with direct-to-consumer online
              retail, serving customers worldwide.
            </p>

            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              <Link
                href="/apps"
                className="tap-cta inline-flex items-center justify-center gap-2 rounded-xl bg-obsidian px-6 text-sm font-semibold text-white shadow-md transition-all hover:bg-blue-600"
              >
                <span>Explore Mobile Apps</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="tap-cta inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 text-sm font-semibold text-obsidian shadow-sm transition-all hover:bg-slate-50"
              >
                <MessageSquare className="size-4 text-blue-600" aria-hidden="true" />
                <span>Start a Project</span>
              </Link>
            </div>

            <p className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600 sm:text-sm">
              <ShieldCheck className="size-4 shrink-0 text-emerald-600" aria-hidden="true" />
              <span>
                Registered in {site.jurisdiction} &middot; Company No. {site.companyNumber}
              </span>
              <Link
                href="/contact#company-details"
                className="font-semibold text-blue-600 underline-offset-2 hover:underline"
              >
                Verify company
              </Link>
            </p>
          </div>

          {/* Balances the hero on large screens; hidden on phones and tablets to keep them short. */}
          <div className="hidden justify-center lg:flex">
            <AppPreview />
          </div>
        </div>
      </section>

      {/* Business divisions 01-04 */}
      <section aria-labelledby="divisions-title" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600">
            Business Architecture
          </span>
          <h2 id="divisions-title" className="fluid-h2 mt-2 font-display font-bold text-obsidian">
            Four focused divisions, one compliant UK entity.
          </h2>
        </div>

        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {divisions.map((division) => {
            const Icon = divisionIcons[division.id];
            const items = division.id === "apps" ? apps.map((a) => a.name) : projects[division.id].map((p) => p.name);
            return (
              <li
                key={division.id}
                className="group relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg sm:p-7"
              >
                <div>
                  <div
                    className={`mb-5 flex size-12 items-center justify-center rounded-xl border transition-transform group-hover:scale-105 ${division.accent.icon}`}
                  >
                    <Icon className="size-6" aria-hidden="true" />
                  </div>
                  <span className={`font-mono text-xs font-semibold uppercase tracking-wider ${division.accent.label}`}>
                    {division.number} &middot; {division.category}
                  </span>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-obsidian">{division.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{division.summary}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${division.title}: what we're building`}>
                    {items.map((name) => (
                      <li
                        key={name}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
                      >
                        {name}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 border-t border-slate-100 pt-4">
                  <Link
                    href={division.href}
                    className={`tap-target inline-flex items-center gap-1 text-sm font-semibold after:absolute after:inset-0 after:rounded-2xl after:content-[''] ${division.accent.link}`}
                  >
                    Explore {division.title}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>

        {/* Multi-region compliance */}
        <div className="mt-6 flex flex-col justify-between gap-6 rounded-2xl border border-slate-800 bg-obsidian p-6 text-white shadow-lg sm:p-8 lg:flex-row lg:items-center">
          <div className="flex items-start gap-5">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-emerald-400">
              <ShieldCheck className="size-6" aria-hidden="true" />
            </div>
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-400">
                Trust &amp; Governance
              </span>
              <h3 className="mt-1.5 font-display text-xl font-bold">Multi-Region Compliance</h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
                Built to meet international privacy, app store, and payment security standards, including UK GDPR
                &amp; DUAA 2025, EU GDPR, US CCPA/CPRA &amp; COPPA, and India DPDPA 2023.
              </p>
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            {regions.map((r) => (
              <Link
                key={r.label}
                href="/privacy"
                className={`tap-target inline-flex items-center rounded-lg border border-slate-700 bg-slate-900 px-3 font-mono text-[11px] ${r.className}`}
              >
                {r.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Closing call-to-action */}
      <div className="mx-auto w-full max-w-7xl px-4 pb-14 sm:px-6 sm:pb-20 lg:px-8">
        <CtaBand />
      </div>
    </div>
  );
}
