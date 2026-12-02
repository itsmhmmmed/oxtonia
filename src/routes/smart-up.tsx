import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { Contact } from "@/components/landing/Contact";
import { PageShell, PlatformHero } from "@/components/landing/PageShell";
import { Heading, Section } from "@/components/landing/Trace";
import { useLang } from "@/lib/i18n";

const TITLE = "Smart-UP — Accompagnement entrepreneurial | OXTONIA";
const DESCRIPTION =
  "Accompagnement des idées, projets et initiatives entrepreneuriales avec formalisation de besoins, modèles économiques et mobilisation d'experts.";

export const Route = createFileRoute("/smart-up")({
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
  component: SmartUpPage,
});

function SmartUpPage() {
  const { t } = useLang();
  const p = t.pages.smartUp;

  return (
    <PageShell>
      <PlatformHero
        label={p.label}
        title={p.title}
        intro={p.intro}
        imageSrc="/images/smart-up.svg"
        imageAlt={p.imageAlt}
      />

      <Section id="process" label={p.process.label}>
        <Heading>{p.process.title}</Heading>
        <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <p className="text-muted-foreground">{p.process.intro}</p>
            <ol className="space-y-4">
              {p.process.steps.map((step, i) => (
                <li
                  key={step.title}
                  className="flex items-start gap-4 rounded-xl border border-border bg-card p-5"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/15 font-mono text-sm font-medium text-primary-hover">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-base font-medium text-foreground">{step.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="self-start rounded-xl border border-border bg-card p-6">
            <h3 className="text-xl font-medium text-foreground">{p.process.teamTitle}</h3>
            <ul className="mt-6 space-y-4">
              {p.process.team.map((member) => {
                const initial = member.name.trim().charAt(0) || "O";
                return (
                  <li
                    key={member.name}
                    className="flex items-start gap-4 rounded-lg border border-border bg-background p-4"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/15 font-mono text-sm font-medium text-primary-hover">
                      {initial}
                    </span>
                    <div>
                      <h4 className="text-sm font-medium text-foreground">{member.name}</h4>
                      <p className="text-xs text-muted-foreground">{member.role}</p>
                      <p className="mt-1 font-mono text-xs text-subtle">{member.expertise}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="stories" label={p.stories.label}>
        <Heading>{p.stories.title}</Heading>
        <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4">
            {p.stories.items.map((story) => (
              <article
                key={story.title}
                className="rounded-xl border border-border bg-card p-6 transition-colors duration-200 hover:border-[var(--hairline-strong)] hover:bg-secondary"
              >
                <h3 className="text-lg font-medium text-foreground">{story.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {story.description}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <span className="rounded-full border border-border bg-secondary px-3 py-0.5 font-mono text-xs text-primary-hover">
                    {story.status}
                  </span>
                  <span className="font-mono text-xs text-subtle">{story.team}</span>
                </div>
              </article>
            ))}
          </div>

          <div className="self-start rounded-xl border border-border bg-card p-6">
            <h3 className="text-xl font-medium text-foreground">{p.stories.pillarsTitle}</h3>
            <dl className="mt-6 grid grid-cols-2 gap-4">
              {p.stories.pillars.map((pillar) => (
                <div
                  key={pillar.label}
                  className="rounded-lg border border-border bg-background p-4"
                >
                  <dt className="font-mono text-xs uppercase text-subtle">{pillar.label}</dt>
                  <dd className="mt-2 text-sm font-medium text-foreground">{pillar.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      <Section id="support" label={p.support.label}>
        <Heading>{p.support.title}</Heading>
        <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <p className="text-muted-foreground">{p.support.intro}</p>
            <div>
              <h3 className="text-lg font-medium text-foreground">{p.support.channelsTitle}</h3>
              <ul className="mt-4 space-y-4">
                {p.support.channels.map((channel) => (
                  <li
                    key={channel.title}
                    className="rounded-xl border border-border bg-card p-5"
                  >
                    <h4 className="text-base font-medium text-foreground">{channel.title}</h4>
                    <p className="mt-1 text-sm text-muted-foreground">{channel.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="self-start rounded-xl border border-border bg-card p-6">
            <h3 className="text-xl font-medium text-foreground">{p.support.benefitsTitle}</h3>
            <ul className="mt-6 space-y-3">
              {p.support.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-primary-hover" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Contact title={p.contactTitle} subtitle={p.contactSubtitle} />
    </PageShell>
  );
}
