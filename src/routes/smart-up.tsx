import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/landing/Contact";
import { PageShell, PlatformHero } from "@/components/landing/PageShell";
import { PlatformDiagram } from "@/components/landing/LandingVisuals";
import { SmartUpJourneyIllustration } from "@/components/landing/SectionIllustrations";
import { Heading, Section } from "@/components/landing/Trace";
import { useLang } from "@/lib/i18n";

const TITLE = "Smart-UP — Idées, projets et entrepreneuriat | OXTONIA";
const DESCRIPTION =
  "Transformer une intuition en projet structuré : besoin, proposition de valeur, compétences, modèle économique et mobilisation de mentors.";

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

      <Section id="capabilities" label={p.capabilitiesLabel}>
        <Heading>{p.capabilitiesTitle}</Heading>
        <PlatformDiagram platform="smartUp" />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {p.capabilities.map((item) => (
            <article
              key={item.title}
              className="rounded-xl border border-border bg-card p-6 transition-colors duration-200 hover:border-[var(--hairline-strong)] hover:bg-secondary"
            >
              <h3 className="text-xl font-medium text-foreground">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="synergies" label={p.networkLabel}>
        <Heading>{p.networkTitle}</Heading>
        <p className="mt-6 max-w-[68ch] leading-relaxed text-muted-foreground">{p.networkText}</p>
        <SmartUpJourneyIllustration />
        <p className="mt-6 max-w-[68ch] rounded-xl border border-border bg-card p-6 text-sm leading-relaxed text-muted-foreground">
          {p.caveat}
        </p>
      </Section>

      <Contact title={p.contactTitle} subtitle={p.contactSubtitle} />
    </PageShell>
  );
}
