const steps = [
  { title: "Discover", text: "A short call or email to understand your goals, audience and budget." },
  { title: "Design", text: "Page structure and visual design, agreed with you before any build starts." },
  { title: "Build", text: "Mobile-first, accessible, SEO-ready development with regular previews." },
  { title: "Launch", text: "Hosting, domain and analytics set up, plus a handover so you can update content." },
];

/** "How we work" strip for the Website Development page. */
export function ProcessSteps() {
  return (
    <section aria-labelledby="process-title" className="mt-16">
      <span className="font-mono text-xs font-semibold tracking-wider text-blue-600 uppercase">How we work</span>
      <h2 id="process-title" className="fluid-h2 mt-2 font-display font-bold text-obsidian">
        From first message to launch in four steps.
      </h2>
      <ol className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <li key={step.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <span className="flex size-9 items-center justify-center rounded-full bg-blue-50 font-mono text-sm font-bold text-blue-700">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-4 font-display text-base font-bold text-obsidian">{step.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
