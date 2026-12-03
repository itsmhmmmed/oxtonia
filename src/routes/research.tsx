import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/landing/Contact";
import { PageShell, PlatformHero } from "@/components/landing/PageShell";
import { PlatformDiagram } from "@/components/landing/LandingVisuals";
import { ResearchContributionIllustration } from "@/components/landing/SectionIllustrations";
import { Heading, Section } from "@/components/landing/Trace";
import { useLang } from "@/lib/i18n";

const TITLE = "Scientific Research Platform — Recherche et publications | OXTONIA";
const DESCRIPTION =
  "Structuration de projets, constitution d'équipes de recherche, publications, collaborations académiques et partenariats avec les organisations.";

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

      <Section id="capabilities" label={p.pillarsLabel}>
        <Heading>{p.pillarsTitle}</Heading>
        <p className="mt-6 max-w-[68ch] leading-relaxed text-muted-foreground">{p.pillarsIntro}</p>
        <PlatformDiagram platform="research" />
        <ResearchContributionIllustration />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {p.pillars.map((item) => (
            <div key={item.title} className="rounded-xl border border-border bg-card p-6">
              <h3 className="text-lg font-medium text-foreground">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 max-w-[68ch] text-sm leading-relaxed text-subtle">{p.caveat}</p>
      </Section>

      <Contact title={p.contactTitle} subtitle={p.contactSubtitle} />
    </PageShell>
  );
}
