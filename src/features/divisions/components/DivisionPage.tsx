import { CtaBand } from "@/components/CtaBand";
import type { DivisionId } from "@/types";
import { getDivision, projects } from "../data";
import { DivisionHeader } from "./DivisionHeader";
import { NextDivision } from "./NextDivision";
import { ProcessSteps } from "./ProcessSteps";
import { ProjectGrid } from "./ProjectGrid";

/** Full page for the Websites, SaaS and Retail divisions. */
export function DivisionPage({ id, statusText }: { id: Exclude<DivisionId, "apps">; statusText: string }) {
  return (
    <div className="view-enter mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <DivisionHeader division={getDivision(id)} statusText={statusText} />
      <ProjectGrid projects={projects[id]} />
      {id === "websites" && <ProcessSteps />}
      <div className="mt-16">
        <CtaBand />
        <NextDivision current={id} />
      </div>
    </div>
  );
}
