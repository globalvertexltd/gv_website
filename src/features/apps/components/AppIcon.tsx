import type { MobileApp } from "@/types";

const common = {
  className: "size-7",
  viewBox: "0 0 28 28",
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function AppIcon({ icon }: { icon: MobileApp["icon"] }) {
  switch (icon) {
    case "star":
      return (
        <svg {...common} strokeWidth="2">
          <path d="M14 2L17.2 10.8L26 14L17.2 17.2L14 26L10.8 17.2L2 14L10.8 10.8L14 2Z" />
          <circle cx="14" cy="14" r="2.6" fill="currentColor" />
        </svg>
      );
    case "pulse":
      return (
        <svg {...common} strokeWidth="2.1">
          <path d="M3 16H7.5L11 8L15 20L18.5 12L21 16H25" />
          <path d="M14 3L24 9V19L14 25L4 19V9L14 3Z" opacity="0.35" />
        </svg>
      );
    case "chat":
      return (
        <svg {...common} strokeWidth="2">
          <path d="M5 6.5C5 5.12 6.12 4 7.5 4H20.5C21.88 4 23 5.12 23 6.5V17.5C23 18.88 21.88 20 20.5 20H11L6 24V20H7.5C6.12 20 5 18.88 5 17.5V6.5Z" />
          <path d="M10 12V12.01M14 9.5V14.5M18 11V13" />
        </svg>
      );
  }
}
