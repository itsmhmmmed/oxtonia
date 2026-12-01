import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/i18n";
import { AssemblingSphere } from "./AssemblingSphere";
import { COLUMN, TraceMark } from "./Trace";

export function Hero() {
  const { t } = useLang();
  return (
    <section id="top" className="section-space section-space-xl">
      <div className={`${COLUMN} grid items-center gap-28 lg:grid-cols-[1.15fr_0.85fr] lg:gap-32`}>
        <div>
          <TraceMark label={t.hero.label} filled />
          <h1 className="mt-12 max-w-[14ch] text-balance text-[3.5rem] font-bold leading-[1.06] tracking-[-0.02em] text-foreground sm:text-[4.6rem] lg:text-[5.2rem]">
            {t.hero.title}
          </h1>
          <p className="mt-12 max-w-[52ch] text-lg leading-relaxed text-muted-foreground">
            {t.hero.subtitle}
          </p>
          <div className="mt-16 flex flex-col gap-5 sm:flex-row">
            <Button asChild variant="primary" size="xl">
              <a href="#contact" className="shimmer">{t.hero.primary}</a>
            </Button>
            <Button asChild variant="quiet" size="xl">
              <a href="#video" className="hover:scale-up transition-transform duration-300">{t.hero.secondary}</a>
            </Button>
          </div>
        </div>

        <div className="relative isolate">
          <AssemblingSphere
            label={t.meta.sphereLabel}
            className="mx-auto aspect-square w-full max-w-[30rem] lg:max-w-[36rem]"
          />
        </div>
      </div>
    </section>
  );
}
