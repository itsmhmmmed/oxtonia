import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/landing/Contact";
import { PageShell, PlatformHero } from "@/components/landing/PageShell";
import { Heading, Section } from "@/components/landing/Trace";
import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/i18n";

const TITLE = "Research Platform — Plateforme scientifique | OXTONIA";
const DESCRIPTION =
  "Organisez vos projets, publications et collaborations scientifiques dans un environnement dédié aux chercheurs et aux laboratoires.";

export const Route = createFileRoute("/research")({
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
  component: ResearchPage,
});

function ResearchPage() {
  const { t } = useLang();
  const p = t.pages.research;

  return (
    <PageShell>
      <PlatformHero
        label={p.label}
        title={p.title}
        intro={p.intro}
        imageSrc="/images/research.svg"
        imageAlt={p.imageAlt}
      />

      <Section id="projects" label={p.projects.label}>
        <Heading>{p.projects.title}</Heading>
        <p className="mt-6 max-w-[62ch] text-muted-foreground">{p.projects.intro}</p>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4">
            {p.projects.items.map((project) => (
              <article
                key={project.title}
                className="rounded-xl border border-border bg-card p-6 transition-colors duration-200 hover:border-[var(--hairline-strong)] hover:bg-secondary"
              >
                <span className="inline-block rounded-full border border-border bg-secondary px-3 py-1 font-mono text-xs text-primary-hover">
                  {project.status}
                </span>
                <h3 className="mt-3 text-xl font-medium text-foreground">{project.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
              </article>
            ))}
          </div>

          <div className="self-start rounded-xl border border-border bg-card p-6">
            <h3 className="text-xl font-medium text-foreground">{p.projects.lifecycleTitle}</h3>
            <ol className="mt-6 space-y-4">
              {p.projects.lifecycle.map((step, i) => (
                <li key={step.stage} className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/15 font-mono text-xs font-medium text-primary-hover">
                    {i + 1}
                  </span>
                  <div className="text-sm">
                    <span className="font-medium text-foreground">{step.stage}</span>
                    <span className="text-muted-foreground"> — {step.detail}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      <Section id="publications" label={p.publications.label}>
        <Heading>{p.publications.title}</Heading>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {p.publications.items.map((pub) => (
            <article
              key={pub.title}
              className="rounded-xl border border-border bg-card p-6 transition-colors duration-200 hover:border-[var(--hairline-strong)] hover:bg-secondary"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-base font-medium text-foreground">{pub.title}</h3>
                <span className="shrink-0 rounded-full border border-border bg-secondary px-2.5 py-0.5 font-mono text-xs text-muted-foreground">
                  {pub.status}
                </span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{pub.authors}</p>
              <p className="mt-1 font-mono text-xs text-subtle">{pub.venue}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="collaboration" label={p.collaboration.label}>
        <Heading>{p.collaboration.title}</Heading>
        <div className="mt-12 grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <p className="text-muted-foreground">{p.collaboration.intro}</p>
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-subtle">
                {p.collaboration.typesLabel}
              </p>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {p.collaboration.types.map((item) => (
                  <div key={item.title} className="rounded-xl border border-border bg-card p-5">
                    <h3 className="text-base font-medium text-foreground">{item.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="self-start rounded-xl border border-border bg-card p-6">
            <h3 className="text-xl font-medium text-foreground">{p.collaboration.ctaTitle}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {p.collaboration.ctaText}
            </p>
            <Button asChild variant="primary" size="xl" className="mt-6 w-full">
              <a href="#contact">{p.collaboration.ctaButton}</a>
            </Button>
          </div>
        </div>
      </Section>

      <Contact title={p.contactTitle} subtitle={p.contactSubtitle} />
    </PageShell>
  );
}
