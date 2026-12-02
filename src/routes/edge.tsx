import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/landing/Contact";
import { PageShell, PlatformHero } from "@/components/landing/PageShell";
import { Heading, Section } from "@/components/landing/Trace";
import { useLang } from "@/lib/i18n";

const TITLE = "Green Edge Tiny Engine — IA frugale et Edge | OXTONIA";
const DESCRIPTION =
  "Portez l'intelligence sur les systèmes Edge et environnements contraints grâce au TinyML et à l'exécution locale mesurée.";

export const Route = createFileRoute("/edge")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
  }),
  component: EdgePage,
});

function EdgePage() {
  const { t } = useLang();
  const p = t.pages.edge;

  return (
    <PageShell>
      <PlatformHero
        label={p.label}
        title={p.title}
        intro={p.intro}
        imageSrc="/images/edge-tiny.svg"
        imageAlt={p.imageAlt}
      />

      <Section id="capabilities" label={p.capabilities.label}>
        <Heading>{p.capabilities.title}</Heading>
        <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <p className="text-muted-foreground">{p.capabilities.intro}</p>
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-subtle">
                {p.capabilities.sublabel}
              </p>
              <div className="mt-4 space-y-4">
                {p.capabilities.items.map((item) => (
                  <div key={item.title} className="rounded-xl border border-border bg-card p-5">
                    <h3 className="text-base font-medium text-foreground">{item.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="self-start rounded-xl border border-border bg-card p-6">
            <h3 className="text-xl font-medium text-foreground">{p.capabilities.specsTitle}</h3>
            <dl className="mt-6 space-y-4 border-t border-border pt-6">
              {p.capabilities.specs.map((spec) => (
                <div key={spec.term}>
                  <dt className="text-sm font-medium text-foreground">{spec.term}</dt>
                  <dd className="mt-1 text-sm text-muted-foreground">{spec.def}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      <Section id="usecases" label={p.useCases.label}>
        <Heading>{p.useCases.title}</Heading>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {p.useCases.items.map((useCase) => (
            <article
              key={useCase.title}
              className="rounded-xl border border-border bg-card p-6 transition-colors duration-200 hover:border-[var(--hairline-strong)] hover:bg-secondary"
            >
              <h3 className="text-lg font-medium text-foreground">{useCase.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {useCase.description}
              </p>
              <p className="mt-4 font-mono text-xs text-subtle">{useCase.metrics}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="performance" label={p.performance.label}>
        <Heading>{p.performance.title}</Heading>
        <div className="mt-12 grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <p className="text-muted-foreground">{p.performance.intro}</p>
            <div>
              <h3 className="text-lg font-medium text-foreground">{p.performance.metricsTitle}</h3>
              <div className="mt-4 space-y-4">
                {p.performance.metrics.map((m) => (
                  <div key={m.metric} className="rounded-xl border border-border bg-card p-5">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-sm font-medium text-foreground">{m.metric}</span>
                      <span className="font-mono text-xs text-primary-hover">{m.value}</span>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">{m.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="text-xl font-medium text-foreground">{p.performance.runtimesTitle}</h3>
              <ul className="mt-4 grid grid-cols-2 gap-3">
                {p.performance.runtimes.map((runtime) => (
                  <li
                    key={runtime}
                    className="rounded-lg border border-border bg-secondary px-3 py-2 text-center font-mono text-xs text-muted-foreground"
                  >
                    {runtime}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="text-xl font-medium text-foreground">{p.performance.deployTitle}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.performance.deployText}</p>
              <ol className="mt-4 space-y-3">
                {p.performance.deploySteps.map((step, i) => (
                  <li key={step} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/15 font-mono text-xs font-medium text-primary-hover">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </Section>

      <Contact title={p.contactTitle} subtitle={p.contactSubtitle} />
    </PageShell>
  );
}
