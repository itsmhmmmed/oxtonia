import { useId, useState } from "react";
import { VIDEO_EMBED_URL, useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { LAB_GLYPHS } from "./LabGlyphs";
import { Heading, Section } from "./Trace";

/* Problem — a plain text block */
export function Problem() {
  const { t } = useLang();
  return (
    <Section id="problem" label={t.problem.label}>
      <Heading>{t.problem.title}</Heading>
      <div className="mt-16 max-w-3xl space-y-12 md:ml-[18%]">
        {t.problem.items.map((item) => (
          <div key={item.title}>
            <h3 className="text-2xl leading-tight text-foreground md:text-[2rem]">{item.title}</h3>
            <p className="mt-3 max-w-[60ch] leading-relaxed text-muted-foreground">{item.text}</p>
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
      <div className="grid gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-24">
        <div>
          <Heading>{c.title}</Heading>
          <p className="mt-8 max-w-[58ch] font-display text-xl leading-relaxed text-foreground md:text-2xl">
            {c.quote}
          </p>
          <p className="mt-10 text-sm text-muted-foreground">{c.paradigmsLabel}</p>
          <ul className="mt-3 flex flex-wrap border-l border-border">
            {c.paradigms.map((p) => (
              <li
                key={p}
                className="border-r border-border px-4 py-1 font-display text-lg text-foreground"
              >
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:pt-28">
          <h3 className="text-2xl text-foreground md:text-3xl">{c.engineTitle}</h3>
          <p className="mt-3 max-w-[52ch] text-muted-foreground">{c.engineText}</p>
          <dl className="mt-8 border-t border-border">
            {c.engineFeatures.map((f) => (
              <div key={f.title} className="border-b border-border py-5">
                <dt className="font-medium text-foreground">{f.title}</dt>
                <dd className="mt-1 text-muted-foreground">{f.text}</dd>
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
      <Heading>{t.labs.title}</Heading>
      <p className="mt-6 max-w-[60ch] text-lg text-muted-foreground">{t.labs.subtitle}</p>

      <ul className="mt-14 border-t border-border">
        {t.labs.items.map((lab, i) => {
          const Glyph = LAB_GLYPHS[i];
          const isOpen = open === i;
          const panelId = `${baseId}-lab-${i}`;
          return (
            <li key={lab.name} className="border-b border-border">
              <h3 className="font-sans">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="group grid w-full cursor-pointer grid-cols-[2rem_1fr_1.25rem] items-start gap-x-5 gap-y-1 py-6 text-left md:grid-cols-[2.25rem_minmax(0,19rem)_1fr_1.25rem] md:items-center md:gap-x-8 md:py-7"
                >
                  {Glyph && (
                    <Glyph
                      className={cn(
                        "h-8 w-8 transition-colors md:h-9 md:w-9",
                        isOpen
                          ? "text-foreground"
                          : "text-muted-foreground group-hover:text-foreground",
                      )}
                    />
                  )}
                  <span className="font-display text-xl leading-snug text-foreground md:text-2xl">
                    {lab.name}
                  </span>
                  <span className="col-start-2 row-start-2 text-muted-foreground md:col-start-3 md:row-start-1">
                    {lab.question}
                  </span>
                  <span
                    aria-hidden
                    className={cn(
                      "relative col-start-3 row-start-1 mt-2 h-3 w-3 justify-self-end transition-transform duration-200 motion-reduce:transition-none md:col-start-4 md:mt-0",
                      isOpen && "rotate-45",
                    )}
                  >
                    <span className="absolute top-1/2 left-0 h-px w-3 bg-muted-foreground" />
                    <span className="absolute top-0 left-1/2 h-3 w-px bg-muted-foreground" />
                  </span>
                </button>
              </h3>
              <div
                id={panelId}
                role="region"
                aria-label={lab.name}
                aria-hidden={!isOpen}
                className={cn(
                  "grid transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none",
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                )}
              >
                <div className="overflow-hidden">
                  <div className="pb-8 pt-3 pl-[3.25rem] md:pl-[4.25rem]">
                    <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
                      <p className="max-w-[60ch] leading-relaxed text-foreground">{lab.intro}</p>
                      <div>
                        <h4 className="font-display text-xl text-foreground">{t.labs.exploreTitle}</h4>
                        <ul className="mt-4 border-t border-border">
                          {lab.explore.map((item) => (
                            <li key={item} className="border-b border-border py-3 leading-relaxed text-muted-foreground">{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="mt-8 border-t border-border pt-5">
                      <h4 className="font-sans font-semibold text-foreground">{t.labs.cautionTitle}</h4>
                      <p className="mt-2 max-w-[60ch] leading-relaxed text-muted-foreground">{lab.caution}</p>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-6 text-sm leading-relaxed text-muted-foreground">{t.labs.note}</p>
    </Section>
  );
}

/* Video */
export function Video() {
  const { t } = useLang();
  return (
    <Section id="video" label={t.video.label}>
      <Heading>{t.video.title}</Heading>
      <div className="mt-12 aspect-video max-w-5xl overflow-hidden rounded-sm border border-border">
        {VIDEO_EMBED_URL ? (
          <iframe
            src={VIDEO_EMBED_URL}
            title={t.video.playLabel}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div className="flex h-full w-full items-end p-6 md:p-10">
            <p className="text-muted-foreground">{t.video.placeholder}</p>
          </div>
        )}
      </div>
    </Section>
  );
}

/* Three ways to work */
export function Modes() {
  const { t } = useLang();
  const [active, setActive] = useState(0);
  const mode = t.modes.items[active];
  return (
    <Section label={t.modes.label}>
      <Heading>{t.modes.title}</Heading>
      <div
        role="tablist"
        aria-label={t.modes.tabsLabel}
        className="mt-12 flex gap-8 border-b border-border"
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
              "-mb-px cursor-pointer border-b py-3 text-base font-medium transition-colors",
              active === i
                ? "border-foreground text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground",
            )}
          >
            {m.name}
          </button>
        ))}
      </div>
      {mode && (
        <div
          id="mode-panel"
          role="tabpanel"
          aria-labelledby={`mode-tab-${active}`}
          className="grid gap-10 pt-10 md:grid-cols-[1fr_1fr] md:gap-20"
        >
          <p className="max-w-[30ch] font-display text-2xl leading-snug text-foreground md:text-3xl">
            {mode.lead}
          </p>
          <ul className="border-t border-border">
            {mode.points.map((p) => (
              <li key={p} className="border-b border-border py-4 text-foreground">
                {p}
              </li>
            ))}
          </ul>
        </div>
      )}
    </Section>
  );
}

/* Traceability — a horizontal chain */
export function Traceability() {
  const { t } = useLang();
  const steps = [...t.trace.steps, t.trace.verified];
  return (
    <Section label={t.trace.label}>
      <Heading>{t.trace.title}</Heading>
      <ol className="mt-16 flex max-w-5xl flex-col md:flex-row">
        {steps.map((step, i) => {
          const last = i === steps.length - 1;
          return (
            <li
              key={step}
              className={cn(
                "relative flex gap-5 md:flex-col md:gap-5",
                last ? "md:flex-none" : "pb-10 md:flex-1 md:pb-0",
              )}
            >
              {!last && (
                <span
                  aria-hidden
                  className="absolute top-[1.4rem] -bottom-2.5 left-1.5 w-px -translate-x-1/2 bg-muted-foreground/60 md:hidden"
                />
              )}
              <div className="flex items-center md:w-full">
                <span
                  aria-hidden
                  className={cn(
                    "mt-2.5 h-3 w-3 shrink-0 rounded-full border border-foreground md:mt-0",
                    last && "bg-foreground",
                  )}
                />
                {!last && (
                  <span aria-hidden className="hidden h-px flex-1 bg-muted-foreground/60 md:block" />
                )}
              </div>
              <span className="pr-6 font-display text-2xl text-foreground md:text-3xl">{step}</span>
            </li>
          );
        })}
      </ol>

      <div className="mt-20 max-w-4xl">
        <p className="text-muted-foreground">{t.trace.fairIntro}</p>
        <dl className="mt-5 grid grid-cols-2 border-t border-border md:grid-cols-4">
          {t.trace.fair.map((f) => (
            <div key={f.letter} className="border-b border-border py-5 pr-4 md:border-b-0">
              <dt className="font-display text-4xl text-foreground">{f.letter}</dt>
              <dd className="mt-1 text-sm text-muted-foreground">{f.word}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}

/* Audience */
export function Audience() {
  const { t } = useLang();
  return (
    <Section id="audience" label={t.audience.label}>
      <Heading>{t.audience.title}</Heading>
      <dl className="mt-14 grid max-w-5xl gap-x-16 md:grid-cols-2">
        {t.audience.items.map((a) => (
          <div key={a.name} className="border-t border-border py-7">
            <dt className="font-display text-2xl text-foreground md:text-3xl">{a.name}</dt>
            <dd className="mt-2 max-w-[44ch] text-muted-foreground">{a.text}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

/* Principles — plain statements */
export function Principles() {
  const { t } = useLang();
  return (
    <Section label={t.principles.label}>
      <ul className="max-w-4xl space-y-4">
        {t.principles.items.map((p) => (
          <li
            key={p}
            className="font-display text-3xl leading-[1.1] tracking-[-0.02em] text-foreground md:text-5xl"
          >
            {p}
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* Ecosystem */
export function Ecosystem() {
  const { t } = useLang();
  return (
    <Section id="ecosystem" label={t.ecosystem.label}>
      <Heading>{t.ecosystem.title}</Heading>
      <p className="mt-8 max-w-[60ch] text-lg text-muted-foreground">{t.ecosystem.text}</p>

      <div className="mt-16 grid gap-8">
        {t.ecosystem.universities.map((uni, i) => (
          <div
            key={uni.name}
            className={cn(
              "rounded-lg border p-6 hover:scale-up transition-transform duration-300",
              i % 2 === 0 ? "bg-card/50" : "bg-card/30"
            )}
          >
            <h3 className="font-display text-2xl text-foreground md:text-3xl">{uni.name}</h3>
            <p className="mt-2 text-lg text-muted-foreground font-medium">{uni.benefit}</p>
            <ul className="mt-4 grid gap-2 md:grid-cols-2">
              <li className="flex items-start gap-2">
                <span className="text-foreground">•</span>
                <span className="text-muted-foreground">{uni.key1}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-foreground">•</span>
                <span className="text-muted-foreground">{uni.key2}</span>
              </li>
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* SOS EXPERT - Badges, Portals, AI Engines */
export function SosExpert() {
  const { t } = useLang();
  const s = t.sosExpert;
  return (
    <Section id="sos-expert" label={s.label}>
      <Heading>{s.title}</Heading>
      <p className="mt-6 max-w-[60ch] text-lg text-muted-foreground">{s.subtitle}</p>

      <div className="mt-12 max-w-[60ch] space-y-6 text-muted-foreground">
        <p>{s.intro}</p>
      </div>

      {/* Badges Section */}
      <div className="mt-16">
        <h3 className="font-display text-3xl text-foreground md:text-4xl">{s.badgeTitle}</h3>
        <p className="mt-4 max-w-[60ch] text-lg text-muted-foreground">{s.badgeIntro}</p>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {s.badges.map((b) => (
            <div className="rounded-lg border p-5 bg-card/30 hover:scale-up transition-transform duration-300">
              <h4 className="font-display text-xl text-foreground">{b.grade}</h4>
              <p className="mt-1 text-muted-foreground font-medium">{b.level}</p>
              <p className="mt-2 text-sm text-muted-foreground">{b.description}</p>
              <p className="mt-2 text-xs text-muted-foreground/70">
                Finitions: {b.finitions}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Portals Section */}
      <div className="mt-20">
        <h3 className="font-display text-3xl text-foreground md:text-4xl">{s.portals.title}</h3>
        <p className="mt-4 max-w-[60ch] text-lg text-muted-foreground">{s.portals.intro}</p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {s.portals.items.map((p) => (
            <div className="rounded-lg border p-5 hover:scale-up transition-transform duration-300">
              <h4 className="font-display text-xl text-foreground">{p.name}</h4>
              <p className="mt-2 text-muted-foreground">{p.benefit}</p>
              <ul className="mt-3 list-disc list-inside text-sm text-muted-foreground/80 space-y-1">
                {p.features.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* AI Engines Section */}
      <div className="mt-20">
        <h3 className="font-display text-3xl text-foreground md:text-4xl">{s.aiEngines.title}</h3>
        <p className="mt-4 max-w-[60ch] text-lg text-muted-foreground">{s.aiEngines.intro}</p>

        <div className="mt-8 space-y-6">
          {s.aiEngines.engines.map((e) => (
            <div className="border-l-4 border-border pl-6">
              <h4 className="font-display text-2xl text-foreground">{e.name}</h4>
              <p className="mt-1 text-muted-foreground font-medium">{e.purpose}</p>
              <div className="mt-2 grid gap-2 md:grid-cols-2 text-sm">
                <div>
                  <span className="text-muted-foreground font-medium">{s.aiEngines.methodLabel}:</span>
                  <p className="text-muted-foreground">{e.method}</p>
                </div>
                <div>
                  <span className="text-muted-foreground font-medium">{s.aiEngines.outputLabel}:</span>
                  <p className="text-muted-foreground">{e.output}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interoperability Section */}
      <div className="mt-20">
        <h3 className="font-display text-3xl text-foreground md:text-4xl">{s.interoperability.title}</h3>
        <p className="mt-4 max-w-[60ch] text-lg text-muted-foreground">{s.interoperability.intro}</p>

        <div className="mt-8 space-y-4">
          {s.interoperability.flows.map((f, i) => (
            <div
              key={i}
              className={cn(
                "rounded-lg border p-5 hover:scale-up transition-transform duration-300",
                i % 2 === 0 ? "bg-card/30" : "bg-card/20"
              )}
            >
              <div className="flex items-start gap-4">
                <div className="rounded-full bg-card p-2 text-sm font-medium text-foreground">
                  {f.from}
                </div>
                <div className="flex-1">
                  <p className="text-muted-foreground">{f.to}</p>
                  <p className="mt-1 text-sm text-muted-foreground/70">{f.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
