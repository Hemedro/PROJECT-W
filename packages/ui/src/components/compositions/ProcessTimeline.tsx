import type { ProcessSection } from "@project-w/types";
import { Eyebrow } from "../primitives/Eyebrow";
import { SectionShell } from "../primitives/SectionShell";

export function ProcessTimeline({ section }: { section: ProcessSection }) {
  return (
    <SectionShell>
      <div className="space-y-10">
        <div className="space-y-4">
          <Eyebrow>{section.eyebrow}</Eyebrow>
          <h2 className="max-w-4xl text-3xl leading-tight text-[color:var(--color-foreground)] md:text-5xl">{section.title}</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {section.steps.map((step, index) => (
            <article key={step.title} className="rounded-[2rem] border border-[color:var(--color-border)] bg-white/[0.03] p-7">
              <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--color-accent)]">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-4 text-2xl text-[color:var(--color-foreground)]">{step.title}</h3>
              <p className="mt-4 text-base leading-7 text-[color:var(--color-foreground-muted)]">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
