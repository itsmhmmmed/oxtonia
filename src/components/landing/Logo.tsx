import { cn } from "@/lib/utils";

/** Placeholder wordmark until the official OXTONIA logo is supplied. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3 text-foreground", className)}>
      <svg viewBox="0 0 48 48" aria-hidden className="h-7 w-7">
        <circle cx="24" cy="24" r="18" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <ellipse
          cx="24"
          cy="24"
          rx="18"
          ry="7"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="8 12"
          className="opacity-60"
        />
        <circle cx="24" cy="24" r="3" fill="currentColor" />
      </svg>
      <span className="text-sm font-semibold tracking-[0.12em] text-foreground">OXTONIA</span>
    </span>
  );
}
