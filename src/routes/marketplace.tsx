import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { Contact } from "@/components/landing/Contact";
import { PageShell, PlatformHero } from "@/components/landing/PageShell";
import { Heading, Section } from "@/components/landing/Trace";
import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/i18n";

const TITLE = "AI Solutions Marketplace — Solutions d'IA qualifiées | OXTONIA";
const DESCRIPTION =
  "Marketplace de solutions qualifiées pour usage concret, intégrable via les experts SOS EXPERT et documentée selon les principes FAIR.";

export const Route = createFileRoute("/marketplace")({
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
  component: MarketplacePage,
});

function MarketplacePage() {
  const { t } = useLang();
  const p = t.pages.marketplace;

  return (
    <PageShell>
      <PlatformHero
        label={p.label}
        title={p.title}
        intro={p.intro}
        imageSrc="/images/marketplace.svg"
        imageAlt={p.imageAlt}
      />

      <Section id="catalog" label={p.catalog.label}>
        <Heading>{p.catalog.title}</Heading>
        <p className="mt-6 max-w-[62ch] text-muted-foreground">{p.catalog.intro}</p>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {p.catalog.items.map((item) => (
            <article
              key={item.title}
              className="flex flex-col justify-between rounded-xl border border-border bg-card p-6 transition-colors duration-200 hover:border-[var(--hairline-strong)] hover:bg-secondary"
            >
              <div>
                <span className="inline-block rounded-full border border-border bg-secondary px-3 py-1 font-mono text-xs text-muted-foreground">
                  {p.catalog.badgeText}
                </span>
                <h3 className="mt-4 text-xl font-medium text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border bg-background px-2.5 py-0.5 font-mono text-xs text-subtle"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                <span className="font-mono text-xs text-subtle">{item.certified}</span>
                <Button asChild variant="primary" size="sm">
                  <a href="#contact">{p.catalog.actionLabel}</a>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="integration" label={p.integration.label}>
        <Heading>{p.integration.title}</Heading>
        <div className="mt-12 grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <p className="text-muted-foreground">{p.integration.intro}</p>
            <ol className="space-y-4">
              {p.integration.steps.map((step, i) => (
                <li
                  key={step.title}
                  className="flex items-start gap-4 rounded-xl border border-border bg-card p-4"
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
            <h3 className="text-xl font-medium text-foreground">{p.integration.providerTitle}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {p.integration.providerText}
            </p>
            <Button asChild variant="primary" size="xl" className="mt-6 w-full">
              <a href="#contact">{p.integration.providerCta}</a>
            </Button>
          </div>
        </div>
      </Section>

      <Section id="quality" label={p.quality.label}>
        <Heading>{p.quality.title}</Heading>
        <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4">
            {p.quality.cards.map((card) => (
              <div key={card.title} className="rounded-xl border border-border bg-card p-6">
                <h3 className="text-xl font-medium text-foreground">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{card.text}</p>
              </div>
            ))}
          </div>

          <div className="self-start rounded-xl border border-border bg-card p-6">
            <h3 className="text-xl font-medium text-foreground">{p.quality.sovereigntyTitle}</h3>
            <ul className="mt-6 space-y-3">
              {p.quality.sovereigntyItems.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-primary-hover" />
                  <span>{item}</span>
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
