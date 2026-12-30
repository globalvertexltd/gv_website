import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { AppsGrid } from "@/features/apps/components/AppsGrid";
import { apps } from "@/features/apps/data";
import { DivisionHeader } from "@/features/divisions/components/DivisionHeader";
import { NextDivision } from "@/features/divisions/components/NextDivision";
import { getDivision } from "@/features/divisions/data";

export const metadata: Metadata = {
  title: "Mobile Apps",
  description:
    "iOS and Android apps by Global Vertex Ltd: the RemindMe reminder app for Android, with Number Ninjas, FitVertex and Talk Vertex in progress.",
  alternates: { canonical: "/apps" },
};

export default function AppsPage() {
  return (
    <div className="view-enter mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <DivisionHeader division={getDivision("apps")} statusText="RemindMe Completed · More Apps In Progress" />
      <AppsGrid apps={apps} />
      <div className="mt-16">
        <CtaBand
          title="Want an app built for your business?"
          text="We design and build privacy-conscious iOS and Android apps. Tell us your idea and we'll reply by email."
        />
        <NextDivision current="apps" />
      </div>
    </div>
  );
}
