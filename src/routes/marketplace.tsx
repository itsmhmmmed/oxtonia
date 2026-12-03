import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/landing/Contact";
import { PageShell, PlatformHero } from "@/components/landing/PageShell";
import { PlatformDiagram } from "@/components/landing/LandingVisuals";
import { MarketplaceBridgeIllustration } from "@/components/landing/SectionIllustrations";
import { Heading, Section } from "@/components/landing/Trace";
import { useLang } from "@/lib/i18n";

const TITLE = "AI Solutions Marketplace — Diffusion des solutions | OXTONIA";
const DESCRIPTION =
  "Des ressources scientifiques aux solutions accessibles aux organisations : utilisation en ligne (SaaS) ou intégration sur mesure accompagnée par SOS EXPERT.";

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

      <Section id="delivery" label={p.modesLabel}>
        <Heading>{p.modesTitle}</Heading>
        <PlatformDiagram platform="marketplace" />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {p.modes.map((mode) => (
            <article
              key={mode.title}
              className="rounded-xl border border-border bg-card p-6 transition-colors duration-200 hover:border-[var(--hairline-strong)] hover:bg-secondary"
            >
              <h3 className="text-xl font-medium text-foreground">{mode.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{mode.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="bridge" label={p.bridgeLabel}>
        <Heading>{p.bridgeTitle}</Heading>
        <p className="mt-6 max-w-[68ch] leading-relaxed text-muted-foreground">{p.bridgeIntro}</p>
        <MarketplaceBridgeIllustration />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {p.bridgeCards.map((card) => (
            <div key={card.title} className="rounded-xl border border-border bg-card p-6">
              <h3 className="text-lg font-medium text-foreground">{card.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{card.text}</p>
            </div>
          ))}
        </div>
        <blockquote className="mt-12 max-w-[62ch] border-l-2 border-primary pl-4 text-lg leading-relaxed text-foreground">
          {p.diffQuote}
        </blockquote>
      </Section>

      <Contact title={p.contactTitle} subtitle={p.contactSubtitle} />
    </PageShell>
  );
}
