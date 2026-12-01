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
          <h1 className="mt-12 max-w-[14ch] text-balance text-[3.5rem] font-bold leading-[1.06] tracking-[-0.02em] text-foreground sm:text-[4.6rem] lg:text-[5.2rem] hero-entrance">
            {t.hero.title}
          </h1>
          <p className="mt-12 max-w-[52ch] text-lg leading-relaxed text-muted-foreground hero-entrance hero-entrance-delay-1">
            {t.hero.subtitle}
          </p>
          <div className="mt-16 flex flex-col gap-5 sm:flex-row hero-entrance hero-entrance-delay-2">
            <a href="#contact" className="btn-primary text-center whitespace-nowrap">
              {t.hero.primary}
            </a>
            <a href="#video" className="btn-secondary text-center whitespace-nowrap hover:scale-up transition-transform duration-300">
              {t.hero.secondary}
            </a>
          </div>
        </div>

        <div className="relative isolate">
          <div className="panel-lg p-4">
            <AssemblingSphere
              label={t.meta.sphereLabel}
              className="mx-auto aspect-square w-full max-w-[30rem] lg:max-w-[36rem]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}