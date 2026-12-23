import type { ReactNode } from "react";

export function Container({ narrow, className = "", children }: {
  narrow?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`mx-auto px-8 ${narrow ? "max-w-narrow" : "max-w-page"} ${className}`}>
      {children}
    </div>
  );
}

/** For the h1 of the inner pages. */
export const pageTitleStyle =
  "font-display text-[clamp(34px,4.4vw,52px)] leading-[1.1] font-bold tracking-[-1.2px]";

export function Eyebrow({ onViolet, children }: { onViolet?: boolean; children: ReactNode }) {
  return (
    <p
      className={`mb-3 text-[12px] font-semibold tracking-[1.5px] uppercase ${onViolet ? "text-cyan" : "text-teal"}`}
    >
      {children}
    </p>
  );
}

export function SectionTitle({ className = "mb-4", children }: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <h2
      className={`font-display text-[clamp(30px,3.4vw,42px)] leading-[1.1] font-semibold tracking-[-1px] ${className}`}
    >
      {children}
    </h2>
  );
}

export function ButtonLink({ href, variant = "primary", compact, children }: {
  href: string;
  variant?: "primary" | "secondary";
  compact?: boolean;
  children: ReactNode;
}) {
  const look =
    variant === "primary" ? "bg-violet text-on-violet" : "border border-lavender text-violet";
  return (
    <a
      href={href}
      className={`inline-flex items-center rounded-md px-[22px] text-[15px] font-semibold ${compact ? "min-h-11" : "min-h-12"} ${look}`}
    >
      {children}
    </a>
  );
}

export function CardLink({ href, className = "", children }: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a href={href} className={`font-semibold text-teal hover:text-violet ${className}`}>
      {children}
    </a>
  );
}

export function Wordmark({ onDark }: { onDark?: boolean }) {
  return (
    <span
      className={`font-display font-bold ${onDark ? "text-[20px] text-on-violet" : "text-[22px] tracking-[-0.5px] text-ink"}`}
    >
      level<span className={onDark ? "text-cyan" : "text-violet"}>Up</span>
    </span>
  );
}
