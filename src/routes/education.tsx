import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/landing/Contact";
import { PageShell, PlatformHero } from "@/components/landing/PageShell";
import { Heading, Section } from "@/components/landing/Trace";
import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/i18n";

const TITLE = "AI Education & Training — Formation IA | OXTONIA";
const DESCRIPTION =
  "Parcours guidés, ateliers pratiques et mentorat par des experts du terrain pour maîtriser l'IA de façon rigoureuse.";

export const Route = createFileRoute("/education")({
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
  component: EducationPage,
});

function EducationPage() {
  const { t } = useLang();
  const p = t.pages.education;

  return (
    <PageShell>
      <PlatformHero
        label={p.label}
        title={p.title}
        intro={p.intro}
        imageSrc="/images/education.svg"
        imageAlt={p.imageAlt}
      />

      <Section id="programs" label={p.programs.label}>
        <Heading>{p.programs.title}</Heading>
        <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4">
            {p.programs.items.map((program) => (
              <article
                key={program.title}
                className="rounded-xl border border-border bg-card p-6 transition-colors duration-200 hover:border-[var(--hairline-strong)] hover:bg-secondary"
              >
                <span className="inline-block rounded-full border border-border bg-secondary px-3 py-1 font-mono text-xs text-muted-foreground">
                  {program.level}
                </span>
                <h3 className="mt-3 text-xl font-medium text-foreground">{program.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {program.description}
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
                  <span className="font-mono text-xs text-subtle">
                    {program.duration} • {p.programs.badgePrefix} {program.badge}
                  </span>
                  <Button asChild variant="primary" size="sm">
                    <a href="#contact">{p.programs.actionLabel}</a>
                  </Button>
                </div>
              </article>
            ))}
          </div>

          <div className="self-start rounded-xl border border-border bg-card p-6">
            <h3 className="text-xl font-medium text-foreground">{p.programs.certTitle}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {p.programs.certText}
            </p>
            <dl className="mt-6 space-y-4 border-t border-border pt-6">
              {p.programs.certDetails.map((item) => (
                <div key={item.term}>
                  <dt className="text-sm font-medium text-foreground">{item.term}</dt>
                  <dd className="mt-1 text-sm text-muted-foreground">{item.def}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      <Section id="methods" label={p.methods.label}>
        <Heading>{p.methods.title}</Heading>
        <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <p className="text-muted-foreground">{p.methods.intro}</p>
            <div>
              <h3 className="text-lg font-medium text-foreground">{p.methods.workshopsTitle}</h3>
              <div className="mt-4 space-y-4">
                {p.methods.workshops.map((w) => (
                  <div key={w.title} className="rounded-xl border border-border bg-card p-5">
                    <div className="flex items-center justify-between gap-4">
                      <h4 className="text-base font-medium text-foreground">{w.title}</h4>
                      <span className="font-mono text-xs text-subtle">{w.duration}</span>
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">{w.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="self-start rounded-xl border border-border bg-card p-6">
            <h3 className="text-xl font-medium text-foreground">{p.methods.testimonialsTitle}</h3>
            <div className="mt-6 space-y-6">
              {p.methods.testimonials.map((item) => (
                <blockquote key={item.author} className="border-t border-border pt-4 first:border-t-0 first:pt-0">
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

      <Section id="experts" label={p.experts.label}>
        <Heading>{p.experts.title}</Heading>
        <p className="mt-6 max-w-[62ch] text-muted-foreground">{p.experts.intro}</p>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {p.experts.items.map((expert) => (
            <div
              key={expert.name}
              className="rounded-xl border border-border bg-card p-6 transition-colors duration-200 hover:border-[var(--hairline-strong)] hover:bg-secondary"
            >
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-secondary font-mono text-sm font-medium text-foreground">
                  {expert.name.trim().charAt(0)}
                </span>
                <div>
                  <h3 className="text-base font-medium text-foreground">{expert.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{expert.specialization}</p>
                  <p className="mt-3 font-mono text-xs text-subtle">
                    {expert.certifications} • {expert.rating}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Contact title={p.contactTitle} subtitle={p.contactSubtitle} />
    </PageShell>
  );
}
