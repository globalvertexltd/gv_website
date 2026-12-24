import {
  Globe,
  Image as ImageIcon,
  LayoutDashboard,
  Plug,
  Shirt,
  ShoppingCart,
  Store,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { ProjectIcon } from "@/types";

const icons: Record<ProjectIcon, LucideIcon> = {
  globe: Globe,
  cart: ShoppingCart,
  dashboard: LayoutDashboard,
  trend: TrendingUp,
  plug: Plug,
  store: Store,
  image: ImageIcon,
  shirt: Shirt,
};

export function ProjectIconTile({ icon, gradient }: { icon: ProjectIcon; gradient: string }) {
  const Icon = icons[icon];
  return (
    <div
      className={cn(
        "flex size-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br text-white shadow-md",
        gradient,
      )}
    >
      <Icon className="size-7" aria-hidden="true" />
    </div>
  );
}
