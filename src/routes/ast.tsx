import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/landing/Contact";
import { PageShell, PlatformHero } from "@/components/landing/PageShell";
import { PlatformDiagram } from "@/components/landing/LandingVisuals";
import {
  ASTAdoptionIllustration,
  ASTComplementarityIllustration,
} from "@/components/landing/SectionIllustrations";
import { Heading, Section } from "@/components/landing/Trace";
import { useLang } from "@/lib/i18n";

const TITLE = "AST — Agents de Survie Technologique | OXTONIA";
const DESCRIPTION =
  "Accompagnement humain de l'adoption technologique : sensibiliser, diagnostiquer les besoins, former et assurer la continuité des pratiques.";

export const Route = createFileRoute("/ast")({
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
  component: AstPage,
});

function AstPage() {
  const { t } = useLang();
  const p = t.pages.ast;

  return (
    <PageShell>
      <PlatformHero
        label={p.label}
        title={p.title}
        intro={p.intro}
        imageSrc="/images/ast.svg"
        imageAlt={p.imageAlt}
      />

      <Section id="activities" label={p.activitiesLabel}>
        <Heading>{p.activitiesTitle}</Heading>
        <PlatformDiagram platform="ast" />
        <ASTAdoptionIllustration />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {p.activities.map((item) => (
            <article
              key={item.title}
              className="rounded-xl border border-border bg-card p-6 transition-colors duration-200 hover:border-[var(--hairline-strong)] hover:bg-secondary"
            >
              <h3 className="text-xl font-medium text-foreground">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 rounded-xl border border-primary/40 bg-card p-6">
          <h3 className="text-lg font-medium text-foreground">{p.identityNoteTitle}</h3>
          <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-muted-foreground">
            {p.identityNoteText}
          </p>
        </div>
      </Section>

      <Section id="complementarity" label={p.complementarityLabel}>
        <Heading>{p.complementarityTitle}</Heading>
        <p className="mt-6 max-w-[68ch] leading-relaxed text-muted-foreground">
          {p.complementarityText}
        </p>
        <ASTComplementarityIllustration />
      </Section>

      <Contact title={p.contactTitle} subtitle={p.contactSubtitle} />
    </PageShell>
  );
}
