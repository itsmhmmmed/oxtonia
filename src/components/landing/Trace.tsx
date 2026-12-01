import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Page column shared by every section. The trace line sits in its left padding:
 * at 1.5rem (md: 2.5rem) from the column edge; content starts at 3rem (md: 6rem).
 * Max content width 1120px.
 */
export const COLUMN = "relative mx-auto w-full max-w-[1120px] pl-6 pr-4 md:pl-16 md:pr-4";

/** The vertical trace line that runs down the whole page. */
export function TraceLine() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="relative mx-auto h-full max-w-[1120px]">
        <span className="absolute inset-y-0 left-3 w-px -translate-x-1/2 trace-line md:left-8" />
      </div>
    </div>
  );
}

export function TraceMark({ label, filled }: { label: string; filled?: boolean }) {
  return (
    <div className="relative flex items-start gap-3">
      <span
        aria-hidden
        className={cn(
          "absolute top-1/2 -left-4 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border border-trace md:-left-10",
          filled ? "bg-trace" : "bg-background",
        )}
      />
      <span className="text-sm font-medium text-muted-foreground">{label}</span>
    </div>
  );
}

export function Section({
  id,
  label,
  children,
}: {
  id?: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="section-space">
      <TraceLine />
      <div className={cn(COLUMN, "relative")}>
        {children}
        <TraceMark label={label} />
      </div>
    </section>
  );
}

export function Heading({ children }: { children: ReactNode }) {
  return (
    <h2
      className={cn(
        "font-display text-48px leading-none tracking-[-0.02em] md:text-48px md:leading-none",
      )}
    >
      {children}
    </h2>
  );
}