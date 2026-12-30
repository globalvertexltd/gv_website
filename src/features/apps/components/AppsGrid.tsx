"use client";

import { useState } from "react";
import Link from "next/link";
import { LifeBuoy, Play, Smartphone } from "lucide-react";
import { StatusBadge } from "@/components/StatusBadge";
import { EnquiryDialog } from "@/features/contact/components/EnquiryDialog";
import { EarlyAccessDialog } from "@/features/early-access/components/EarlyAccessDialog";
import { cn } from "@/lib/utils";
import type { MobileApp } from "@/types";
import { appCategories } from "../data";
import { AppIcon } from "./AppIcon";

type Filter = (typeof appCategories)[number];

export function AppsGrid({ apps }: { apps: MobileApp[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const visible = filter === "All" ? apps : apps.filter((app) => app.category === filter);

  return (
    <>
      {/* Horizontally scrollable category filter */}
      <div role="group" aria-label="Filter apps by category" className="no-scrollbar mt-8 flex items-center gap-2 overflow-x-auto pb-1">
        {appCategories.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={filter === category}
            onClick={() => setFilter(category)}
            className={cn(
              "tap-target shrink-0 rounded-full px-4 text-xs font-semibold transition-all sm:text-sm",
              filter === category
                ? "bg-obsidian text-white shadow-sm"
                : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-obsidian",
            )}
          >
            {category}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="mt-7 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-600">
          No apps in this category yet.
        </p>
      ) : (
        <ul className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((app) => (
            <li
              key={app.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={cn(
                      "flex size-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br text-white shadow-md",
                      app.gradient,
                    )}
                  >
                    <AppIcon icon={app.icon} />
                  </div>
                  <StatusBadge label={app.status} />
                </div>

                <div className="mt-5">
                  <div className="flex items-center gap-2 font-mono text-xs text-slate-500">
                    <span>{app.category}</span>
                    <span aria-hidden="true">&middot;</span>
                    <span>{app.androidOnly ? "Android only" : "iOS & Android"}</span>
                  </div>
                  <h2 className="mt-1 font-display text-xl font-bold text-obsidian">{app.name}</h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{app.description}</p>

                  <div className="mt-4 flex flex-wrap items-center gap-1.5">
                    <span className="mr-1 text-[11px] font-medium text-slate-500">
                      {app.googlePlay?.live ? "Available:" : "Planned:"}
                    </span>
                    {app.regions.map((region) => (
                      <span
                        key={region}
                        className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-600"
                      >
                        {region}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-3 border-t border-slate-100 pt-5">
                {app.googlePlay?.live ? (
                  <a
                    href={app.googlePlay.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tap-cta flex w-full items-center justify-center gap-2 rounded-xl bg-obsidian px-4 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-blue-600 sm:text-sm"
                  >
                    <Play className="size-4 shrink-0 text-emerald-400" aria-hidden="true" />
                    <span>Get {app.name} on Google Play</span>
                  </a>
                ) : (
                  <>
                    <p className="flex items-center justify-center gap-1.5 text-center text-xs font-medium text-slate-500">
                      <Smartphone className="size-3.5 shrink-0" aria-hidden="true" />
                      {app.androidOnly ? "Coming to Google Play" : "Coming to the App Store & Google Play"}
                    </p>
                    <EarlyAccessDialog appName={app.name} androidOnly={app.androidOnly} status={app.status} />
                  </>
                )}

                <div className="flex flex-wrap items-center justify-center gap-x-4 text-xs">
                  {app.legal && (
                    <>
                      <Link
                        href={app.legal.privacyHref}
                        aria-label={`${app.name} Privacy Policy`}
                        className="tap-target inline-flex items-center font-medium text-slate-500 hover:text-blue-600"
                      >
                        Privacy Policy
                      </Link>
                      <Link
                        href={app.legal.termsHref}
                        aria-label={`${app.name} Terms`}
                        className="tap-target inline-flex items-center justify-center font-medium text-slate-500 hover:text-blue-600"
                      >
                        Terms
                      </Link>
                    </>
                  )}
                  <EnquiryDialog
                    title={`App Support: ${app.name}`}
                    topic={`App support: ${app.name}`}
                    triggerClassName="tap-target inline-flex items-center gap-1.5 font-medium text-slate-500 hover:text-blue-600"
                  >
                    <LifeBuoy className="size-3.5" aria-hidden="true" />
                    App Support
                  </EnquiryDialog>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
