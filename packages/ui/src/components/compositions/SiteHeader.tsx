import Link from "next/link";
import { navigation } from "@project-w/lib";
import { Button } from "../primitives/Button";
import { Container } from "../primitives/Container";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[color:var(--color-background)]/75 backdrop-blur-xl">
      <Container className="flex items-center justify-between gap-6 py-4">
        <Link href="/" className="text-lg uppercase tracking-[0.35em] text-[color:var(--color-foreground)]">Project W</Link>
        <nav className="hidden items-center gap-6 lg:flex">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm uppercase tracking-[0.16em] text-[color:var(--color-foreground-muted)] transition hover:text-[color:var(--color-foreground)]">
              {item.label}
            </Link>
          ))}
        </nav>
        <Button href="/contact" variant="primary">Start Your Project</Button>
      </Container>
    </header>
  );
}
