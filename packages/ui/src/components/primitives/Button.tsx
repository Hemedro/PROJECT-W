import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "tertiary";
  className?: string;
};

export function Button({ href, children, variant = "primary", className }: ButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center rounded-full border px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] transition duration-300",
        variant === "primary" &&
          "border-[color:var(--color-accent)] bg-[color:var(--color-accent)] text-[color:var(--color-background)] hover:bg-[color:var(--color-accent-strong)]",
        variant === "secondary" &&
          "border-[color:var(--color-border)] bg-white/5 text-[color:var(--color-foreground)] hover:border-[color:var(--color-accent)] hover:bg-white/10",
        variant === "tertiary" && "border-transparent px-0 text-[color:var(--color-foreground)] hover:text-[color:var(--color-accent)]",
        className
      )}
    >
      {children}
    </Link>
  );
}
