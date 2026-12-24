import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";
import { site } from "@/lib/site";
import { MobileNav } from "./MobileNav";
import { NavLinks } from "./NavLinks";

export function Navbar() {
  return (
    <header className="glass-header safe-header sticky top-0 z-40 border-b border-slate-200/80">
      <a
        href="#main"
        className="sr-only rounded-lg bg-obsidian px-4 py-2 text-sm font-semibold text-white focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50"
      >
        Skip to content
      </a>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-3 md:h-20">
          <Link href="/" className="tap-target group flex shrink-0 items-center gap-2.5 sm:gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-obsidian text-white shadow-sm ring-1 ring-slate-900/10 transition-colors group-hover:bg-blue-600">
              <BrandMark />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-base leading-none font-bold tracking-tight text-obsidian sm:text-[17px]">
                {site.name}
              </span>
              <span className="mt-1 text-[11px] font-medium tracking-wide text-slate-500">{site.tagline}</span>
            </div>
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 rounded-full border border-slate-200/80 bg-slate-100/90 p-1 lg:flex"
          >
            <NavLinks />
          </nav>

          <MobileNav />
        </div>
      </div>
    </header>
  );
}
