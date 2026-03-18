import type { CtaSection } from "@project-w/types";
import { Button } from "../primitives/Button";
import { Eyebrow } from "../primitives/Eyebrow";
import { SectionShell } from "../primitives/SectionShell";

export function CallToAction({ section }: { section: CtaSection }) {
  return (
    <SectionShell>
      <div className="rounded-[2rem] border border-[color:var(--color-border)] bg-[linear-gradient(135deg,rgba(198,168,106,0.16),rgba(255,255,255,0.04))] p-8 md:p-12">
        <div className="max-w-3xl space-y-5">
          <Eyebrow>{section.eyebrow}</Eyebrow>
          <h2 className="text-3xl leading-tight text-[color:var(--color-foreground)] md:text-5xl">{section.title}</h2>
          <p className="text-lg leading-8 text-[color:var(--color-foreground-muted)]">{section.description}</p>
          <div className="flex flex-wrap gap-4">
            <Button href={section.primaryCta.href} variant={section.primaryCta.variant}>{section.primaryCta.label}</Button>
            {section.secondaryCta ? <Button href={section.secondaryCta.href} variant={section.secondaryCta.variant}>{section.secondaryCta.label}</Button> : null}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
