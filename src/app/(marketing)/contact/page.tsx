import type { Metadata } from "next";
import Link from "next/link";
import { Building2, ExternalLink, Mail, ShieldCheck } from "lucide-react";
import { CopyEmailButton } from "@/components/layout/CopyEmailButton";
import { ContactForm } from "@/features/contact/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Global Vertex Ltd about website development, SaaS products, mobile apps or online retail orders.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="view-enter mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="max-w-3xl">
        <h1 className="fluid-h1 font-display font-extrabold text-obsidian">Contact Us</h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
          Tell us about a website or software project, ask about our products, or get help with an order.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <section
          aria-label="Enquiry form"
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7"
        >
          <ContactForm />
        </section>

        <aside className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-obsidian">
              <Mail className="size-4 text-blue-600" aria-hidden="true" />
              Email
            </h2>
            <p className="break-anywhere mt-2 text-sm font-medium text-slate-700">{site.email}</p>
            <div className="mt-3">
              <CopyEmailButton email={site.email} variant="light" />
            </div>
          </div>
          <section
            id="company-details"
            aria-labelledby="company-details-title"
            className="scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <h2
              id="company-details-title"
              className="flex items-center gap-2 font-display text-base font-bold text-obsidian"
            >
              <Building2 className="size-4 text-blue-600" aria-hidden="true" />
              Company Details
            </h2>
            <dl className="mt-3 space-y-2.5 text-sm">
              <div>
                <dt className="text-xs font-semibold tracking-wider text-slate-500 uppercase">Registered name</dt>
                <dd className="text-slate-800">{site.name}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-wider text-slate-500 uppercase">Company number</dt>
                <dd className="text-slate-800">
                  {site.companyNumber} &middot; Registered in {site.jurisdiction}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-wider text-slate-500 uppercase">Registered office</dt>
                <dd className="text-slate-800">{site.registeredOffice}</dd>
              </div>
            </dl>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={site.companiesHouseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tap-target inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
              >
                <ShieldCheck className="size-3.5" aria-hidden="true" />
                View on Companies House
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
              <Link
                href="/privacy"
                className="tap-target inline-flex items-center rounded-xl bg-slate-100 px-3.5 text-xs font-semibold text-obsidian hover:bg-slate-200"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="tap-target inline-flex items-center rounded-xl bg-slate-100 px-3.5 text-xs font-semibold text-obsidian hover:bg-slate-200"
              >
                Terms
              </Link>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
