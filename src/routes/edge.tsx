import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/landing/Contact";
import { PageShell, PlatformHero } from "@/components/landing/PageShell";
import { PlatformDiagram } from "@/components/landing/LandingVisuals";
import { EdgeBenchmarkIllustration } from "@/components/landing/SectionIllustrations";
import { Heading, Section } from "@/components/landing/Trace";
import { useLang } from "@/lib/i18n";

const TITLE = "Green Edge Tiny Engine — Systèmes Edge et calcul contraint | OXTONIA";
const DESCRIPTION =
  "Porter l'intelligence sur des systèmes Edge et des environnements de calcul contraints : ressources embarquées, contraintes énergétiques et exécution locale.";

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

      <Section id="relation" label={p.relationLabel}>
        <Heading>{p.relationTitle}</Heading>
        <p className="mt-6 max-w-[68ch] leading-relaxed text-muted-foreground">
          {p.relationIntro}
        </p>
        <PlatformDiagram platform="edge" />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {p.relationCards.map((card) => (
            <div key={card.title} className="rounded-xl border border-border bg-card p-6">
              <h3 className="text-xl font-medium text-foreground">{card.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{card.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="rigor" label={p.rigorLabel}>
        <Heading>{p.rigorTitle}</Heading>
        <EdgeBenchmarkIllustration />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {p.rigorItems.map((item) => (
            <article
              key={item.title}
              className="rounded-xl border border-border bg-card p-6 transition-colors duration-200 hover:border-[var(--hairline-strong)] hover:bg-secondary"
            >
              <h3 className="text-lg font-medium text-foreground">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Contact title={p.contactTitle} subtitle={p.contactSubtitle} />
    </PageShell>
  );
}
