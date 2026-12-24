"use client";

import { Copy } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export function CopyEmailButton({ email, variant = "dark" }: { email: string; variant?: "dark" | "light" }) {
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      toast.success("Corporate email copied to clipboard");
    } catch {
      toast.warning("Unable to copy automatically");
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={cn(
        "tap-target inline-flex items-center gap-1.5 rounded-xl border px-3 text-xs font-medium transition-colors",
        variant === "dark"
          ? "border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700"
          : "border-slate-300 bg-white text-obsidian hover:bg-slate-50",
      )}
    >
      <Copy className="size-3.5 shrink-0" aria-hidden="true" />
      <span>Copy Email</span>
    </button>
  );
}
