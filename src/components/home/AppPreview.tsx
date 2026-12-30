import { StatusBadge } from "@/components/StatusBadge";
import { AppIcon } from "@/features/apps/components/AppIcon";
import { apps } from "@/features/apps/data";

/**
 * Minimal phone mockup of the Number Ninjas app for the hero.
 * Pure HTML/CSS, so it stays sharp and needs no image files.
 */
export function AppPreview() {
  const app = apps.find((a) => a.id === "number-ninjas") ?? apps[0];
  const answers = [54, 56, 48, 63];

  return (
    <figure className="relative mx-auto w-[260px] xl:w-[280px]" aria-label={`Preview of the ${app.name} app`}>
      {/* Soft glow behind the phone */}
      <div
        className="absolute -inset-10 -z-10 rounded-full bg-linear-to-br from-amber-200/50 via-blue-200/40 to-indigo-200/40 blur-3xl"
        aria-hidden="true"
      />

      {/* Phone frame */}
      <div className="rounded-[2.75rem] bg-obsidian p-2.5 shadow-2xl ring-1 ring-slate-900/20" aria-hidden="true">
        <div className="overflow-hidden rounded-[2.25rem] bg-white">
          {/* Status bar + notch */}
          <div className="relative flex items-center justify-between px-6 pt-3 pb-2 text-[10px] font-semibold text-slate-800">
            <span>9:41</span>
            <span className="absolute top-2 left-1/2 h-5 w-20 -translate-x-1/2 rounded-full bg-obsidian" />
            <span className="flex items-center gap-1">
              <span className="h-2 w-3 rounded-sm border border-slate-700" />
            </span>
          </div>

          {/* App header */}
          <div className="flex items-center gap-2.5 px-5 pt-2">
            <div
              className={`flex size-9 items-center justify-center rounded-xl bg-linear-to-br text-white shadow ${app.gradient} [&_svg]:size-5`}
            >
              <AppIcon icon={app.icon} />
            </div>
            <div>
              <p className="font-display text-sm leading-tight font-bold text-obsidian">{app.name}</p>
              <p className="text-[10px] text-slate-500">Daily Challenge &middot; Level 3</p>
            </div>
          </div>

          {/* Progress */}
          <div className="mt-4 px-5">
            <div className="flex justify-between text-[10px] font-medium text-slate-500">
              <span>Question 7 of 10</span>
              <span className="text-amber-600">Streak 5</span>
            </div>
            <div className="mt-1.5 h-1.5 rounded-full bg-slate-100">
              <div className="h-full w-[70%] rounded-full bg-linear-to-r from-amber-500 to-orange-500" />
            </div>
          </div>

          {/* Question card */}
          <div className="mx-5 mt-5 rounded-2xl bg-linear-to-br from-amber-500 to-orange-600 p-5 text-center text-white shadow-md">
            <p className="text-[10px] font-semibold tracking-widest uppercase opacity-80">Solve</p>
            <p className="mt-1 font-display text-4xl font-extrabold tracking-tight">7 &times; 8</p>
            <p className="mt-2 text-[10px] opacity-80">00:04 left</p>
          </div>

          {/* Answers */}
          <div className="grid grid-cols-2 gap-2.5 px-5 pt-4 pb-6">
            {answers.map((n) => (
              <div
                key={n}
                className={
                  n === 56
                    ? "rounded-xl border-2 border-emerald-500 bg-emerald-50 py-3 text-center font-display text-lg font-bold text-emerald-700"
                    : "rounded-xl border border-slate-200 bg-slate-50 py-3 text-center font-display text-lg font-bold text-slate-700"
                }
              >
                {n}
              </div>
            ))}
          </div>

          {/* Home indicator */}
          <div className="flex justify-center pb-2">
            <span className="h-1 w-24 rounded-full bg-slate-300" />
          </div>
        </div>
      </div>

      <figcaption className="mt-5 flex items-center justify-center gap-2 text-xs font-medium text-slate-600">
        <span>{app.name} preview</span>
        <StatusBadge label={app.status} />
      </figcaption>
    </figure>
  );
}
