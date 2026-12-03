import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Contact } from "@/components/landing/Contact";
import { Science } from "@/components/landing/GovernanceSections";
import { PageShell, PlatformHero } from "@/components/landing/PageShell";
import { FactoryConnectionsIllustration } from "@/components/landing/SectionIllustrations";
import { Labs } from "@/components/landing/Sections";
import { Heading, Section } from "@/components/landing/Trace";
import { PLATFORM_ROUTES, useLang } from "@/lib/i18n";

const TITLE = "AI Model Factory — Six Labs spécialisés | OXTONIA";
const DESCRIPTION =
  "Explorez, créez, comparez et rendez reproductibles les méthodes et modèles d'IA grâce aux six Labs spécialisés d'OXTONIA AI Model Factory.";

export const Route = createFileRoute("/ai-model-factory")({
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
  component: AIModelFactoryPage,
});

function AIModelFactoryPage() {
  const { t } = useLang();
  const p = t.pages.aiModelFactory;
  const connectedPlatforms = PLATFORM_ROUTES.slice(1, 5);

  return (
    <PageShell>
      <PlatformHero
        label={p.label}
        title={p.title}
        intro={p.intro}
        imageSrc="/images/ai-model-factory.svg"
        imageAlt={p.imageAlt}
      />
      <Labs showPlatformDiagram />
      <Science />
      <Section id="ecosystem" label={p.connectedLabel}>
        <Heading>{p.connectedTitle}</Heading>
        <p className="mt-6 max-w-[62ch] text-muted-foreground">{p.connectedIntro}</p>
        <FactoryConnectionsIllustration />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {connectedPlatforms.map((route, index) => {
            const uni = t.ecosystem.universities[index + 1];
            if (!uni) return null;
            return (
              <Link
                key={route.href}
                to={route.href}
                className="group block rounded-xl border border-border bg-card p-6 transition-colors duration-200 hover:border-[var(--hairline-strong)] hover:bg-secondary"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-medium text-foreground transition-colors group-hover:text-primary-hover">
                    {uni.name}
                  </h3>
                  <ArrowUpRight
                    aria-hidden
                    className="h-4 w-4 shrink-0 text-subtle transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                  />
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{uni.benefit}</p>
              </Link>
            );
          })}
        </div>
      </Section>
      <Contact title={p.contactTitle} subtitle={p.contactSubtitle} />
    </PageShell>
  );
}
