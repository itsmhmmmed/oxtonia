import { useLang } from "@/lib/i18n";
import {
  EthicalDecisionIllustration,
  SovereigntyIllustration,
} from "./SectionIllustrations";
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
        stroke="var(--ink-subtle)"
        strokeWidth="1"
      />
      {LOOP_POINTS.map((point, index) => (
        <g key={point.x + point.y}>
          <circle
            cx={point.x}
            cy={point.y}
            r="6"
            fill="var(--surface-2)"
            stroke="var(--hairline-strong)"
          />
          <circle
            cx={point.x}
            cy={point.y}
            r="2"
            fill="var(--ink-muted)"
          />
          <text
            x={point.x}
            y={point.labelY}
            textAnchor="middle"
            className="fill-muted-foreground font-mono text-xs uppercase"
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
      <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        <div>
          <Heading>{s.title}</Heading>
          <p className="mt-6 max-w-[68ch] leading-relaxed text-muted-foreground">
            {s.intro}
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-6">
          <ScientificLoop />
        </div>
      </div>

      {/* Simple method table */}
      <div className="mt-12">
        <div className="rounded-xl border border-border bg-card p-6 md:p-8">
          <h3
            id="science-methods-title"
            className="mb-6 text-left text-2xl leading-[1.15] tracking-[-1px] text-foreground"
          >
            {s.tableTitle}
          </h3>
          <div
            className="grid md:grid-cols-3"
            role="table"
            aria-labelledby="science-methods-title"
          >
            {/* Header */}
            <div className="col-span-3 hidden border-b border-border pb-3 md:grid md:grid-cols-3" role="row">
              {s.columns.map((column) => (
                <div key={column} className="px-4 font-mono text-[13px] text-subtle uppercase first:pl-0" role="columnheader">
                  {column}
                </div>
              ))}
            </div>
            {s.methods.map((method) => (
              <div key={method.name} className="contents" role="row">
                <div className="border-b border-border py-5 md:px-4 md:pl-0" role="cell">
                  <span className="font-mono text-[13px] text-subtle uppercase md:hidden">{s.columns[0]}:</span>
                  <p className="mt-2 text-xl font-medium leading-[1.3] tracking-[-0.3px] text-foreground md:mt-0">
                    {method.name}
                  </p>
                </div>
                <div className="border-b border-border py-5 md:px-4" role="cell">
                  <span className="font-mono text-[13px] text-subtle uppercase md:hidden">{s.columns[1]}:</span>
                  <p className="mt-2 leading-relaxed text-muted-foreground md:mt-0">{method.capability}</p>
                </div>
                <div className="border-b border-border py-5 md:px-4" role="cell">
                  <span className="font-mono text-[13px] text-subtle uppercase md:hidden">{s.columns[2]}:</span>
                  <p className="mt-2 leading-relaxed text-muted-foreground md:mt-0">{method.limit}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 max-w-[72ch] space-y-4 leading-relaxed text-muted-foreground">
        {s.closing.map((paragraph) => (
          <p key={paragraph} className="rounded-xl border border-border bg-card p-6">{paragraph}</p>
        ))}
      </div>
      <p className="mt-6 text-sm text-subtle">{s.note}</p>
    </Section>
  );
}

export function Ethics() {
  const { t } = useLang();
  const e = t.ethics;
  return (
    <Section id="ethique" label={e.label}>
      <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        <div className="lg:sticky lg:top-24">
          <Heading>{e.title}</Heading>
          <p className="mt-6 max-w-[68ch] leading-relaxed text-muted-foreground">
            {e.intro}
          </p>
          <EthicalDecisionIllustration />
        </div>
        <div className="space-y-4">
          {e.items.map((item) => (
            <div key={item.title} className="rounded-xl border border-border bg-card p-6 transition-colors duration-200 hover:bg-secondary">
              <dt className="text-2xl leading-[1.15] tracking-[-1px] text-foreground">
                {item.title}
              </dt>
              <dd className="mt-4 max-w-[68ch] leading-relaxed text-muted-foreground">{item.text}</dd>
            </div>
          ))}
        </div>
      </div>
      <p className="mt-12 max-w-4xl text-2xl leading-[1.3] tracking-[-0.3px] text-foreground md:text-3xl md:tracking-[-1px]">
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
        <p className="mt-6 max-w-[72ch] leading-relaxed text-muted-foreground">{s.intro}</p>
      </div>
      <SovereigntyIllustration />
      <dl className="mt-12 grid gap-4 md:grid-cols-3">
        {s.items.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-border bg-card p-6 transition-colors duration-200 hover:bg-secondary"
          >
            <dt className="text-2xl leading-[1.15] tracking-[-1px] text-foreground">{item.title}</dt>
            <dd className="mt-4 max-w-[62ch] leading-relaxed text-muted-foreground">{item.text}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-12 max-w-4xl text-2xl leading-[1.3] tracking-[-0.3px] text-foreground md:text-3xl md:tracking-[-1px]">
        {s.closing}
      </p>
    </Section>
  );
}

export function MaturityNote() {
  const { t } = useLang();
  return (
    <p className="max-w-3xl pb-12 text-sm leading-relaxed text-subtle">
      {t.footer.vision}
    </p>
  );
}
