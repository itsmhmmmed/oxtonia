import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/landing/Contact";
import { Hero } from "@/components/landing/Hero";
import { PageShell } from "@/components/landing/PageShell";
import {
  Audience,
  Concept,
  Ecosystem,
  Modes,
  Principles,
  Problem,
  Traceability,
  UserStories,
  Video,
} from "@/components/landing/Sections";

const TITLE = "OXTONIA — Where Minds Create Value";
const DESCRIPTION =
  "OXTONIA fédère les connaissances, les compétences, les technologies et les initiatives au sein d’un écosystème de huit univers complémentaires.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "fr_FR" },
      { property: "og:locale:alternate", content: "en_GB" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <PageShell>
      <Hero />
      <Problem />
      <Concept />
      <Ecosystem />
      <UserStories />
      <Modes />
      <Video />
      <Traceability />
      <Audience />
      <Principles />
      <Contact />
    </PageShell>
  );
}
