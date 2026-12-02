import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { MaturityNote } from "./GovernanceSections";
import { Navbar } from "./Navbar";
import { COLUMN, TraceLine, TraceMark } from "./Trace";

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
  return (
    <section className="py-16 md:py-24">
      <div className={COLUMN}>
        <TraceMark label={label} filled />
        <div className="relative mt-6 overflow-hidden rounded-2xl border border-border bg-card p-8 md:p-12">
          <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
            <img
              src={imageSrc}
              alt={imageAlt}
              className="h-full w-full object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-card via-card/85 to-transparent" />
          </div>
          <div className="relative z-10 max-w-3xl">
            <h1 className="text-[2.25rem] leading-[1.08] tracking-[-1.5px] text-foreground md:text-[3.5rem] md:tracking-[-2px]">
              {title}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{intro}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
