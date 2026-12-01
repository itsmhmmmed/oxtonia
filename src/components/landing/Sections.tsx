import { useId, useState } from "react";
import { VIDEO_EMBED_URL, useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { LAB_GLYPHS } from "./LabGlyphs";
import { Heading, Section } from "./Trace";

/* Problem — a plain text block with edgy cards */
export function Problem() {
  const { t } = useLang();
  return (
    <Section id="problem" label={t.problem.label}>
      <div className="fade-in-up stagger-1">
        <Heading>{t.problem.title}</Heading>
      </div>
      <div className="mt-24 max-w-4xl space-y-10">
        {t.problem.items.map((item, i) => (
          <div key={item.title} className="card-glow fade-in-up stagger-2" style={{ animationDelay: `${i * 100}ms` }}>
            <div className="p-8 md:p-10">
              <h3 className="font-display text-2.5rem leading-tight text-foreground md:text-3rem">{item.title}</h3>
              <p className="mt-6 max-w-[65ch] text-lg leading-relaxed text-muted-foreground md:text-xl">{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* Concept — statement on the left, the shared engine as a definition list on the right */
export function Concept() {
  const { t } = useLang();
  const c = t.concept;
  return (
    <Section id="concept" label={c.label}>
      <div className="grid gap-28 lg:grid-cols-[1.15fr_0.85fr] lg:gap-32">
        <div className="fade-in-up stagger-1">
          <Heading>{c.title}</Heading>
          <p className="mt-12 max-w-[58ch] font-display text-xl leading-relaxed text-foreground md:text-2.5rem text-gradient-primary">
            {c.quote}
          </p>
          <p className="mt-14 text-sm text-muted-foreground uppercase tracking-wider">{c.paradigmsLabel}</p>
          <ul className="mt-6 flex flex-wrap gap-3">
            {c.paradigms.map((p) => (
              <li
                key={p}
                className="rounded-full border border-trace/30 bg-trace/5 px-6 py-3 font-display text-lg text-foreground hover:bg-trace/15 hover:border-trace/60 transition-all duration-300"
              >
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:pt-36 fade-in-up stagger-2">
          <h3 className="text-gradient-electric font-display text-2.5rem leading-snug text-foreground md:text-3rem">{c.engineTitle}</h3>
          <p className="mt-5 max-w-[52ch] text-muted-foreground md:text-lg">{c.engineText}</p>
          <dl className="mt-12 space-y-0">
            {c.engineFeatures.map((f, i) => (
              <div key={f.title} className="card-edgy py-8 px-8 md:py-10 md:px-10 hover:lift-hover" style={{ animationDelay: `${i * 80}ms` }}>
                <dt className="font-display text-xl font-semibold text-foreground text-gradient-primary">{f.title}</dt>
                <dd className="mt-4 max-w-[55ch] text-muted-foreground leading-relaxed">{f.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}

/* Labs — a full-width directory; rows open on click */
export function Labs() {
  const { t } = useLang();
  const [open, setOpen] = useState<number | null>(null);
  const baseId = useId();
  return (
    <Section id="labs" label={t.labs.label}>
      <div className="fade-in-up stagger-1">
        <Heading>{t.labs.title}</Heading>
        <p className="mt-10 max-w-[60ch] text-lg text-muted-foreground md:text-xl">{t.labs.subtitle}</p>
      </div>

      <ul className="mt-24 space-y-4">
        {t.labs.items.map((lab, i) => {
          const Glyph = LAB_GLYPHS[i];
          const isOpen = open === i;
          const panelId = `${baseId}-lab-${i}`;
          return (
            <li key={lab.name} className="card-glow overflow-hidden" style={{ animationDelay: `${i * 80}ms` }}>
              <h3 className="font-sans">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="group grid w-full cursor-pointer grid-cols-[2rem_1fr_1.25rem] items-start gap-x-8 gap-y-2 py-10 px-8 text-left md:grid-cols-[2.5rem_minmax(0,19rem)_1fr_1.25rem] md:items-center md:gap-x-12 md:py-11 md:px-10"
                >
                  {Glyph && (
                    <Glyph
                      className={cn(
                        "h-9 w-9 transition-all duration-300 md:h-10 md:w-10",
                        isOpen
                          ? "text-trace drop-shadow-[0_0_8px_var(--trace)]"
                          : "text-muted-foreground group-hover:text-trace group-hover:drop-shadow-[0_0_6px_var(--trace)/30]",
                      )}
                    />
                  )}
                  <span className="font-display text-2.5rem leading-snug text-foreground md:text-3rem group-hover:text-trace transition-colors duration-300">
                    {lab.name}
                  </span>
                  <span className="col-start-2 row-start-2 text-muted-foreground md:col-start-3 md:row-start-1">
                    {lab.question}
                  </span>
                  <span
                    aria-hidden
                    className={cn(
                      "relative col-start-3 row-start-1 mt-2.5 h-3 w-3 justify-self-end transition-all duration-300 motion-reduce:transition-none md:col-start-4 md:mt-0 text-trace",
                      isOpen && "rotate-45 scale-110",
                    )}
                  >
                    <span className="absolute top-1/2 left-0 h-px w-3 bg-trace" />
                    <span className="absolute top-0 left-1/2 h-3 w-px bg-trace" />
                  </span>
                </button>
              </h3>
              <div
                id={panelId}
                role="region"
                aria-label={lab.name}
                aria-hidden={!isOpen}
                className={cn(
                  "grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none",
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                )}
              >
                <div className="overflow-hidden bg-trace/5 border-t border-border">
                  <div className="pb-12 pt-5 pl-[4rem] pr-8 md:pl-[5rem] md:pr-12">
                    <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
                      <p className="max-w-[62ch] text-lg leading-relaxed text-foreground md:text-xl">{lab.intro}</p>
                      <div>
                        <h4 className="font-display text-xl text-foreground text-gradient-electric">{t.labs.exploreTitle}</h4>
                        <ul className="mt-6 space-y-0 border-t border-border">
                          {lab.explore.map((item, idx) => (
                            <li key={item} className="border-b border-border py-5 text-base text-muted-foreground leading-relaxed transition-colors hover:text-foreground hover:bg-trace/5">
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="mt-12 border-t border-border pt-7">
                      <h4 className="font-sans font-semibold text-foreground text-gradient-pink">{t.labs.cautionTitle}</h4>
                      <p className="mt-4 max-w-[62ch] leading-relaxed text-muted-foreground">{lab.caution}</p>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-10 text-sm leading-relaxed text-muted-foreground">{t.labs.note}</p>
    </Section>
  );
}

/* Video */
export function Video() {
  const { t } = useLang();
  return (
    <Section id="video" label={t.video.label}>
      <div className="fade-in-up stagger-1">
        <Heading>{t.video.title}</Heading>
      </div>
      <div className="mt-16 aspect-video max-w-5xl overflow-hidden rounded-2xl border border-trace/30 card-glow">
        {VIDEO_EMBED_URL ? (
          <iframe
            src={VIDEO_EMBED_URL}
            title={t.video.playLabel}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center p-8 md:p-12 bg-trace/5">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-trace/20 text-trace mb-6 pulse-glow">
                <svg className="w-8 h-8 ml-1" fill="currentColor" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>
              </div>
              <p className="text-muted-foreground text-lg">{t.video.placeholder}</p>
            </div>
          </div>
        )}
      </div>
    </Section>
  );
}

/* Three ways to work - EDGY TABS */
export function Modes() {
  const { t } = useLang();
  const [active, setActive] = useState(0);
  const mode = t.modes.items[active];
  return (
    <Section label={t.modes.label}>
      <div className="fade-in-up stagger-1">
        <Heading>{t.modes.title}</Heading>
      </div>
      <div
        role="tablist"
        aria-label={t.modes.tabsLabel}
        className="mt-16 flex flex-wrap gap-4"
      >
        {t.modes.items.map((m, i) => (
          <button
            key={m.name}
            type="button"
            role="tab"
            id={`mode-tab-${i}`}
            aria-selected={active === i}
            aria-controls="mode-panel"
            onClick={() => setActive(i)}
            className={cn(
              "relative cursor-pointer rounded-xl px-8 py-4 text-base font-semibold transition-all duration-300 overflow-hidden",
              active === i
                ? "bg-gradient-to-r from-trace/20 to-electric-blue/20 text-foreground border border-trace/40 shadow-[0_0_24px_-4px_var(--trace)/30]"
                : "bg-card/50 text-muted-foreground border border-border hover:bg-trace/10 hover:border-trace/30 hover:text-foreground",
            )}
          >
            {m.name}
            {active === i && (
              <span className="absolute inset-0 bg-gradient-to-r from-trace to-electric-blue opacity-10" aria-hidden />
            )}
          </button>
        ))}
      </div>
      {mode && (
        <div
          id="mode-panel"
          role="tabpanel"
          aria-labelledby={`mode-tab-${active}`}
          className="mt-16 grid gap-16 pt-8 md:grid-cols-[1fr_1fr] md:gap-28"
        >
          <div className="fade-in-up stagger-2 card-glow p-10 md:p-12">
            <p className="max-w-[34ch] font-display text-3rem leading-snug text-foreground md:text-3.5rem lg:text-4rem text-gradient-primary">
              {mode.lead}
            </p>
          </div>
          <div className="fade-in-up stagger-3">
            <ul className="space-y-3">
              {mode.points.map((p, i) => (
                <li key={p} className="card-edgy p-6 hover:lift-hover" style={{ animationDelay: `${i * 60}ms` }}>
                  <p className="text-foreground leading-relaxed">{p}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </Section>
  );
}

/* Traceability — a horizontal chain with edgy styling */
export function Traceability() {
  const { t } = useLang();
  const steps = [...t.trace.steps, t.trace.verified];
  return (
    <Section label={t.trace.label}>
      <div className="fade-in-up stagger-1">
        <Heading>{t.trace.title}</Heading>
      </div>
      <ol className="mt-24 flex max-w-6xl flex-col md:flex-row gap-8">
        {steps.map((step, i) => {
          const last = i === steps.length - 1;
          return (
            <li
              key={step}
              className={cn(
                "relative flex gap-6 md:flex-col md:gap-6",
                last ? "md:flex-none" : "md:flex-1",
              )}
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="flex items-start md:w-full">
                <div className="relative flex-shrink-0 flex-col items-center">
                  <span
                    aria-hidden
                    className={cn(
                      "mt-3.5 h-4 w-4 shrink-0 rounded-full border-2 border-trace transition-all duration-300",
                      last ? "bg-trace shadow-[0_0_16px_var(--trace)]" : "bg-background shadow-[0_0_8px_var(--trace)/30]",
                    )}
                  />
                  {!last && (
                    <span aria-hidden className="hidden mt-2 h-full w-px bg-trace/30 md:block" />
                  )}
                </div>
                <span className="ml-6 mt-2 font-display text-2.8rem text-foreground md:text-3.5rem leading-snug text-balance pr-8 md:mt-0 md:ml-0 md:pr-0">
                  {step}
                </span>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="mt-28 max-w-4xl fade-in-up stagger-2">
        <p className="text-base text-muted-foreground leading-relaxed">{t.trace.fairIntro}</p>
        <dl className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4">
          {t.trace.fair.map((f) => (
            <div key={f.letter} className="card-glow p-8 text-center hover:lift-hover">
              <dt className="font-display text-5rem text-foreground text-gradient-full">{f.letter}</dt>
              <dd className="mt-3 text-sm font-medium text-muted-foreground uppercase tracking-wider">{f.word}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}

/* Audience - Edgy cards */
export function Audience() {
  const { t } = useLang();
  return (
    <Section id="audience" label={t.audience.label}>
      <div className="fade-in-up stagger-1">
        <Heading>{t.audience.title}</Heading>
      </div>
      <dl className="mt-20 grid max-w-5xl gap-8 md:grid-cols-2">
        {t.audience.items.map((a, i) => (
          <div key={a.name} className="card-glow p-8 md:p-10 hover:lift-hover" style={{ animationDelay: `${i * 100}ms` }}>
            <dt className="font-display text-3rem text-foreground md:text-3.5rem text-gradient-electric">{a.name}</dt>
            <dd className="mt-6 max-w-[55ch] text-base text-muted-foreground leading-relaxed md:text-lg">{a.text}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

/* Principles — plain statements with edgy typography */
export function Principles() {
  const { t } = useLang();
  return (
    <Section label={t.principles.label}>
      <ul className="max-w-4xl space-y-8">
        {t.principles.items.map((p, i) => (
          <li
            key={p}
            className="font-display text-4rem leading-[1.05] tracking-[-0.02em] text-foreground md:text-5.5rem lg:text-6.5rem text-gradient-full fade-in-up stagger-2"
            style={{ animationDelay: `${i * 120}ms` }}
          >
            {p}
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* Ecosystem - Edgy university cards */
export function Ecosystem() {
  const { t } = useLang();
  return (
    <Section id="ecosystem" label={t.ecosystem.label}>
      <div className="fade-in-up stagger-1">
        <Heading>{t.ecosystem.title}</Heading>
        <p className="mt-10 max-w-[62ch] text-lg text-muted-foreground md:text-xl">{t.ecosystem.text}</p>
      </div>

      <div className="mt-24 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {t.ecosystem.universities.map((uni, i) => (
          <div
            key={uni.name}
            className="card-glow p-8 md:p-10 hover:lift-hover relative overflow-hidden"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            {/* Accent line top */}
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-trace to-electric-blue" aria-hidden />
            <h3 className="font-display text-2.5rem text-foreground md:text-3rem relative z-10">{uni.name}</h3>
            <p className="mt-4 text-base text-muted-foreground font-medium">{uni.benefit}</p>
            <ul className="mt-6 grid gap-4 md:grid-cols-2">
              <li className="flex items-start gap-3 p-3 rounded-lg bg-card/50 hover:bg-trace/10 transition-all">
                <span className="text-trace font-bold">▸</span>
                <span className="text-muted-foreground">{uni.key1}</span>
              </li>
              <li className="flex items-start gap-3 p-3 rounded-lg bg-card/50 hover:bg-trace/10 transition-all">
                <span className="text-trace font-bold">▸</span>
                <span className="text-muted-foreground">{uni.key2}</span>
              </li>
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* SOS EXPERT - Badges, Portals, AI Engines - EDGY */
export function SosExpert() {
  const { t } = useLang();
  const s = t.sosExpert;
  return (
    <Section id="sos-expert" label={s.label}>
      <div className="fade-in-up stagger-1">
        <Heading>{s.title}</Heading>
        <p className="mt-8 max-w-[62ch] text-lg text-muted-foreground md:text-xl">{s.subtitle}</p>
      </div>

      <div className="mt-16 max-w-[62ch] space-y-10 text-muted-foreground fade-in-up stagger-2">
        <p>{s.intro}</p>
      </div>

      {/* Badges Section */}
      <div className="mt-24 fade-in-up stagger-2">
        <h3 className="font-display text-4rem text-foreground md:text-5rem text-gradient-pink">{s.badgeTitle}</h3>
        <p className="mt-6 max-w-[62ch] text-lg text-muted-foreground">{s.badgeIntro}</p>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {s.badges.map((b, i) => (
            <div key={b.grade} className="card-glow p-8 hover:lift-hover gradient-border" style={{ animationDelay: `${i * 100}ms` }}>
              <h4 className="font-display text-2.5rem text-foreground text-gradient-primary">{b.grade}</h4>
              <p className="mt-3 text-muted-foreground font-medium text-lg">{b.level}</p>
              <p className="mt-4 text-sm text-muted-foreground">{b.description}</p>
              <p className="mt-4 text-xs text-muted-foreground/70 font-mono tracking-wider">
                Finitions: {b.finitions}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Portals Section */}
      <div className="mt-28 fade-in-up stagger-2">
        <h3 className="font-display text-4rem text-foreground md:text-5rem text-gradient-electric">{s.portals.title}</h3>
        <p className="mt-6 max-w-[62ch] text-lg text-muted-foreground">{s.portals.intro}</p>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {s.portals.items.map((p, i) => (
            <div key={p.name} className="card-glow p-8 md:p-10 hover:lift-hover relative overflow-hidden" style={{ animationDelay: `${i * 100}ms` }}>
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-electric-blue to-cyan-accent" aria-hidden />
              <h4 className="font-display text-2.5rem text-foreground">{p.name}</h4>
              <p className="mt-3 text-muted-foreground">{p.benefit}</p>
              <ul className="mt-5 space-y-3">
                {p.features.map((f, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm text-muted-foreground/80 p-3 rounded-lg bg-card/50 hover:bg-trace/10 hover:text-foreground transition-all">
                    <span className="text-trace font-bold">▸</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* AI Engines Section */}
      <div className="mt-28 fade-in-up stagger-2">
        <h3 className="font-display text-4rem text-foreground md:text-5rem text-gradient-full">{s.aiEngines.title}</h3>
        <p className="mt-6 max-w-[62ch] text-lg text-muted-foreground">{s.aiEngines.intro}</p>

        <div className="mt-12 space-y-8">
          {s.aiEngines.engines.map((e, i) => (
            <div key={e.name} className="card-glow p-8 md:p-10 hover:lift-hover border-l-4 border-trace" style={{ animationDelay: `${i * 100}ms` }}>
              <h4 className="font-display text-2.5rem text-foreground text-gradient-electric">{e.name}</h4>
              <p className="mt-3 text-muted-foreground font-medium">{e.purpose}</p>
              <div className="mt-6 grid gap-6 md:grid-cols-2 text-sm">
                <div className="space-y-2 p-4 rounded-xl bg-card/50">
                  <span className="text-muted-foreground font-medium text-xs uppercase tracking-wider">{s.aiEngines.methodLabel}:</span>
                  <p className="text-foreground leading-tight">{e.method}</p>
                </div>
                <div className="space-y-2 p-4 rounded-xl bg-card/50">
                  <span className="text-muted-foreground font-medium text-xs uppercase tracking-wider">{s.aiEngines.outputLabel}:</span>
                  <p className="text-foreground leading-tight">{e.output}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interoperability Section */}
      <div className="mt-28 fade-in-up stagger-2">
        <h3 className="font-display text-4rem text-foreground md:text-5rem text-gradient-pink">{s.interoperability.title}</h3>
        <p className="mt-6 max-w-[62ch] text-lg text-muted-foreground">{s.interoperability.intro}</p>

        <div className="mt-12 space-y-6">
          {s.interoperability.flows.map((f, i) => (
            <div
              key={i}
              className="card-glow p-8 hover:lift-hover relative overflow-hidden"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-vivid-pink to-trace" aria-hidden />
              <div className="flex items-start gap-6">
                <div className="rounded-xl px-5 py-3 text-sm font-semibold text-foreground bg-gradient-to-r from-trace/20 to-electric-blue/20 border border-trace/30 shrink-0">
                  {f.from}
                </div>
                <div className="flex-1">
                  <p className="text-base text-muted-foreground font-medium">{f.to}</p>
                  <p className="mt-3 text-sm text-muted-foreground/70">{f.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
