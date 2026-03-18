import Link from "next/link";
import type { ProjectsSection } from "@project-w/types";
import { Eyebrow } from "../primitives/Eyebrow";
import { SectionShell } from "../primitives/SectionShell";

export function ProjectsGrid({ section }: { section: ProjectsSection }) {
  return (
    <SectionShell>
      <div className="space-y-10">
        <div className="space-y-4">
          <Eyebrow>{section.eyebrow}</Eyebrow>
          <h2 className="max-w-4xl text-3xl leading-tight text-[color:var(--color-foreground)] md:text-5xl">{section.title}</h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {section.items.map((project) => (
            <Link key={project.slug} href={`/portfolio/${project.slug}`} className="rounded-[2rem] border border-[color:var(--color-border)] bg-white/[0.03] p-7 transition duration-300 hover:border-[color:var(--color-accent)] hover:bg-white/[0.06]">
              <p className="text-xs uppercase tracking-[0.28em] text-[color:var(--color-accent)]">{project.category}</p>
              <h3 className="mt-5 text-2xl text-[color:var(--color-foreground)]">{project.title}</h3>
              <p className="mt-4 text-base leading-7 text-[color:var(--color-foreground-muted)]">{project.summary}</p>
              <p className="mt-8 text-sm uppercase tracking-[0.18em] text-[color:var(--color-foreground)]">{project.outcome}</p>
            </Link>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
