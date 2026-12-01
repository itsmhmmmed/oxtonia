import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Page column shared by every section. The neon trace line sits in its left padding:
 * at 1.5rem (md: 3rem) from the column edge; content starts at 3.5rem (md: 7rem).
 * Wider for more dramatic edgy feel.
 */
export const COLUMN = "relative mx-auto w-full max-w-7xl pl-14 pr-6 md:pl-28 md:pr-14";

/** The vertical NEON GREEN line that runs down the whole page - EDGY UPGRADE */
export function TraceLine() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="relative mx-auto h-full max-w-7xl">
        <span className="absolute inset-y-0 left-6 w-px -translate-x-1/2 bg-trace md:left-12" />
        {/* Neon glow layer */}
        <span className="absolute inset-y-0 left-6 w-[3px] -translate-x-1/2 bg-trace/30 blur-xl md:left-12" />
      </div>
    </div>
  );
}

/** A node on the trace line - larger, edgier, with neon glow */
export function TraceMark({ label, filled }: { label: string; filled?: boolean }) {
  return (
    <div className="relative flex items-center">
      <span
        aria-hidden
        className={cn(
          "absolute top-1/2 -left-9 h-[12px] w-[12px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-trace md:-left-16 transition-all duration-300",
          filled
            ? "bg-trace shadow-[0_0_12px_var(--trace)] scale-110"
            : "bg-background shadow-[0_0_8px_var(--trace)/30] hover:scale-125 hover:shadow-[0_0_16px_var(--trace)/50]"
        )}
      />
      <span className="text-sm font-medium text-muted-foreground tracking-wide uppercase">{label}</span>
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
      className={cn("section-space-lg", className)}
    >
      <TraceLine />
      <div className={COLUMN}>
        <TraceMark label={label} />
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}

export function Heading({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h2
      className={cn(
        "max-w-5xl text-[2.8rem] leading-[0.95] tracking-tight font-bold text-foreground md:text-[4.2rem] lg:text-[5rem]",
        className,
      )}
    >
      {children}
    </h2>
  );
}
