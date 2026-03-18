import type { MetricsSection } from "@project-w/types";
import { SectionShell } from "../primitives/SectionShell";

export function MetricStrip({ section }: { section: MetricsSection }) {
  return (
    <SectionShell className="pt-0">
      <div className="grid gap-px overflow-hidden rounded-[2rem] border border-[color:var(--color-border)] bg-[color:var(--color-border)] md:grid-cols-3">
        {section.items.map((item) => (
          <div key={item.label} className="bg-[color:var(--color-background-elevated)] p-8">
            <div className="text-3xl text-[color:var(--color-foreground)] md:text-4xl">{item.value}</div>
            <p className="mt-3 text-sm uppercase tracking-[0.18em] text-[color:var(--color-foreground-muted)]">{item.label}</p>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
