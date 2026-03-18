import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Container } from "./Container";

type SectionShellProps = {
  children: ReactNode;
  className?: string;
};

export function SectionShell({ children, className }: SectionShellProps) {
  return (
    <section className={cn("relative py-16 md:py-24", className)}>
      <Container>{children}</Container>
    </section>
  );
}
