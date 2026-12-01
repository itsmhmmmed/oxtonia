import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/i18n";
import { AssemblingSphere } from "./AssemblingSphere";
import { COLUMN, TraceMark } from "./Trace";

export function Hero() {
  const { t } = useLang();
  return (
    <section id="top" className="pt-32 pb-20 md:pt-44 md:pb-32">
      <div className={`${COLUMN} grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10`}>
        <div>
          <TraceMark label={t.hero.label} filled />
          <h1 className="mt-8 max-w-[15ch] text-[2.6rem] leading-[1.02] tracking-[-0.03em] text-foreground sm:text-6xl lg:text-[4.6rem]">
            {t.hero.title}
          </h1>
          <p className="mt-8 max-w-[56ch] text-lg leading-relaxed text-muted-foreground">
            {t.hero.subtitle}
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="primary" size="xl">
              <a href="#contact" className="shimmer">{t.hero.primary}</a>
            </Button>
            <Button asChild variant="quiet" size="xl" className="hover:scale-up transition-transform duration-300">
              <a href="#video">{t.hero.secondary}</a>
            </Button>
          </div>
        </div>

        <AssemblingSphere
          label={t.meta.sphereLabel}
          className="mx-auto aspect-square w-full max-w-[26rem] lg:max-w-none"
        />
      </div>
    </section>
  );
}
