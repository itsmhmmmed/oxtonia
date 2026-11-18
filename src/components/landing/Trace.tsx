import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Page column shared by every section. The amber trace line sits in its left padding:
 * at 1.25rem (md: 2.5rem) from the column edge; content starts at 3rem (md: 6rem).
 */
export const COLUMN = "relative mx-auto w-full max-w-7xl pl-12 pr-5 md:pl-24 md:pr-10";

/** The vertical amber line that runs down the whole page. */
export function TraceLine() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="relative mx-auto h-full max-w-7xl">
        <span className="absolute inset-y-0 left-5 w-px -translate-x-1/2 bg-trace md:left-10" />
      </div>
    </div>
  );
}

/** A node on the trace line, placed at the start of a section, with its plain label. */
export function TraceMark({ label, filled }: { label: string; filled?: boolean }) {
  return (
    <div className="relative flex items-center">
      <span
        aria-hidden
        className={cn(
          "absolute top-1/2 -left-7 h-[9px] w-[9px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-trace md:-left-14",
          filled ? "bg-trace" : "bg-background",
        )}
      />
      <span className="text-sm text-muted-foreground">{label}</span>
    </div>
  );
}

export function Section({
  id,
  label,
  children,
  className,
}: {
  id?: string;
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      aria-label={id ? undefined : label}
      className={cn("py-24 md:py-36", className)}
    >
      <div className={COLUMN}>
        <TraceMark label={label} />
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}

export function Heading({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h2
      className={cn(
        "max-w-4xl text-[2.25rem] leading-[1.05] text-foreground md:text-[3.4rem]",
        className,
      )}
    >
      {children}
    </h2>
  );
}
