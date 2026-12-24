import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main" className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-start justify-center px-4 py-20 sm:px-6 lg:px-8">
        <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 font-mono text-xs font-semibold text-blue-700">
          404
        </span>
        <h1 className="fluid-h1 mt-4 font-display font-extrabold text-obsidian">Page not found</h1>
        <p className="mt-3 text-base text-slate-600">The page you are looking for does not exist or has moved.</p>
        <Link
          href="/"
          className="tap-cta mt-8 inline-flex items-center justify-center rounded-xl bg-obsidian px-6 text-sm font-semibold text-white transition-colors hover:bg-blue-600"
        >
          Back to home
        </Link>
      </main>
      <Footer />
    </>
  );
}
