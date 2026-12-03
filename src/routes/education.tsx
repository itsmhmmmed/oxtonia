import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/landing/Contact";
import { PageShell, PlatformHero } from "@/components/landing/PageShell";
import { PlatformDiagram } from "@/components/landing/LandingVisuals";
import { LearningPrinciplesIllustration } from "@/components/landing/SectionIllustrations";
import { Heading, Section } from "@/components/landing/Trace";
import { useLang } from "@/lib/i18n";

const TITLE = "AI Education & Training — Savoirs et compétences | OXTONIA";
const DESCRIPTION =
  "Transformer les savoirs en parcours d'apprentissage et en compétences concrètes : parcours guidés, ateliers, mentorat et passerelles.";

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

      <Section id="offer" label={p.offerLabel}>
        <Heading>{p.offerTitle}</Heading>
        <PlatformDiagram platform="education" />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {p.offerItems.map((item) => (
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

      <Section id="principles" label={p.principlesLabel}>
        <Heading>{p.principlesTitle}</Heading>
        <LearningPrinciplesIllustration />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {p.principles.map((item) => (
            <div key={item.title} className="rounded-xl border border-border bg-card p-6">
              <h3 className="text-lg font-medium text-foreground">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </div>
          ))}
        </div>
        <blockquote className="mt-12 max-w-[62ch] border-l-2 border-primary pl-4 text-lg leading-relaxed text-foreground">
          {p.quote}
        </blockquote>
      </Section>

      <Contact title={p.contactTitle} subtitle={p.contactSubtitle} />
    </PageShell>
  );
}
