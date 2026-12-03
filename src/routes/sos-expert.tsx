import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/landing/Contact";
import { Ethics, Sovereignty } from "@/components/landing/GovernanceSections";
import { PageShell, PlatformHero } from "@/components/landing/PageShell";
import { SosExpert } from "@/components/landing/Sections";
import { SosStatusIllustration } from "@/components/landing/SosExpertVisuals";
import { Heading, Section } from "@/components/landing/Trace";
import { useLang } from "@/lib/i18n";

const TITLE = "SOS EXPERT / AI Federation — Reconnaissance des expertises | OXTONIA";
const DESCRIPTION =
  "Plateforme généraliste de reconnaissance, de mobilisation et de valorisation des expertises (badges Mat/Satiné/Laqué, grades G1–G9, 3 échelons).";

export const Route = createFileRoute("/sos-expert")({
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
  component: SosExpertPage,
});

function SosExpertPage() {
  const { t } = useLang();
  const p = t.pages.sosExpert;

  return (
    <PageShell>
      <PlatformHero
        label={p.label}
        title={p.title}
        intro={p.intro}
        imageSrc="/images/sos-expert.svg"
        imageAlt={p.imageAlt}
      />

      <Section id="statuses" label={p.statusesLabel}>
        <Heading>{p.statusesTitle}</Heading>
        <dl className="mt-12 grid gap-4 md:grid-cols-3">
          {p.statuses.map((item, index) => (
            <div key={item.code} className="rounded-xl border border-border bg-card p-6">
              <SosStatusIllustration index={index} />
              <dt className="font-mono text-sm font-medium text-primary-hover">{item.code}</dt>
              <dd className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <SosExpert />
      <Ethics />
      <Sovereignty />
      <Contact title={p.contactTitle} subtitle={p.contactSubtitle} />
    </PageShell>
  );
}
