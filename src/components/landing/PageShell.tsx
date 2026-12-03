import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { MaturityNote } from "./GovernanceSections";
import { PLATFORM_ART } from "./PlatformArt";
import { Navbar } from "./Navbar";
import { COLUMN, TraceLine, TraceMark } from "./Trace";
import { cn } from "@/lib/utils";
import { useTheme } from "@/lib/theme";

/** Shared page chrome: trace line, sticky navbar, main column, maturity note, and footer. */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative isolate flex min-h-screen flex-col bg-background">
      <TraceLine />
      <Navbar />
      <main className="relative isolate flex-1">
        {children}
        <div className={COLUMN}>
          <MaturityNote />
        </div>
      </main>
      <Footer />
    </div>
  );
}

/** Shared hero banner for the eight dedicated platform pages. */
export function PlatformHero({
  label,
  title,
  intro,
  imageSrc,
  imageAlt,
}: {
  label: string;
  title: string;
  intro: string;
  imageSrc: string;
  imageAlt: string;
}) {
  const { theme } = useTheme();
  const artwork = Object.values(PLATFORM_ART).find((item) => item.src === imageSrc);
  const imageOffset = artwork?.offset ?? "";
  const resolvedImageSrc =
    theme === "light" ? (artwork?.lightSrc ?? imageSrc) : imageSrc;

  return (
    <section className="py-16 md:py-24">
      <div className={COLUMN}>
        <TraceMark label={label} filled />
        <div className="relative mt-6 grid items-center gap-8 overflow-hidden rounded-2xl border border-border bg-card p-6 md:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:p-12">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-secondary/50 via-card to-background" />
          <div className="relative z-10 max-w-3xl">
            <h1 className="text-[2.25rem] leading-[1.08] tracking-[-1.5px] text-foreground md:text-[3.5rem] md:tracking-[-2px]">
              {title}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{intro}</p>
          </div>
          <div className="platform-hero-artwork group relative mx-auto aspect-[2/1] w-full max-w-[32rem] overflow-hidden rounded-xl border border-border bg-background">
            <img
              src={resolvedImageSrc}
              alt={imageAlt}
              className={cn(
                "h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:scale-100 motion-reduce:transition-none",
                imageOffset,
              )}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-full border border-primary/20"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[18%] rounded-full border border-border"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
