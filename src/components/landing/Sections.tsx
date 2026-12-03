import { useId, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PLATFORM_ROUTES, VIDEO_EMBED_URL, useLang } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";
import { LAB_GLYPHS } from "./LabGlyphs";
import {
  EngineIllustration,
  ModeIllustration,
  PlatformDiagram,
  ProblemIllustration,
  StoryIllustration,
} from "./LandingVisuals";
import { PLATFORM_ART } from "./PlatformArt";
import {
  SosEngineIllustration,
  SosExpertJourney,
  SosFinishIllustration,
  SosGradeMatrix,
  SosPeopleIllustration,
  SosPortalIllustration,
  SosTaxonomyIllustration,
} from "./SosExpertVisuals";
import { Heading, Section } from "./Trace";

/* Problem — a plain text block */
export function Problem() {
  const { t } = useLang();
  return (
    <Section id="problem" label={t.problem.label}>
      <Heading>{t.problem.title}</Heading>
      <div className="mt-12 grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        <div className="space-y-12">
          {t.problem.items.map((item) => (
            <div key={item.title}>
              <h3 className="text-2xl leading-[1.15] tracking-[-1px] text-foreground md:text-[2rem]">{item.title}</h3>
              <p className="mt-4 max-w-[60ch] leading-relaxed text-muted-foreground">{item.text}</p>
            </div>
          ))}
        </div>
        <div className="overflow-hidden rounded-2xl border border-border bg-card p-3 md:p-5">
          <ProblemIllustration />
        </div>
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
      <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        <div>
          <Heading>{c.title}</Heading>
          <p className="mt-8 max-w-[58ch] text-xl leading-relaxed tracking-[-0.3px] text-foreground md:text-2xl">
            {c.quote}
          </p>
          <p className="mt-8 text-sm text-subtle">{c.paradigmsLabel}</p>
          <ul className="mt-4 flex flex-wrap border-l border-border">
            {c.paradigms.map((p) => (
              <li
                key={p}
                className="border-r border-border px-4 py-2 text-sm text-muted-foreground"
              >
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-border bg-card p-6 lg:mt-12">
          <div className="mb-6 overflow-hidden rounded-lg border border-border bg-background px-2 py-3">
            <EngineIllustration />
          </div>
          <h3 className="text-2xl leading-[1.15] tracking-[-1px] text-foreground">{c.engineTitle}</h3>
          <p className="mt-4 max-w-[52ch] text-muted-foreground">{c.engineText}</p>
          <dl className="mt-8 border-t border-border">
            {c.engineFeatures.map((f) => (
              <div key={f.title} className="border-b border-border py-4">
                <dt className="font-medium text-foreground">{f.title}</dt>
                <dd className="mt-2 max-w-[52ch] text-sm text-muted-foreground">{f.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}

/* Labs — a full-width directory; rows open on click */
export function Labs({ showPlatformDiagram = false }: { showPlatformDiagram?: boolean }) {
  const { t } = useLang();
  const [open, setOpen] = useState<number | null>(null);
  const baseId = useId();
  return (
    <Section id="labs" label={t.labs.label}>
      <Heading>{t.labs.title}</Heading>
      <p className="mt-6 max-w-[60ch] text-muted-foreground">{t.labs.subtitle}</p>
      {showPlatformDiagram && <PlatformDiagram platform="aiModelFactory" />}

      <ul className="mt-12 border-t border-border">
        {t.labs.items.map((lab, i) => {
          const Glyph = LAB_GLYPHS[i];
          const isOpen = open === i;
          const panelId = `${baseId}-lab-${i}`;
          return (
            <li
              key={lab.name}
              className={cn(
                "border-b border-l-2 border-border transition-colors duration-200",
                isOpen ? "border-l-primary bg-card" : "border-l-transparent hover:bg-card",
              )}
            >
              <h3 className="font-sans">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="group grid w-full cursor-pointer grid-cols-[2rem_1fr_1.25rem] items-start gap-x-4 gap-y-2 px-4 py-6 text-left md:grid-cols-[2rem_minmax(0,17rem)_1fr_1.25rem] md:items-center md:gap-x-6 md:px-6"
                >
                  {Glyph && (
                    <Glyph
                      className={cn(
                        "h-8 w-8 transition-colors duration-200",
                        isOpen
                          ? "text-foreground"
                          : "text-subtle group-hover:text-foreground",
                      )}
                    />
                  )}
                  <span className="text-xl font-medium leading-[1.3] tracking-[-0.3px] text-foreground">
                    {lab.name}
                  </span>
                  <span className="col-start-2 row-start-2 text-sm text-muted-foreground md:col-start-3 md:row-start-1">
                    {lab.question}
                  </span>
                  <span
                    aria-hidden
                    className={cn(
                      "relative col-start-3 row-start-1 mt-2 h-3 w-3 justify-self-end transition-transform duration-200 motion-reduce:transition-none md:col-start-4 md:mt-0",
                      isOpen && "rotate-45",
                    )}
                  >
                    <span className="absolute top-1/2 left-0 h-px w-3 bg-subtle" />
                    <span className="absolute top-0 left-1/2 h-3 w-px bg-subtle" />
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
                  <div className="px-4 pb-8 pt-2 md:px-6 md:pl-[4.5rem]">
                    <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
                      <div>
                        {Glyph && (
                          <div
                            aria-hidden="true"
                            className="relative mb-6 flex h-32 items-center justify-center overflow-hidden rounded-xl border border-border bg-background text-primary"
                          >
                            <span className="absolute h-24 w-24 rounded-full border border-border" />
                            <span className="absolute h-16 w-16 rounded-full border border-primary/30" />
                            <Glyph className="relative h-12 w-12" />
                          </div>
                        )}
                        <p className="max-w-[62ch] leading-relaxed text-muted-foreground">{lab.intro}</p>
                      </div>
                      <div>
                        <h4 className="text-xl leading-[1.3] tracking-[-0.3px] text-foreground">{t.labs.exploreTitle}</h4>
                        <ul className="mt-4 border-t border-border">
                          {lab.explore.map((item) => (
                            <li key={item} className="border-b border-border py-4 text-sm text-muted-foreground">{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="mt-8 border-t border-border pt-6">
                      <h4 className="font-sans text-base font-medium text-foreground">{t.labs.cautionTitle}</h4>
                      <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-muted-foreground">{lab.caution}</p>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-6 text-sm leading-relaxed text-subtle">{t.labs.note}</p>
    </Section>
  );
}

/* Video */
export function Video() {
  const { t } = useLang();
  return (
    <Section id="video" label={t.video.label}>
      <Heading>{t.video.title}</Heading>
      <div className="mt-12 aspect-video max-w-5xl overflow-hidden rounded-2xl border border-border bg-card">
        {VIDEO_EMBED_URL ? (
          <iframe
            src={VIDEO_EMBED_URL}
            title={t.video.playLabel}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div className="flex h-full w-full items-end p-6 md:p-12">
            <p className="text-subtle">{t.video.placeholder}</p>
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
    <Section id="modes" label={t.modes.label}>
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
              "-mb-px cursor-pointer border-b py-3 font-mono text-[13px] font-medium transition-colors duration-200",
              active === i
                ? "border-foreground text-foreground"
                : "border-transparent text-subtle hover:text-foreground",
            )}
          >
            {m.name}
          </button>
        ))}
      </div>
      {mode && (
        <div
          key={active}
          id="mode-panel"
          role="tabpanel"
          aria-labelledby={`mode-tab-${active}`}
          className="animate-fade-in-up grid gap-8 pt-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12"
        >
          <div className="grid gap-8 md:grid-cols-2">
            <p className="max-w-[34ch] text-2xl leading-[1.3] tracking-[-0.3px] text-foreground">
              {mode.lead}
            </p>
            <ul className="border-t border-border">
              {mode.points.map((p) => (
                <li key={p} className="border-b border-border py-4 text-muted-foreground">
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <ModeIllustration active={active} />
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
    <Section id="traceability" label={t.trace.label}>
      <Heading>{t.trace.title}</Heading>
      <ol className="mt-12 flex max-w-5xl flex-col md:flex-row">
        {steps.map((step, i) => {
          const last = i === steps.length - 1;
          return (
            <li
              key={step}
              className={cn(
                "relative flex gap-6 md:flex-col md:gap-6",
                last ? "md:flex-none" : "pb-12 md:flex-1 md:pb-0",
              )}
            >
              {!last && (
                <span
                  aria-hidden
                  className="absolute top-[1.8rem] -bottom-3 left-2.5 w-px -translate-x-1/2 bg-border md:hidden"
                />
              )}
              <div className="flex items-center md:w-full">
                <span
                  aria-hidden
                  className={cn(
                    "mt-2 h-3.5 w-3.5 shrink-0 rounded-full border border-subtle md:mt-0",
                    last && "bg-muted-foreground",
                  )}
                />
                {!last && (
                  <span aria-hidden className="hidden h-px flex-1 bg-border md:block" />
                )}
              </div>
              <span className="pr-8 text-xl font-medium leading-[1.3] tracking-[-0.3px] text-foreground md:text-2xl">{step}</span>
            </li>
          );
        })}
      </ol>

      <div className="mt-16 max-w-4xl rounded-xl border border-border bg-card p-6">
        <p className="leading-relaxed text-muted-foreground">{t.trace.fairIntro}</p>
        <dl className="mt-6 grid grid-cols-2 border-t border-border md:grid-cols-4">
          {t.trace.fair.map((f) => (
            <div key={f.letter} className="border-b border-border py-6 pr-6 md:border-b-0">
              <dt className="font-mono text-3xl font-medium text-foreground">{f.letter}</dt>
              <dd className="mt-2 font-mono text-[13px] text-subtle">{f.word}</dd>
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
      <dl className="mt-12 grid max-w-5xl gap-x-12 md:grid-cols-2">
        {t.audience.items.map((a) => (
          <div key={a.name} className="border-t border-border py-6">
            <dt className="text-2xl leading-[1.15] tracking-[-1px] text-foreground">{a.name}</dt>
            <dd className="mt-3 max-w-[50ch] text-muted-foreground">{a.text}</dd>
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
      <ul className="max-w-4xl space-y-6">
        {t.principles.items.map((p) => (
          <li
            key={p}
            className="text-3xl leading-[1.15] tracking-[-1px] text-foreground md:text-5xl md:tracking-[-2px]"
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
  const { theme } = useTheme();
  return (
    <Section id="ecosystem" label={t.ecosystem.label}>
      <Heading>{t.ecosystem.title}</Heading>
      <p className="mt-6 max-w-[62ch] text-muted-foreground">{t.ecosystem.text}</p>

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {t.ecosystem.universities.map((uni, i) => {
          const route = PLATFORM_ROUTES[i];
          const artwork = route ? PLATFORM_ART[route.key] : undefined;
          const cardContent = (
            <div className="flex h-full flex-col justify-between gap-6">
              <div>
                {artwork && (
                  <div
                    aria-hidden="true"
                    className="mb-6 aspect-[2.4/1] overflow-hidden rounded-lg border border-border bg-background"
                  >
                    <img
                      src={theme === "light" ? artwork.lightSrc : artwork.src}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className={cn(
                        "h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] group-focus-visible:scale-[1.04] motion-reduce:scale-100 motion-reduce:transition-none",
                        artwork.offset,
                      )}
                    />
                  </div>
                )}
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-2xl leading-[1.15] tracking-[-1px] text-foreground transition-colors duration-200 group-hover:text-primary-hover">
                    {uni.name}
                  </h3>
                  <ArrowUpRight
                    aria-hidden
                    className="h-5 w-5 shrink-0 text-subtle transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                  />
                </div>
                <p className="mt-3 font-medium text-muted-foreground">{uni.benefit}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  <li className="flex items-start gap-2 rounded-full border border-border bg-secondary px-3 py-1.5 text-[13px]">
                    <span className="text-subtle">•</span>
                    <span className="text-muted-foreground">{uni.key1}</span>
                  </li>
                  <li className="flex items-start gap-2 rounded-full border border-border bg-secondary px-3 py-1.5 text-[13px]">
                    <span className="text-subtle">•</span>
                    <span className="text-muted-foreground">{uni.key2}</span>
                  </li>
                </ul>
              </div>
              <span className="font-mono text-xs text-primary transition-colors duration-200 group-hover:text-primary-hover">
                {uni.link}
              </span>
            </div>
          );

          return route ? (
            <Link
              key={uni.name}
              to={route.href}
              className="group block rounded-xl border border-border bg-card p-6 transition-colors duration-200 hover:border-[var(--hairline-strong)] hover:bg-secondary"
            >
              {cardContent}
            </Link>
          ) : (
            <div
              key={uni.name}
              className="group rounded-xl border border-border bg-card p-6 transition-colors duration-200 hover:bg-secondary"
            >
              {cardContent}
            </div>
          );
        })}
      </div>
    </Section>
  );
}

/* Three user stories & four value dimensions (Vision doc Studio 01 & Notre Différence) */
export function UserStories() {
  const { t } = useLang();
  const h = t.pages.home;
  return (
    <Section id="stories" label={h.storiesLabel}>
      <Heading>{h.storiesTitle}</Heading>
      <p className="mt-6 max-w-[62ch] text-muted-foreground">{h.storiesIntro}</p>
      <div className="mt-12 grid gap-4 lg:grid-cols-3">
        {h.stories.map((story, index) => (
          <article
            key={story.title}
            className="group rounded-xl border border-border bg-card p-6 transition-colors duration-200 hover:border-[var(--hairline-strong)] hover:bg-secondary"
          >
            <StoryIllustration index={index} />
            <p className="font-mono text-xs text-primary-hover">{story.actor}</p>
            <h3 className="mt-3 text-xl font-medium text-foreground">{story.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{story.text}</p>
          </article>
        ))}
      </div>

      <div className="mt-16">
        <p className="font-mono text-xs uppercase tracking-wider text-subtle">{h.valueLabel}</p>
        <h3 className="mt-3 text-2xl font-medium text-foreground">{h.valueTitle}</h3>
        <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {h.values.map((v) => (
            <div key={v.name} className="rounded-xl border border-border bg-card p-5">
              <dt className="text-base font-medium text-foreground">{v.name}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}

/* SOS EXPERT - Finishes, Grades/Steps, Taxonomy, Portals, AI Engines */
export function SosExpert() {
  const { t } = useLang();
  const s = t.sosExpert;
  return (
    <Section id="sos-expert" label={s.label}>
      <Heading>{s.title}</Heading>
      <p className="mt-6 max-w-[68ch] text-muted-foreground">{s.subtitle}</p>

      <blockquote className="mt-8 max-w-[62ch] border-l-2 border-primary pl-4 text-lg leading-relaxed text-foreground">
        {s.intro}
      </blockquote>

      <SosPeopleIllustration />
      <SosExpertJourney />

      {/* Badges, Finishes, Grades & Steps */}
      <div className="mt-12">
        <h3 className="text-[2rem] leading-[1.15] tracking-[-1px] text-foreground">{s.badgeTitle}</h3>
        <p className="mt-4 max-w-[68ch] text-muted-foreground">{s.badgeIntro}</p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {s.finishes.map((b, index) => (
            <div
              key={b.grade}
              className="rounded-xl border border-border bg-card p-6 transition-colors duration-200 hover:border-[var(--hairline-strong)] hover:bg-secondary"
            >
              <SosFinishIllustration index={index} />
              <h4 className="font-mono text-xl leading-[1.3] tracking-[-0.3px] text-primary-hover">
                {b.grade}
              </h4>
              <p className="mt-2 font-medium text-foreground">{b.level}</p>
              <p className="mt-4 text-sm text-muted-foreground">{b.description}</p>
              <p className="mt-4 font-mono text-[13px] text-subtle">
                {s.finitionsLabel}: {b.finitions}
              </p>
            </div>
          ))}
        </div>

        <SosGradeMatrix label={s.badgeIntro} />

        <div className="mt-8 rounded-xl border border-border bg-card p-6">
          <h4 className="text-lg font-medium text-foreground">{s.taxonomyTitle}</h4>
          <ul className="mt-4 grid gap-3 md:grid-cols-2">
            {s.taxonomyFamilies.map((fam, index) => (
              <li
                key={fam}
                className="flex items-start gap-3 rounded-lg border border-border bg-background p-4 text-sm leading-relaxed text-muted-foreground"
              >
                <SosTaxonomyIllustration index={index} />
                <span>{fam}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 border-t border-border pt-4 text-xs leading-relaxed text-subtle">
            {s.taxonomyNote}
          </p>
        </div>
      </div>

      {/* Portals Section */}
      <div className="mt-12">
        <h3 className="text-[2rem] leading-[1.15] tracking-[-1px] text-foreground">{s.portals.title}</h3>
        <p className="mt-4 max-w-[62ch] text-muted-foreground">{s.portals.intro}</p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {s.portals.items.map((p, index) => (
            <div
              key={p.name}
              className="rounded-xl border border-border bg-card p-6 transition-colors duration-200 hover:border-[var(--hairline-strong)] hover:bg-secondary"
            >
              <SosPortalIllustration index={index} />
              <h4 className="text-xl leading-[1.3] tracking-[-0.3px] text-foreground">{p.name}</h4>
              <p className="mt-2 text-muted-foreground">{p.benefit}</p>
              <ul className="mt-4 list-inside list-disc space-y-2 text-sm text-muted-foreground">
                {p.features.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* AI Engines Section */}
      <div className="mt-12">
        <h3 className="text-[2rem] leading-[1.15] tracking-[-1px] text-foreground">{s.aiEngines.title}</h3>
        <p className="mt-4 max-w-[62ch] text-muted-foreground">{s.aiEngines.intro}</p>

        <div className="mt-8 space-y-4">
          {s.aiEngines.engines.map((e, index) => (
            <div key={e.name} className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-start gap-4">
                <SosEngineIllustration index={index} />
                <div className="min-w-0 flex-1">
                  <h4 className="text-xl leading-[1.3] tracking-[-0.3px] text-foreground">{e.name}</h4>
                  <p className="mt-2 font-medium text-muted-foreground">{e.purpose}</p>
                </div>
              </div>
              <div className="mt-5 grid gap-4 border-t border-border pt-5 text-sm md:grid-cols-2">
                <div className="space-y-1">
                  <span className="font-medium text-foreground">{s.aiEngines.methodLabel}:</span>
                  <p className="leading-relaxed text-muted-foreground">{e.method}</p>
                </div>
                <div className="space-y-1">
                  <span className="font-medium text-foreground">{s.aiEngines.outputLabel}:</span>
                  <p className="leading-relaxed text-muted-foreground">{e.output}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interoperability Section */}
      <div className="mt-12">
        <h3 className="text-[2rem] leading-[1.15] tracking-[-1px] text-foreground">{s.interoperability.title}</h3>
        <p className="mt-4 max-w-[62ch] text-muted-foreground">{s.interoperability.intro}</p>

        <div className="mt-8 space-y-4">
          {s.interoperability.flows.map((f, i) => (
            <div
              key={i}
              className="rounded-xl border border-border bg-card p-6 transition-colors duration-200 hover:bg-secondary"
            >
              <div className="flex items-start gap-4">
                <div className="rounded-full border border-border bg-card px-3 py-1.5 font-mono text-[13px] font-medium text-muted-foreground">
                  {f.from}
                </div>
                <div className="flex-1">
                  <p className="text-muted-foreground">{f.to}</p>
                  <p className="mt-2 text-sm text-subtle">{f.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
