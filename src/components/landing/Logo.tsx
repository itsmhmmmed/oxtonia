import { cn } from "@/lib/utils";

/** Placeholder wordmark until the official OXTONIA logo is supplied. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg viewBox="0 0 32 32" aria-hidden className="h-7 w-7">
        <circle
          cx="16"
          cy="16"
          r="13"
          fill="none"
          className="stroke-cyan"
          strokeOpacity="0.5"
          strokeWidth="1.2"
        />
        <ellipse
          cx="16"
          cy="16"
          rx="13"
          ry="5.5"
          fill="none"
          className="stroke-cyan"
          strokeOpacity="0.35"
          strokeWidth="1"
        />
        <ellipse
          cx="16"
          cy="16"
          rx="5.5"
          ry="13"
          fill="none"
          className="stroke-cyan"
          strokeOpacity="0.35"
          strokeWidth="1"
        />
        <circle cx="16" cy="16" r="3" className="fill-amber" />
        <circle cx="27.5" cy="12" r="1.6" className="fill-cyan" />
        <circle cx="6" cy="22" r="1.6" className="fill-cyan" />
      </svg>
      <span className="font-sans text-[0.95rem] font-bold tracking-[0.28em] text-foreground">
        OXTONIA
      </span>
    </span>
  );
}
