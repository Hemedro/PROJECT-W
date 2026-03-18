import type { HeroSection } from "@project-w/types";
import { Button } from "../primitives/Button";
import { Eyebrow } from "../primitives/Eyebrow";
import { SectionShell } from "../primitives/SectionShell";

export function PageHero({ section }: { section: HeroSection }) {
  return (
    <SectionShell className="overflow-hidden pt-24 md:pt-32">
      <div className="absolute inset-x-0 top-0 h-[32rem] bg-[radial-gradient(circle_at_top,rgba(198,168,106,0.16),transparent_55%)]" />
      <div className="relative grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
        <div className="space-y-6">
          <Eyebrow>{section.eyebrow}</Eyebrow>
          <h1 className="max-w-5xl text-5xl leading-[0.94] text-[color:var(--color-foreground)] md:text-7xl">{section.title}</h1>
          <p className="max-w-2xl text-lg leading-8 text-[color:var(--color-foreground-muted)] md:text-xl">{section.description}</p>
          <div className="flex flex-wrap gap-4">
            <Button href={section.primaryCta.href} variant={section.primaryCta.variant}>{section.primaryCta.label}</Button>
            {section.secondaryCta ? <Button href={section.secondaryCta.href} variant={section.secondaryCta.variant}>{section.secondaryCta.label}</Button> : null}
          </div>
        </div>
        <ul className="grid gap-4 rounded-[2rem] border border-[color:var(--color-border)] bg-white/5 p-6 backdrop-blur">
          {section.highlights.map((highlight) => (
            <li key={highlight} className="border-b border-[color:var(--color-border)] pb-4 text-sm uppercase tracking-[0.18em] text-[color:var(--color-foreground-muted)] last:border-b-0 last:pb-0">
              {highlight}
            </li>
          ))}
        </ul>
      </div>
    </SectionShell>
  );
}
