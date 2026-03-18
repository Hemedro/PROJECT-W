import { notFound } from "next/navigation";
import { buildMetadata, getPortfolioEntry, portfolioEntries } from "@project-w/lib";
import { Button, Container, SectionShell } from "@project-w/ui";

type PortfolioDetailProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return portfolioEntries.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: PortfolioDetailProps) {
  const { slug } = await params;
  const entry = getPortfolioEntry(slug);

  if (!entry) {
    return {};
  }

  return buildMetadata({
    title: `${entry.title} | Project W`,
    description: entry.summary,
    path: `/portfolio/${entry.slug}`
  });
}

export default async function PortfolioDetailPage({ params }: PortfolioDetailProps) {
  const { slug } = await params;
  const entry = getPortfolioEntry(slug);

  if (!entry) {
    notFound();
  }

  return (
    <SectionShell className="pt-24 md:pt-32">
      <Container className="space-y-12">
        <div className="space-y-5">
          <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--color-accent)]">{entry.category}</p>
          <h1 className="max-w-4xl text-5xl leading-[0.95] text-[color:var(--color-foreground)] md:text-7xl">{entry.title}</h1>
          <p className="max-w-3xl text-lg leading-8 text-[color:var(--color-foreground-muted)]">{entry.summary}</p>
        </div>
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-[2rem] border border-[color:var(--color-border)] bg-white/[0.04] p-7">
            <p className="text-xs uppercase tracking-[0.24em] text-[color:var(--color-accent)]">Project Snapshot</p>
            <dl className="mt-6 grid gap-6">
              <div>
                <dt className="text-xs uppercase tracking-[0.2em] text-[color:var(--color-foreground-muted)]">Client Type</dt>
                <dd className="mt-2 text-lg text-[color:var(--color-foreground)]">{entry.clientType}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.2em] text-[color:var(--color-foreground-muted)]">Services</dt>
                <dd className="mt-2 text-lg text-[color:var(--color-foreground)]">{entry.services.join(" / ")}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.2em] text-[color:var(--color-foreground-muted)]">Outcome</dt>
                <dd className="mt-2 text-lg text-[color:var(--color-foreground)]">{entry.outcome}</dd>
              </div>
            </dl>
          </div>
          <div className="rounded-[2rem] border border-[color:var(--color-border)] bg-white/[0.03] p-7 md:p-10">
            <p className="text-xs uppercase tracking-[0.24em] text-[color:var(--color-accent)]">Future Case Study Slot</p>
            <h2 className="mt-5 text-3xl text-[color:var(--color-foreground)] md:text-4xl">This route is ready for full case-study expansion.</h2>
            <p className="mt-5 text-lg leading-8 text-[color:var(--color-foreground-muted)]">
              The architecture is already prepared for richer storytelling modules, media galleries, structured outcomes, and SEO-ready detail pages as portfolio depth grows.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/contact" variant="primary">Discuss A Similar Project</Button>
              <Button href="/portfolio" variant="secondary">Back To Portfolio</Button>
            </div>
          </div>
        </div>
      </Container>
    </SectionShell>
  );
}
