import { useLang } from "@/lib/i18n";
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
        stroke="currentColor"
        strokeWidth="1"
        className="text-trace"
      />
      {LOOP_POINTS.map((point, index) => (
        <g key={point.x + point.y}>
          <circle
            cx={point.x}
            cy={point.y}
            r="4"
            stroke="currentColor"
            className="fill-background text-trace"
          />
          <text
            x={point.x}
            y={point.labelY}
            textAnchor="middle"
            className="fill-foreground font-sans text-sm tracking-normal"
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
          <Heading className="tracking-normal md:text-[2.85rem]">{s.title}</Heading>
          <p className="mt-10 max-w-[68ch] text-lg leading-relaxed text-muted-foreground">
            {s.intro}
          </p>
        </div>
        <ScientificLoop />
      </div>
      <table className="mt-20 block w-full border-collapse text-left md:table">
        <caption className="mb-9 block text-left font-display text-2.5rem leading-snug text-foreground md:table-caption md:text-3.5rem">
          {s.tableTitle}
        </caption>
        <thead className="sr-only md:not-sr-only md:table-header-group">
          <tr className="border-y border-border">
            {s.columns.map((column, index) => (
              <th
                key={column}
                scope="col"
                className={`py-5 px-6 text-sm font-medium ${index === 2 ? "text-muted-foreground" : "text-foreground"}`}
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="block border-t border-border md:table-row-group md:border-t-0">
          {s.methods.map((method) => (
            <tr
              key={method.name}
              className="block border-b border-border py-8 md:table-row md:py-0"
            >
              <th
                scope="row"
                className="block pb-6 align-top font-display text-2.2rem font-normal leading-snug text-foreground md:table-cell md:w-[30%] md:py-8 md:px-6"
              >
                {method.name}
              </th>
              <td className="block pb-6 align-top leading-relaxed text-foreground md:table-cell md:w-[35%] md:py-8 md:px-6">
                <span aria-hidden className="mb-1.5 block text-xs text-muted-foreground md:hidden">
                  {s.columns[1]}
                </span>
                {method.capability}
              </td>
              <td className="block align-top leading-relaxed text-muted-foreground md:table-cell md:w-[35%] md:py-8">
                <span aria-hidden className="mb-1.5 block text-xs md:hidden">
                  {s.columns[2]}
                </span>
                {method.limit}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-12 max-w-[72ch] space-y-6 leading-relaxed text-foreground">
        {s.closing.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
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
          <Heading className="tracking-normal">{e.title}</Heading>
          <p className="mt-10 max-w-[68ch] text-lg leading-relaxed text-muted-foreground">
            {e.intro}
          </p>
        </div>
        <dl className="border-t border-border">
          {e.items.map((item) => (
            <div key={item.title} className="border-b border-border py-9">
              <dt className="font-display text-2.2rem font-semibold leading-snug text-foreground">
                {item.title}
              </dt>
              <dd className="mt-4 max-w-[68ch] leading-relaxed text-muted-foreground">
                {item.text}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="mt-20 max-w-4xl font-display text-2.5rem leading-snug text-foreground md:text-3.5rem">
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
      <Heading className="tracking-normal">{s.title}</Heading>
      <p className="mt-10 max-w-[72ch] text-lg leading-relaxed text-muted-foreground">{s.intro}</p>
      <dl className="mt-16 grid gap-y-10 md:grid-cols-3">
        {s.items.map((item) => (
          <div
            key={item.title}
            className="border-t border-border pt-8 md:border-t-0 md:border-l md:px-8 md:pt-0 md:first:border-l-0 md:first:pl-0 md:last:pr-0"
          >
            <dt className="font-display text-2.2rem text-foreground md:text-2.5rem">{item.title}</dt>
            <dd className="mt-5 max-w-[62ch] leading-relaxed text-muted-foreground">{item.text}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-20 max-w-4xl font-display text-2.5rem leading-snug text-foreground md:text-3.5rem">
        {s.closing}
      </p>
    </Section>
  );
}

export function MaturityNote() {
  const { t } = useLang();
  return <p className="pb-12 text-sm leading-relaxed text-muted-foreground">{t.footer.vision}</p>;
}
