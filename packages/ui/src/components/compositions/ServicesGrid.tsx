import type { ServicesSection } from "@project-w/types";
import { Eyebrow } from "../primitives/Eyebrow";
import { SectionShell } from "../primitives/SectionShell";

export function ServicesGrid({ section }: { section: ServicesSection }) {
  return (
    <SectionShell>
      <div className="space-y-10">
        <div className="space-y-4">
          <Eyebrow>{section.eyebrow}</Eyebrow>
          <h2 className="max-w-4xl text-3xl leading-tight text-[color:var(--color-foreground)] md:text-5xl">{section.title}</h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {section.items.map((item) => (
            <article key={item.title} className="rounded-[2rem] border border-[color:var(--color-border)] bg-white/[0.04] p-7">
              <h3 className="text-2xl text-[color:var(--color-foreground)]">{item.title}</h3>
              <p className="mt-4 text-base leading-7 text-[color:var(--color-foreground-muted)]">{item.description}</p>
              <ul className="mt-6 space-y-3 text-sm uppercase tracking-[0.16em] text-[color:var(--color-accent)]">
                {item.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
