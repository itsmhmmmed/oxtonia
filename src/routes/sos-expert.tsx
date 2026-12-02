import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/landing/Contact";
import { Ethics, Sovereignty } from "@/components/landing/GovernanceSections";
import { PageShell, PlatformHero } from "@/components/landing/PageShell";
import { SosExpert } from "@/components/landing/Sections";
import { useLang } from "@/lib/i18n";

const TITLE = "SOS EXPERT — Reconnaissance des compétences | OXTONIA";
const DESCRIPTION =
  "SOS EXPERT reconnaît les compétences, constitue des équipes et mobilise l'expertise grâce aux badges méritocratiques G1-G9 avec finitions Mat, Satin et LaQUO.";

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
      <SosExpert />
      <Ethics />
      <Sovereignty />
      <Contact title={p.contactTitle} subtitle={p.contactSubtitle} />
    </PageShell>
  );
}
