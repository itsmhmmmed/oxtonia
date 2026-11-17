import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/i18n";
import { NodeSphere } from "./NodeSphere";
import { Reveal } from "./Reveal";

export function Hero() {
  const { t } = useLang();
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-32">
      <div aria-hidden className="grid-lines pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="relative z-10">
          <Reveal>
            <span className="eyebrow">{t.hero.eyebrow}</span>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-6 text-[2.5rem] leading-[1.05] font-normal text-foreground sm:text-5xl lg:text-[4.1rem]">
              {t.hero.titleA}{" "}
              <em className="text-gradient-amber font-medium not-italic md:italic">
                {t.hero.titleB}
              </em>
            </h1>
          </Reveal>
          <Reveal delay={220}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">
              {t.hero.subtitle}
            </p>
          </Reveal>
          <Reveal delay={340} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="hero" size="xl">
              <a href="#contact">
                {t.hero.primary}
                <ArrowRight />
              </a>
            </Button>
            <Button asChild variant="glass" size="xl">
              <a href="#video">
                <Play />
                {t.hero.secondary}
              </a>
            </Button>
          </Reveal>
        </div>

        <Reveal delay={200} className="relative mx-auto aspect-square w-full max-w-[34rem]">
          <NodeSphere label={t.meta.sphereLabel} className="float-slow h-full w-full" />
        </Reveal>
      </div>

      <div className="absolute inset-x-0 bottom-6 hidden justify-center md:flex">
        <a
          href="#problem"
          className="flex flex-col items-center gap-2 text-[0.65rem] tracking-[0.3em] text-muted-foreground uppercase hover:text-foreground"
        >
          {t.hero.scroll}
          <span className="h-10 w-px bg-gradient-signal" />
        </a>
      </div>
    </section>
  );
}
