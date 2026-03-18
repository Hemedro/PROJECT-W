import type { ContactSection } from "@project-w/types";
import { Eyebrow, SectionShell } from "@project-w/ui";
import { ContactForm } from "./ContactForm";

export function ContactPanel({ section }: { section: ContactSection }) {
  return (
    <SectionShell>
      <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
        <div className="space-y-5">
          <Eyebrow>{section.eyebrow}</Eyebrow>
          <h2 className="text-3xl leading-tight text-[color:var(--color-foreground)] md:text-5xl">{section.title}</h2>
          <p className="text-lg leading-8 text-[color:var(--color-foreground-muted)]">{section.description}</p>
          <ul className="space-y-3 text-sm uppercase tracking-[0.16em] text-[color:var(--color-accent)]">
            {section.idealFor.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
        <ContactForm />
      </div>
    </SectionShell>
  );
}
