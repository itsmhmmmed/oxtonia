import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/i18n";
import { AssemblingSphere } from "./AssemblingSphere";
import { COLUMN, TraceMark } from "./Trace";

export function Hero() {
  const { t } = useLang();
  return (
    <section id="top" className="py-16 md:py-24">
      <div className={`${COLUMN} grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12`}>
        <div>
          <TraceMark label={t.hero.label} filled />
          <h1 className="mt-8 max-w-[14ch] text-balance text-[2.5rem] leading-none tracking-[-1.5px] text-foreground md:text-[4.75rem] md:tracking-[-3px]">
            {t.hero.title}
          </h1>
          <p className="mt-6 max-w-[58ch] leading-relaxed text-muted-foreground">
            {t.hero.subtitle}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="primary" size="xl">
              <a href="#ecosystem">{t.hero.primary}</a>
            </Button>
            <Button asChild variant="quiet" size="xl">
              <a href="#video">{t.hero.secondary}</a>
            </Button>
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-card p-6">
          <AssemblingSphere
            label={t.meta.sphereLabel}
            className="mx-auto aspect-square w-full max-w-[30rem] text-muted-foreground lg:max-w-[36rem]"
          />
        </div>
      </div>
    </section>
  );
}
