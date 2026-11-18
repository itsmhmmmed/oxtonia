import { cn } from "@/lib/utils";

/** Placeholder wordmark until the official OXTONIA logo is supplied. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 text-foreground", className)}>
      <svg viewBox="0 0 32 32" aria-hidden className="h-6 w-6">
        <circle cx="16" cy="16" r="12" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <ellipse
          cx="16"
          cy="16"
          rx="12"
          ry="5"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <circle cx="16" cy="16" r="2.4" fill="currentColor" />
      </svg>
      <span className="text-[0.95rem] font-semibold tracking-[0.2em]">OXTONIA</span>
    </span>
  );
}
