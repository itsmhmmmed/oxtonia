import { cn } from "@/lib/utils";

/** Placeholder wordmark until the official OXTONIA logo is supplied. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3 text-foreground", className)}>
      <svg viewBox="0 0 48 48" aria-hidden className="h-7 w-7" style={{ filter: "drop-shadow(0 0 8px var(--trace))" }}>
        {/* Outer glow ring */}
        <circle cx="24" cy="24" r="20" fill="none" stroke="var(--trace)" strokeWidth="1.5" className="opacity-30" />
        {/* Main circle with gradient stroke */}
        <circle cx="24" cy="24" r="18" fill="none" stroke="url(#logo-gradient)" strokeWidth="2" />
        {/* Inner ellipse - orbit */}
        <ellipse
          cx="24"
          cy="24"
          rx="18"
          ry="7"
          fill="none"
          stroke="var(--electric-blue)"
          strokeWidth="1"
          strokeDasharray="8 12"
          className="opacity-60"
        />
        {/* Center core */}
        <circle cx="24" cy="24" r="4" fill="var(--trace)" className="filter drop-shadow-[0_0_6px_var(--trace)]" />
        <defs>
          <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--trace)" />
            <stop offset="50%" stopColor="var(--electric-blue)" />
            <stop offset="100%" stopColor="var(--vivid-pink)" />
          </linearGradient>
        </defs>
      </svg>
      <span className="font-display text-[1.1rem] font-bold tracking-[0.15em] text-gradient-full uppercase">OXTONIA</span>
    </span>
  );
}
