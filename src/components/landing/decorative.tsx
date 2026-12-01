import { cn } from "@/lib/utils";

/**
 * Subtle background decorative elements that appear on scroll.
 * These are visual enhancements, not content.
 */

export function DecorativeDots({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "absolute inset-0 pointer-events-none overflow-hidden",
        className
      )}
      aria-hidden="true"
    >
      <svg
        className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%]"
        viewBox="0 0 400 400"
        fill="none"
      >
        <defs>
          <pattern id="dot-pattern" x="20%" y="20%" width="80" height="80" patternUnits="userSpaceOnUse">
            <circle cx="40" cy="40" r="1.5" fill="rgba(242, 163, 58, 0.08)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dot-pattern)" />
      </svg>
    </div>
  );
}

export function GeometricOrbs({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "absolute inset-0 pointer-events-none overflow-hidden",
        className
      )}
      aria-hidden="true"
    >
      <svg
        className="absolute -top-16 -right-16 w-96 h-96 opacity-15"
        viewBox="0 0 400 400"
        fill="none"
      >
        <path
          d="M200 0C253 0 300 47 300 100C300 153 253 200 200 200C147 200 100 153 100 100C100 47 147 0 200 0Z"
          stroke="rgba(242, 163, 90, 0.3)"
          strokeWidth="1.5"
          />
      </svg>
      <svg
        className="absolute -bottom-32 -left-32 w-80 h-80 opacity-15"
        viewBox="0 0 400 400"
        fill="none"
      >
        <path
          d="M200 0C253 0 300 47 300 100C300 153 253 200 200 200C147 200 100 153 100 100C100 47 147 0 200 0Z"
          stroke="rgba(242, 163, 90, 0.3)"
          strokeWidth="1"
        />
        <path
          d="M150 50C180 50 200 70 200 100C200 130 180 150 150 150C120 150 100 130 100 100C100 70 120 50 150 50Z"
          stroke="rgba(242, 163, 90, 0.3)"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}

export function AccentLines({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "absolute inset-0 pointer-events-none overflow-hidden",
        className
      )}
      aria-hidden="true"
    >
      <svg
        className="absolute top-0 left-1/2 w-32 h-full -translate-x-1/2 opacity-5"
        viewBox="0 0 2 100"
        fill="none"
      >
        <line x1="1" y1="0" x2="1" y2="100" stroke="url(#gradient)" strokeWidth="0.5" />
        <defs>
          <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="rgba(242, 163, 58, 0.5)" />
            <stop offset="1" stopColor="rgba(242, 163, 58, 0)" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}