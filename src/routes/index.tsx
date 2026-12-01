import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { LangContext, dictionaries, type Lang } from "@/lib/i18n";
import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import {
  Audience,
  Concept,
  Ecosystem,
  Labs,
  Modes,
  Problem,
  SosExpert,
  Traceability,
  Video,
} from "@/components/landing/Sections";
import { Contact } from "@/components/landing/Contact";
import { Footer } from "@/components/landing/Footer";
import { COLUMN, TraceLine } from "@/components/landing/Trace";
import {
  Ethics,
  MaturityNote,
  Science,
  Sovereignty,
} from "@/components/landing/GovernanceSections";
import { DecorativeDots, GeometricOrbs } from "@/components/landing/decorative";

const TITLE = "OXTONIA AI Model Factory — Where Minds Create Value";
const DESCRIPTION =
  "Concevoir, expérimenter et documenter vos modèles d'IA dans un environnement unique, avec des résultats traçables et reproductibles. Six Labs, SOS EXPERT pour la reconnaissance des compétences, et un écosystème de huit plateformes complémentaires.";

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
  const [lang, setLang] = useState<Lang>("fr");
  const value = useMemo(() => ({ lang, setLang, t: dictionaries[lang] }), [lang]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LangContext.Provider value={value}>
      <div className="relative isolate overflow-x-clip">
        {/* Background decorative elements */}
        <DecorativeDots className="hidden sm:block" />
        <GeometricOrbs className="hidden md:block" />

        <TraceLine />
        <Navbar />
        <main className="relative isolate">
          <Hero />
          <Problem />
          <Concept />
          <Labs />
          <Science />
          <Ethics />
          <Sovereignty />
          <Ecosystem />
          <SosExpert />
          <Modes />
          <Video />
          <Traceability />
          <Audience />
          <Contact />
          <div className={COLUMN}>
            <MaturityNote />
          </div>
        </main>
        <Footer />
      </div>
    </LangContext.Provider>
  );
}
