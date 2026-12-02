import { createFileRoute } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import { Contact } from "@/components/landing/Contact";
import { PageShell, PlatformHero } from "@/components/landing/PageShell";
import { Heading, Section } from "@/components/landing/Trace";
import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/i18n";

const TITLE = "AST — Agents de Survie Technologique | OXTONIA";
const DESCRIPTION =
  "Accompagnement de l'adoption des technologies dans les activités professionnelles pour préserver la continuité et l'autonomie des personnes.";

export const Route = createFileRoute("/ast")({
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
  component: AstPage,
});

function AstPage() {
  const { t } = useLang();
  const p = t.pages.ast;

  return (
    <PageShell>
      <PlatformHero
        label={p.label}
        title={p.title}
        intro={p.intro}
        imageSrc="/images/ast.svg"
        imageAlt={p.imageAlt}
      />

      <Section id="mission" label={p.mission.label}>
        <Heading>{p.mission.title}</Heading>
        <div className="mt-12 grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <p className="text-muted-foreground">{p.mission.intro}</p>
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-subtle">
                {p.mission.approachLabel}
              </p>
              <ul className="mt-4 space-y-4">
                {p.mission.items.map((item) => (
                  <li key={item.title} className="rounded-xl border border-border bg-card p-5">
                    <h3 className="text-base font-medium text-foreground">{item.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{item.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="self-start rounded-xl border border-border bg-card p-6">
            <h3 className="text-xl font-medium text-foreground">{p.mission.valuesTitle}</h3>
            <ul className="mt-6 space-y-3">
              {p.mission.values.map((val) => (
                <li key={val} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <Sparkles aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-primary-hover" />
                  <span>{val}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="training" label={p.training.label}>
        <Heading>{p.training.title}</Heading>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {p.training.items.map((course) => (
            <article
              key={course.title}
              className="flex flex-col justify-between rounded-xl border border-border bg-card p-6 transition-colors duration-200 hover:border-[var(--hairline-strong)] hover:bg-secondary"
            >
              <div>
                <h3 className="text-lg font-medium text-foreground">{course.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {course.description}
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-4">
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full border border-border bg-secondary px-2.5 py-0.5 font-mono text-xs text-muted-foreground">
                    {course.duration}
                  </span>
                  <span className="rounded-full border border-border bg-secondary px-2.5 py-0.5 font-mono text-xs text-muted-foreground">
                    {course.level}
                  </span>
                </div>
                <Button asChild variant="primary" size="sm">
                  <a href="#contact">{p.training.actionLabel}</a>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="support" label={p.support.label}>
        <Heading>{p.support.title}</Heading>
        <div className="mt-12 grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <p className="text-muted-foreground">{p.support.intro}</p>
            <div>
              <h3 className="text-lg font-medium text-foreground">{p.support.servicesTitle}</h3>
              <ul className="mt-4 space-y-4">
                {p.support.services.map((service) => (
                  <li key={service.title} className="rounded-xl border border-border bg-card p-5">
                    <h4 className="text-base font-medium text-foreground">{service.title}</h4>
                    <p className="mt-1 text-sm text-muted-foreground">{service.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="self-start rounded-xl border border-border bg-card p-6">
            <h3 className="text-xl font-medium text-foreground">{p.support.testimonialsTitle}</h3>
            <div className="mt-6 space-y-6">
              {p.support.testimonials.map((item) => (
                <blockquote
                  key={item.author}
                  className="border-t border-border pt-4 first:border-t-0 first:pt-0"
                >
                  <p className="text-sm leading-relaxed text-muted-foreground">“{item.quote}”</p>
                  <footer className="mt-2 text-xs font-medium text-foreground">
                    — {item.author}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Contact title={p.contactTitle} subtitle={p.contactSubtitle} />
    </PageShell>
  );
}
