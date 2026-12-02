import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/landing/Contact";
import { PageShell, PlatformHero } from "@/components/landing/PageShell";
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

      <Section id="publications" label={p.heritageLabel}>
        <Heading>{p.heritageTitle}</Heading>
        <p className="mt-6 max-w-[68ch] leading-relaxed text-muted-foreground">
          {p.heritageIntro}
        </p>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {p.publications.map((pub) => (
            <article
              key={pub.ref}
              className="rounded-xl border border-border bg-card p-6 transition-colors duration-200 hover:border-[var(--hairline-strong)] hover:bg-secondary"
            >
              <span className="font-mono text-xs text-primary-hover">{pub.ref}</span>
              <h3 className="mt-2 text-base font-medium leading-snug text-foreground">
                {pub.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{pub.authors}</p>
              <p className="mt-1 font-mono text-xs text-subtle">{pub.venue}</p>
              <p className="mt-4 border-t border-border pt-3 text-xs leading-relaxed text-muted-foreground">
                {pub.scope}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Contact title={p.contactTitle} subtitle={p.contactSubtitle} />
    </PageShell>
  );
}
