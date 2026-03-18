import Link from "next/link";
import { navigation } from "@project-w/lib";
import { Container } from "../primitives/Container";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 py-12">
      <Container className="grid gap-8 md:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.35em] text-[color:var(--color-accent)]">Project W</p>
          <p className="max-w-xl text-base leading-7 text-[color:var(--color-foreground-muted)]">
            Premium web development for ambitious brands that need digital experiences with credibility, restraint, and technical depth.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm uppercase tracking-[0.16em] text-[color:var(--color-foreground-muted)] transition hover:text-[color:var(--color-foreground)]">
              {item.label}
            </Link>
          ))}
        </div>
      </Container>
    </footer>
  );
}
