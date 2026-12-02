import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/landing/Contact";
import { Hero } from "@/components/landing/Hero";
import { PageShell } from "@/components/landing/PageShell";
import {
  Audience,
  Concept,
  Ecosystem,
  Modes,
  Problem,
  Traceability,
  Video,
} from "@/components/landing/Sections";

const TITLE = "OXTONIA AI Model Factory — Où l'esprit crée de la valeur";
const DESCRIPTION =
  "Découvrez nos 8 plateformes complémentaires pour concevoir, expérimenter et documenter vos modèles d'IA. Six Labs spécialisés, SOS EXPERT pour la reconnaissance des compétences, et un écosystème interconnecté.";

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
      <Modes />
      <Video />
      <Traceability />
      <Audience />
      <Contact />
    </PageShell>
  );
}
