import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** The shared 1120px page column, with the trace aligned in its left padding. */
export const COLUMN = "relative mx-auto w-full max-w-[70rem] pl-12 pr-5 md:pl-24 md:pr-10";

export function Column({ children, className, ...props }: { children: ReactNode; className?: string } & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn(COLUMN, className)} {...props}>
      {children}
    </div>
  );
}

export function TraceLine() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="relative mx-auto h-full max-w-[70rem]">
        <span className="absolute inset-y-0 left-5 w-px -translate-x-1/2 bg-trace/60 md:left-10" />
      </div>
    </div>
  );
}

export function TraceMark({ label, filled }: { label: string; filled?: boolean }) {
  return (
    <div className="relative flex items-center">
      <span
        aria-hidden
        className={cn(
          "absolute top-1/2 -left-7 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-trace md:-left-14",
          filled ? "bg-trace" : "bg-background",
        )}
      />
      <span className="text-[13px] leading-5 text-subtle">{label}</span>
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
      className={cn("py-16 md:py-24", className)}
    >
      <div className={COLUMN}>
        <TraceMark label={label} />
        <div className="mt-6">{children}</div>
      </div>
    </section>
  );
}

export function Heading({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h2
      className={cn(
        "max-w-4xl break-words text-[2.25rem] leading-[1.05] tracking-[-1.5px] text-foreground md:text-[3rem] md:tracking-[-2px]",
        className,
      )}
    >
      {children}
    </h2>
  );
}
