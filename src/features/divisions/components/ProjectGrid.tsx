import { MessageSquare } from "lucide-react";
import { StatusBadge } from "@/components/StatusBadge";
import { EnquiryDialog } from "@/features/contact/components/EnquiryDialog";
import { EarlyAccessDialog } from "@/features/early-access/components/EarlyAccessDialog";
import type { Project } from "@/types";
import { ProjectIconTile } from "./ProjectIconTile";

/** Cards for websites, SaaS products and retail lines, each marked "In Progress". */
export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <ul className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <li
          key={project.id}
          className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
        >
          <div>
            <div className="flex items-start justify-between gap-3">
              <ProjectIconTile icon={project.icon} gradient={project.gradient} />
              <StatusBadge label={project.status} />
            </div>

            <div className="mt-5">
              <p className="font-mono text-xs text-slate-500">{project.kind}</p>
              <h2 className="mt-1 font-display text-xl font-bold text-obsidian">{project.name}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{project.description}</p>

              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Highlights">
                {project.highlights.map((h) => (
                  <li
                    key={h}
                    className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-600"
                  >
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 border-t border-slate-100 pt-5">
            {project.cta === "notify" ? (
              <EarlyAccessDialog appName={project.name} isMobileApp={false} />
            ) : (
              <EnquiryDialog
                title={`Enquire: ${project.name}`}
                topic={`Project enquiry: ${project.name}`}
                triggerClassName="tap-cta flex w-full items-center justify-center gap-2 rounded-xl bg-obsidian px-4 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-blue-600 sm:text-sm"
              >
                <MessageSquare className="size-4 shrink-0 text-emerald-400" aria-hidden="true" />
                <span>Enquire About a Project</span>
              </EnquiryDialog>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
