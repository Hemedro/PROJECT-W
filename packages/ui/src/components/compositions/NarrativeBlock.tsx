import type { NarrativeSection } from "@project-w/types";
import { Eyebrow } from "../primitives/Eyebrow";
import { SectionShell } from "../primitives/SectionShell";

export function NarrativeBlock({ section }: { section: NarrativeSection }) {
  return (
    <SectionShell>
      <div className="grid gap-8 lg:grid-cols-[0.6fr_1.4fr]">
        <Eyebrow>{section.eyebrow}</Eyebrow>
        <div className="space-y-6">
          <h2 className="text-3xl leading-tight text-[color:var(--color-foreground)] md:text-5xl">{section.title}</h2>
          <p className="max-w-3xl text-lg leading-8 text-[color:var(--color-foreground-muted)]">{section.body}</p>
          {section.points?.length ? (
            <ul className="grid gap-3 text-sm uppercase tracking-[0.16em] text-[color:var(--color-foreground)] md:grid-cols-3">
              {section.points.map((point) => <li key={point} className="rounded-[1.5rem] border border-[color:var(--color-border)] bg-white/5 px-4 py-5">{point}</li>)}
            </ul>
          ) : null}
        </div>
      </div>
    </SectionShell>
  );
}
