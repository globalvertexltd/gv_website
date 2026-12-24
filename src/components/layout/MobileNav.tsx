"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Menu } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { legalLinks, navLinks, site } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Slide-over navigation for mobile and tablet (< lg). */
export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        className="tap-target inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 text-xs font-semibold text-obsidian shadow-sm hover:bg-slate-50 sm:text-sm lg:hidden"
        aria-label="Open navigation menu"
      >
        <Menu className="size-5" aria-hidden="true" />
        <span className="hidden sm:inline">Menu</span>
      </SheetTrigger>

      <SheetContent side="right" className="safe-drawer w-full max-w-xs gap-0 overflow-y-auto bg-white">
        <div className="flex items-center border-b border-slate-200 pb-4 pr-10">
          <SheetTitle className="font-display text-base font-bold text-obsidian">Navigation</SheetTitle>
          <SheetDescription className="sr-only">Site pages</SheetDescription>
        </div>

        <nav aria-label="Mobile navigation" className="mt-4 space-y-1.5">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "tap-target flex items-center justify-between rounded-xl px-4 text-sm font-semibold",
                  active ? "bg-slate-100 text-obsidian" : "text-slate-700 hover:bg-slate-100",
                )}
              >
                <span>{link.longLabel}</span>
                <ChevronRight className="size-4 text-slate-400" aria-hidden="true" />
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto space-y-3 border-t border-slate-200 pt-5">
          <nav aria-label="Legal" className="flex flex-wrap justify-center gap-x-4 text-xs font-medium">
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="tap-target inline-flex items-center text-slate-600 hover:text-obsidian"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <p className="break-anywhere text-center text-[11px] text-slate-500">
            {site.name} &middot; Company No. {site.companyNumber}
          </p>
        </div>
      </SheetContent>
    </Sheet>
  );
}
