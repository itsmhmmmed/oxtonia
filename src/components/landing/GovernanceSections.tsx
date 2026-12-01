import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Heading, Section } from "./Trace";

const LOOP_POINTS = [
  { x: 200, y: 60, labelY: 35 },
  { x: 320, y: 140, labelY: 45 },
  { x: 280, y: 250, labelY: 290 },
  { x: 120, y: 250, labelY: 290 },
  { x: 80, y: 140, labelY: 45 },
];

function ScientificLoop() {
  const { t } = useLang();
  return (
    <svg
      viewBox="0 0 400 330"
      role="img"
      aria-label={t.science.loopLabel}
      className="w-full max-w-lg justify-self-start self-center"
    >
      <path
        d="M200 60 C260 60 320 80 320 140 S330 225 280 250 S170 280 120 250 S80 195 80 140 S140 60 200 60 Z"
        fill="none"
        stroke="var(--trace)"
        strokeWidth="2"
      />
      {LOOP_POINTS.map((point, index) => (
        <g key={point.x + point.y}>
          <circle
            cx={point.x}
            cy={point.y}
            r="6"
            fill="var(--trace)"
          />
          <circle
            cx={point.x}
            cy={point.y}
            r="3"
            fill="var(--signal)"
          />
          <text
            x={point.x}
            y={point.labelY}
            textAnchor="middle"
            className="fill-foreground font-sans text-sm font-medium tracking-wide uppercase"
          >
            {t.science.loop[index]}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function Science() {
  const { t } = useLang();
  const s = t.science;
  return (
    <Section id="science" label={s.label}>
      <div className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-32">
        <div>
          <Heading>{s.title}</Heading>
          <p className="mt-10 max-w-[68ch] text-lg leading-relaxed text-muted-foreground md:text-xl">
            {s.intro}
          </p>
        </div>
        <div className="relative">
          <ScientificLoop />
        </div>
      </div>

      {/* Simple method table */}
      <div className="mt-20 space-y-6">
        <div className="rounded-xl border p-6 md:p-8 bg-card/30">
          <caption className="mb-6 block text-left font-display text-3rem leading-snug text-foreground md:text-4rem">
            {s.tableTitle}
          </caption>
          <div className="grid gap-4 md:grid-cols-3" role="table">
            {/* Header */}
            <div className="col-span-3 hidden md:grid md:grid-cols-3 gap-4 pb-4 border-b border-border">
              {s.columns.map((column, index) => (
                <div key={column} className="font-semibold text-sm text-foreground uppercase tracking-wider" role="columnheader">
                  {column}
                </div>
              ))}
            </div>
            {s.methods.map((method, i) => (
              <div key={method.name} className="contents" role="row">
                <div className="border border-border p-5 md:p-6 hover:scale-up transition-transform duration-300" role="cell">
                  <span className="text-xs text-muted-foreground uppercase tracking-wider md:hidden">{s.columns[0]}:</span>
                  <p className="font-display text-2.2rem font-normal leading-snug text-foreground md:text-2.5rem">
                    {method.name}
                  </p>
                </div>
                <div className="border border-border p-5 md:p-6" role="cell">
                  <span className="text-xs text-muted-foreground uppercase tracking-wider md:hidden">{s.columns[1]}:</span>
                  <p className="text-foreground leading-relaxed">{method.capability}</p>
                </div>
                <div className="border border-border p-5 md:p-6" role="cell">
                  <span className="text-xs text-muted-foreground uppercase tracking-wider md:hidden">{s.columns[2]}:</span>
                  <p className="text-muted-foreground leading-relaxed">{method.limit}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-12 max-w-[72ch] space-y-6 leading-relaxed text-foreground">
        {s.closing.map((paragraph, i) => (
          <p key={paragraph} className="border border-border p-6">{paragraph}</p>
        ))}
      </div>
      <p className="mt-8 text-sm text-muted-foreground">{s.note}</p>
    </Section>
  );
}

export function Ethics() {
  const { t } = useLang();
  const e = t.ethics;
  return (
    <Section id="ethique" label={e.label}>
      <div className="grid items-start gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-28">
        <div className="lg:sticky lg:top-24">
          <Heading>{e.title}</Heading>
          <p className="mt-10 max-w-[68ch] text-lg leading-relaxed text-muted-foreground md:text-xl">
            {e.intro}
          </p>
        </div>
        <div className="space-y-4">
          {e.items.map((item, i) => (
            <div key={item.title} className="rounded-xl border p-8 hover:scale-up transition-transform duration-300">
              <dt className="font-display text-2.5rem font-semibold leading-snug text-foreground">
                {item.title}
              </dt>
              <dd className="mt-5 max-w-[68ch] leading-relaxed text-muted-foreground">{item.text}</dd>
            </div>
          ))}
        </div>
      </div>
      <p className="mt-20 max-w-4xl font-display text-3rem leading-snug text-foreground md:text-4rem">
        {e.closing}
      </p>
    </Section>
  );
}

export function Sovereignty() {
  const { t } = useLang();
  const s = t.sovereignty;
  return (
    <Section id="souverainete" label={s.label}>
      <div>
        <Heading>{s.title}</Heading>
        <p className="mt-10 max-w-[72ch] text-lg leading-relaxed text-muted-foreground md:text-xl">{s.intro}</p>
      </div>
      <dl className="mt-16 grid gap-8 md:grid-cols-3">
        {s.items.map((item, i) => (
          <div
            key={item.title}
            className="rounded-xl border p-8 hover:scale-up transition-transform duration-300"
          >
            <dt className="font-display text-2.5rem text-foreground md:text-3rem">{item.title}</dt>
            <dd className="mt-6 max-w-[62ch] leading-relaxed text-muted-foreground">{item.text}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-20 max-w-4xl font-display text-3rem leading-snug text-foreground md:text-4rem">
        {s.closing}
      </p>
    </Section>
  );
}

export function MaturityNote() {
  const { t } = useLang();
  return (
    <p className="pb-12 text-base leading-relaxed text-muted-foreground text-center">
      {t.footer.vision}
    </p>
  );
}