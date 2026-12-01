import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/i18n";
import { AssemblingSphere } from "./AssemblingSphere";
import { COLUMN, TraceMark } from "./Trace";

export function Hero() {
  const { t } = useLang();
  return (
    <section id="top" className="section-space section-space-xl relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 noise-overlay" aria-hidden />
      {/* Radial glow accents */}
      <div
        className="absolute top-1/4 right-1/5 w-[40rem] h-[40rem] rounded-full bg-electric-blue/5 blur-3xl float"
        aria-hidden
      />
      <div
        className="absolute bottom-1/4 left-1/5 w-[30rem] h-[30rem] rounded-full bg-vivid-pink/5 blur-3xl float"
        style={{ animationDelay: '-4s' }}
        aria-hidden
      />

      <div className={`${COLUMN} grid items-center gap-32 lg:grid-cols-[1.15fr_0.85fr] lg:gap-40 relative z-10`}>
        <div className="fade-in-up stagger-2">
          <TraceMark label={t.hero.label} filled />
          <h1 className="mt-16 max-w-[14ch] text-balance text-[4rem] font-bold leading-[0.92] tracking-[-0.03em] text-foreground sm:text-[5.5rem] lg:text-[6.5rem] xl:text-[7rem]">
            {t.hero.title}
          </h1>
          <p className="mt-16 max-w-[58ch] text-xl leading-relaxed text-muted-foreground md:text-2xl">
            {t.hero.subtitle}
          </p>
          <div className="mt-20 flex flex-col gap-6 sm:flex-row">
            <Button asChild variant="primary" size="xl" className="group relative overflow-hidden">
              <span className="relative z-10">{t.hero.primary}</span>
              <span className="absolute inset-0 bg-gradient-to-r from-trace to-electric-blue opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden />
            </Button>
            <Button asChild variant="quiet" size="xl" className="card-glow border-trace/30 hover:border-trace/60">
              <a href="#video" className="lift-hover">{t.hero.secondary}</a>
            </Button>
          </div>
        </div>

        <div className="relative isolate fade-in stagger-3">
          <div className="mx-auto aspect-square w-full max-w-[32rem] lg:max-w-[40rem] xl:max-w-[44rem]">
            <AssemblingSphere
              label={t.meta.sphereLabel}
              className="w-full h-full"
            />
          </div>
          {/* Floating accent orbs around sphere */}
          <div className="absolute -top-4 -right-4 w-6 h-6 rounded-full bg-trace/30 blur-xl float" aria-hidden style={{ animationDelay: '-1s' }} />
          <div className="absolute -bottom-4 -left-4 w-4 h-4 rounded-full bg-electric-blue/30 blur-xl float" aria-hidden style={{ animationDelay: '-2s' }} />
          <div className="absolute top-1/2 -right-8 w-3 h-3 rounded-full bg-vivid-pink/30 blur-xl float" aria-hidden style={{ animationDelay: '-3s' }} />
        </div>
      </div>
    </section>
  );
}
