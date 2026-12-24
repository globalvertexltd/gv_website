"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Desktop pill navigation; highlights the current page. */
export function NavLinks() {
  const pathname = usePathname();

  return navLinks.map((link) => {
    const active = pathname === link.href;
    return (
      <Link
        key={link.href}
        href={link.href}
        aria-current={active ? "page" : undefined}
        className={cn(
          "tap-target inline-flex items-center rounded-full px-4 text-sm transition-all",
          active
            ? "bg-white font-semibold text-obsidian shadow-sm ring-1 ring-slate-200/80"
            : "font-medium text-slate-600 hover:text-obsidian",
        )}
      >
        {link.label}
      </Link>
    );
  });
}
