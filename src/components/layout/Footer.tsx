import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { divisions } from "@/features/divisions/data";
import { legalLinks, site } from "@/lib/site";
import { CopyEmailButton } from "./CopyEmailButton";

const complianceBadges = ["UK GDPR", "EU GDPR", "US CCPA", "IN DPDPA"];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="safe-footer border-t border-slate-800/80 bg-obsidian text-slate-300">
      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 sm:pt-12 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-slate-800 pb-8 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand and company details */}
          <div className="space-y-4 md:col-span-2 lg:col-span-6">
            <div className="flex items-center gap-3">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md">
                <BrandMark className="size-5" detailed={false} />
              </div>
              <span className="font-display text-lg font-bold tracking-tight text-white">{site.name}</span>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-slate-400">
              Mobile apps, websites, SaaS products and online retail from a UK-registered company.
            </p>

            <dl className="space-y-1.5 text-sm text-slate-400">
              <div>
                <dt className="sr-only">Registration</dt>
                <dd>
                  Registered in {site.jurisdiction} &middot;{" "}
                  <span className="font-medium text-slate-200">Company No. {site.companyNumber}</span>
                </dd>
              </div>
              <div>
                <dt className="sr-only">Registered office</dt>
                <dd className="break-anywhere">{site.registeredOffice}</dd>
              </div>
              <div>
                <dt className="sr-only">Email</dt>
                <dd className="break-anywhere">
                  <a
                    href={`mailto:${site.email}`}
                    className="font-medium text-blue-400 underline-offset-2 hover:text-blue-300 hover:underline"
                  >
                    {site.email}
                  </a>
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap items-center gap-2">
              <CopyEmailButton email={site.email} />
              <a
                href={site.companiesHouseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tap-target inline-flex items-center gap-1.5 rounded-xl px-2 text-xs font-medium text-slate-300 transition-colors hover:text-white"
              >
                Companies House record
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Company links */}
          <nav aria-labelledby="footer-company" className="space-y-3 lg:col-span-3">
            <h2 id="footer-company" className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Company
            </h2>
            <ul className="space-y-1 text-sm">
              {divisions.map((d) => (
                <li key={d.id}>
                  <Link
                    href={d.href}
                    className="tap-target inline-flex items-center text-slate-300 transition-colors hover:text-white"
                  >
                    {d.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  className="tap-target inline-flex items-center text-slate-300 transition-colors hover:text-white"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          {/* Legal links */}
          <nav aria-labelledby="footer-legal" className="space-y-3 lg:col-span-3">
            <h2 id="footer-legal" className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Legal &amp; Compliance
            </h2>
            <ul className="space-y-1 text-sm">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="tap-target inline-flex items-center text-slate-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="flex flex-wrap gap-1.5 pt-2" aria-label="Compliance frameworks">
              {complianceBadges.map((badge) => (
                <li
                  key={badge}
                  className="rounded-md border border-slate-800 bg-slate-900 px-2.5 py-1 font-mono text-[11px] text-slate-400"
                >
                  {badge}
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 pt-5 text-center text-xs text-slate-400 sm:flex-row sm:text-left">
          <p>
            &copy; {year} {site.name}. All rights reserved.
          </p>
          <p className="font-mono text-[11px]">England &amp; Wales &middot; Global Digital Operations</p>
        </div>
      </div>
    </footer>
  );
}
