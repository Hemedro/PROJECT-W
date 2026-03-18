import type { FaqSection } from "@project-w/types";
import { Eyebrow } from "../primitives/Eyebrow";
import { SectionShell } from "../primitives/SectionShell";

export function FaqList({ section }: { section: FaqSection }) {
  return (
    <SectionShell>
      <div className="space-y-10">
        <div className="space-y-4">
          <Eyebrow>{section.eyebrow}</Eyebrow>
          <h2 className="max-w-4xl text-3xl leading-tight text-[color:var(--color-foreground)] md:text-5xl">{section.title}</h2>
        </div>
        <div className="grid gap-4">
          {section.items.map((item) => (
            <article key={item.question} className="rounded-[1.75rem] border border-[color:var(--color-border)] bg-white/[0.03] p-6">
              <h3 className="text-lg text-[color:var(--color-foreground)]">{item.question}</h3>
              <p className="mt-3 text-base leading-7 text-[color:var(--color-foreground-muted)]">{item.answer}</p>
            </article>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
