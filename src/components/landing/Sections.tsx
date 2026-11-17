import { useState, type CSSProperties, type ReactNode } from "react";
import {
  BrainCircuit,
  Circle,
  Building2,
  Check,
  Code2,
  Compass,
  Copyright,
  Cpu,
  Database,
  DatabaseZap,
  FileText,
  FlaskConical,
  GitMerge,
  GraduationCap,
  History,
  Leaf,
  MessageSquareText,
  MousePointerClick,
  Blocks,
  Play,
  RotateCcw,
  ScanSearch,
  Scale,
  ShieldCheck,
  Sigma,
  Wrench,
} from "lucide-react";
import { ECOSYSTEM, VIDEO_EMBED_URL, useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

function SectionHeader({
  eyebrow,
  title,
  subtitle,
  center,
}: {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <div className={cn("max-w-3xl", center && "mx-auto text-center")}>
      <Reveal>
        <span className="eyebrow">{eyebrow}</span>
      </Reveal>
      <Reveal delay={80}>
        <h2 className="mt-5 text-3xl leading-tight text-foreground sm:text-4xl md:text-[2.9rem]">
          {title}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={160}>
          <p className="mt-5 text-lg text-muted-foreground">{subtitle}</p>
        </Reveal>
      )}
    </div>
  );
}

function Section({
  id,
  children,
  className,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("relative py-24 md:py-32", className)}>
      <div className="mx-auto max-w-7xl px-5 md:px-8">{children}</div>
    </section>
  );
}

/* 3. Problem */
const PROBLEM_ICONS = [Compass, Database, RotateCcw];
export function Problem() {
  const { t } = useLang();
  return (
    <Section id="problem">
      <SectionHeader eyebrow={t.problem.eyebrow} title={t.problem.title} />
      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {t.problem.items.map((item, i) => {
          const Icon = PROBLEM_ICONS[i] ?? Circle;
          return (
            <Reveal key={item.title} delay={i * 120} className="glass rounded-2xl p-8">
              <div className="flex items-center justify-between">
                <Icon className="h-6 w-6 text-amber" aria-hidden />
                <span className="font-display text-sm text-muted-foreground">0{i + 1}</span>
              </div>
              <h3 className="mt-8 text-2xl text-foreground">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{item.text}</p>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

/* 4. Concept */
const ENGINE_ICONS = [ScanSearch, History, FileText];
export function Concept() {
  const { t } = useLang();
  return (
    <Section id="concept">
      <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionHeader eyebrow={t.concept.eyebrow} title={t.concept.title} />
          <Reveal delay={200}>
            <blockquote className="mt-8 border-l-2 border-amber pl-6 font-display text-xl leading-relaxed text-foreground/90 italic md:text-2xl">
              {t.concept.quote}
            </blockquote>
          </Reveal>
          <Reveal delay={280} className="mt-8 flex flex-wrap gap-2">
            {t.concept.paradigms.map((p) => (
              <span
                key={p}
                className="rounded-full border border-cyan/30 bg-cyan/5 px-4 py-1.5 text-sm text-cyan"
              >
                {p}
              </span>
            ))}
          </Reveal>
        </div>

        <Reveal delay={150} className="glass relative overflow-hidden rounded-3xl p-8 md:p-10">
          <div aria-hidden className="glow-orb absolute -top-24 -right-24 h-64 w-64 rounded-full" />
          <div className="relative">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-amber shadow-amber">
                <Cpu className="h-5 w-5 text-primary-foreground" aria-hidden />
              </span>
              <h3 className="text-2xl text-foreground">{t.concept.engineTitle}</h3>
            </div>
            <p className="mt-5 text-muted-foreground">{t.concept.engineText}</p>
            <ul className="mt-8 space-y-4">
              {t.concept.engineFeatures.map((f, i) => {
                const Icon = ENGINE_ICONS[i] ?? Circle;
                return (
                  <li
                    key={f.title}
                    className="flex gap-4 rounded-xl border border-border bg-navy-deep/40 p-4"
                  >
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-cyan" aria-hidden />
                    <div>
                      <p className="font-semibold text-foreground">{f.title}</p>
                      <p className="text-sm text-muted-foreground">{f.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/* 5. Labs */
const LAB_ICONS = [DatabaseZap, BrainCircuit, Sigma, MessageSquareText, GitMerge, Leaf];
export function Labs() {
  const { t } = useLang();
  return (
    <Section id="labs">
      <SectionHeader eyebrow={t.labs.eyebrow} title={t.labs.title} subtitle={t.labs.subtitle} />
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {t.labs.items.map((lab, i) => {
          const Icon = LAB_ICONS[i] ?? Circle;
          return (
            <Reveal key={lab.name} delay={(i % 3) * 110}>
              <article className="glass card-hover group h-full rounded-2xl p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan/25 bg-cyan/10 transition-colors group-hover:border-amber/40 group-hover:bg-amber/10">
                  <Icon
                    className="h-6 w-6 text-cyan transition-colors group-hover:text-amber"
                    aria-hidden
                  />
                </div>
                <h3 className="mt-6 text-xl text-foreground">{lab.name}</h3>
                <p className="mt-2.5 leading-relaxed text-muted-foreground">{lab.text}</p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

/* 6. Video */
export function Video() {
  const { t } = useLang();
  return (
    <Section id="video">
      <SectionHeader eyebrow={t.video.eyebrow} title={t.video.title} center />
      <Reveal delay={150} className="mx-auto mt-12 max-w-5xl">
        <div className="glass relative aspect-video overflow-hidden rounded-3xl p-1.5 shadow-cyan">
          {VIDEO_EMBED_URL ? (
            <iframe
              src={VIDEO_EMBED_URL}
              title={t.video.playLabel}
              className="h-full w-full rounded-[1.25rem]"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="relative flex h-full w-full flex-col items-center justify-center gap-5 rounded-[1.25rem] bg-navy-deep/70">
              <div aria-hidden className="grid-lines absolute inset-0" />
              <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-amber shadow-amber">
                <Play className="ml-1 h-8 w-8 text-primary-foreground" aria-hidden />
              </span>
              <p className="relative px-6 text-center text-sm text-muted-foreground">
                {t.video.placeholder}
              </p>
            </div>
          )}
        </div>
      </Reveal>
    </Section>
  );
}

/* 7. Three ways to work */
const MODE_ICONS = [MousePointerClick, Blocks, Code2];
export function Modes() {
  const { t } = useLang();
  const [active, setActive] = useState(0);
  return (
    <Section>
      <SectionHeader eyebrow={t.modes.eyebrow} title={t.modes.title} />
      <Reveal delay={150} className="mt-12">
        <div
          role="tablist"
          aria-label={t.modes.eyebrow}
          className="inline-flex rounded-full border border-border bg-navy-deep/50 p-1"
        >
          {t.modes.items.map((m, i) => (
            <button
              key={m.name}
              role="tab"
              id={`mode-tab-${i}`}
              aria-selected={active === i}
              aria-controls="mode-panel"
              onClick={() => setActive(i)}
              className={cn(
                "rounded-full px-5 py-2.5 text-sm font-semibold transition-all md:px-8",
                active === i
                  ? "bg-gradient-amber text-primary-foreground shadow-amber"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {m.name}
            </button>
          ))}
        </div>
        {t.modes.items.map((mode, i) => {
          if (i !== active) return null;
          const ModeIcon = MODE_ICONS[i] ?? Circle;
          return (
            <div
              id="mode-panel"
              role="tabpanel"
              aria-labelledby={`mode-tab-${active}`}
              key={active}
              className="glass mt-6 grid gap-8 rounded-3xl p-8 animate-in fade-in slide-in-from-bottom-2 duration-500 md:grid-cols-[auto_1fr_1fr] md:items-center md:p-10"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan/25 bg-cyan/10">
                <ModeIcon className="h-7 w-7 text-cyan" aria-hidden />
              </span>
              <div>
                <h3 className="text-3xl text-foreground">{mode.name}</h3>
                <p className="mt-2 text-muted-foreground">{mode.lead}</p>
              </div>
              <ul className="space-y-3">
                {mode.points.map((p) => (
                  <li key={p} className="flex items-center gap-3 text-foreground/90">
                    <Check className="h-4 w-4 shrink-0 text-amber" aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </Reveal>
    </Section>
  );
}

/* 8. Traceability */
export function Traceability() {
  const { t } = useLang();
  const icons = [Database, BrainCircuit, FlaskConical];
  return (
    <Section className="overflow-hidden">
      <SectionHeader eyebrow={t.trace.eyebrow} title={t.trace.title} center />
      <Reveal delay={150} className="mx-auto mt-16 max-w-5xl">
        <ol className="flex flex-col items-center gap-4 md:flex-row md:gap-0">
          {t.trace.steps.map((step, i) => {
            const Icon = icons[i] ?? Circle;
            return (
              <li key={step} className="contents">
                <div className="glass flex w-full max-w-56 flex-col items-center gap-3 rounded-2xl px-6 py-6 md:w-48">
                  <Icon className="h-6 w-6 text-cyan" aria-hidden />
                  <span className="font-display text-xl text-foreground">{step}</span>
                </div>
                <div
                  aria-hidden
                  className="chain-track h-8 w-0.5 md:h-0.5 md:w-auto md:flex-1"
                  style={{ "--chain-delay": `${300 + i * 450}ms` } as CSSProperties}
                />
              </li>
            );
          })}
          <li className="flex flex-col items-center gap-2">
            <span className="chain-pulse flex h-16 w-16 items-center justify-center rounded-full border border-success/50 bg-success/15">
              <Check className="h-7 w-7 text-success" aria-hidden />
            </span>
            <span className="text-xs font-semibold tracking-widest text-success uppercase">
              {t.trace.verified}
            </span>
          </li>
        </ol>
      </Reveal>
      <Reveal delay={250} className="mx-auto mt-16 max-w-3xl text-center">
        <p className="text-muted-foreground">{t.trace.fairIntro}</p>
        <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
          {t.trace.fair.map((f) => (
            <div
              key={f.letter}
              className="rounded-xl border border-border bg-navy-deep/40 px-4 py-4"
            >
              <span className="text-gradient-signal font-display text-3xl font-semibold">
                {f.letter}
              </span>
              <p className="mt-1 text-sm text-foreground/85">{f.word}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}

/* 9. Audience */
const AUDIENCE_ICONS = [GraduationCap, FlaskConical, Wrench, Building2];
export function Audience() {
  const { t } = useLang();
  return (
    <Section id="audience">
      <SectionHeader eyebrow={t.audience.eyebrow} title={t.audience.title} />
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {t.audience.items.map((a, i) => {
          const Icon = AUDIENCE_ICONS[i] ?? Circle;
          return (
            <Reveal key={a.name} delay={i * 100}>
              <article className="glass card-hover h-full rounded-2xl p-7">
                <Icon className="h-7 w-7 text-amber" aria-hidden />
                <h3 className="mt-8 text-2xl text-foreground">{a.name}</h3>
                <p className="mt-2.5 text-muted-foreground">{a.text}</p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

/* 10. Principles */
const PRINCIPLE_ICONS = [ShieldCheck, Leaf, Copyright];
export function Principles() {
  const { t } = useLang();
  return (
    <section aria-label={t.principles.eyebrow} className="relative py-10">
      <div className="divider-glow" />
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 md:grid-cols-3 md:px-8">
        {t.principles.items.map((p, i) => {
          const Icon = PRINCIPLE_ICONS[i] ?? Circle;
          return (
            <Reveal key={p} delay={i * 120} className="flex items-start gap-4">
              <Icon className="mt-1 h-5 w-5 shrink-0 text-cyan" aria-hidden />
              <p className="font-display text-xl leading-snug text-foreground">{p}</p>
            </Reveal>
          );
        })}
      </div>
      <div className="divider-glow" />
    </section>
  );
}

/* 11. Ecosystem */
export function Ecosystem() {
  const { t } = useLang();
  return (
    <Section id="ecosystem">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div>
          <SectionHeader eyebrow={t.ecosystem.eyebrow} title={t.ecosystem.title} />
          <Reveal delay={180}>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">{t.ecosystem.text}</p>
          </Reveal>
        </div>
        <Reveal delay={150} className="glass relative rounded-3xl p-8 md:p-10">
          <div className="flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-gradient-amber px-6 py-3 font-semibold text-primary-foreground shadow-amber">
              <Scale className="h-4 w-4" aria-hidden />
              {t.ecosystem.core}
            </span>
          </div>
          <div aria-hidden className="mx-auto my-6 h-8 w-px bg-gradient-signal" />
          <ul className="flex flex-wrap justify-center gap-3">
            {ECOSYSTEM.map((name) => (
              <li
                key={name}
                className="rounded-full border border-cyan/25 bg-navy-deep/50 px-4 py-2 text-sm text-foreground/90 transition-colors hover:border-cyan/60 hover:text-cyan"
              >
                {name}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
