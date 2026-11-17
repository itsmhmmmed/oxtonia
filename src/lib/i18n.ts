import { createContext, useContext } from "react";

export type Lang = "fr" | "en";

const fr = {
  meta: {
    sphereLabel:
      "Sphère lumineuse de nœuds connectés, symbole des méthodes d’IA reliées entre elles",
    langToggle: "Changer de langue",
    menu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
  },
  nav: {
    concept: "Concept",
    labs: "Labs",
    audience: "Pour qui",
    ecosystem: "Écosystème",
    contact: "Contact",
    cta: "Demander un accès",
  },
  hero: {
    eyebrow: "AI Model Factory · Plateforme en développement",
    titleA: "L’intelligence artificielle ne manque pas d’algorithmes.",
    titleB: "Elle manque de clarté.",
    subtitle:
      "OXTONIA AI Model Factory est un environnement unique pour concevoir, expérimenter et documenter vos modèles d’IA, avec des résultats traçables et reproductibles.",
    primary: "Demander un accès",
    secondary: "Voir la vidéo",
    scroll: "Défiler",
  },
  problem: {
    eyebrow: "Le constat",
    title: "Trois questions que toute démarche d’IA finit par poser",
    items: [
      {
        title: "Quelle méthode choisir ?",
        text: "Les outils sont dispersés : chaque famille de méthodes vit dans son propre écosystème.",
      },
      {
        title: "D’où viennent vos données ?",
        text: "L’accès aux ressources et à leur documentation reste souvent réservé aux experts.",
      },
      {
        title: "Vos résultats sont-ils reproductibles ?",
        text: "Sans historique des données et des paramètres, un résultat ne peut pas être reproduit.",
      },
    ],
  },
  concept: {
    eyebrow: "Le concept",
    title: "Une usine à modèles, multi-paradigme par nature",
    quote:
      "L’IA ne se résume pas aux réseaux de neurones. Selon le problème, il faut prédire, raisonner, décider sous contrainte ou optimiser. Chaque approche garde sa place.",
    paradigms: ["Prédire", "Raisonner", "Décider", "Optimiser"],
    engineTitle: "Common Intelligence Engine",
    engineText: "Le socle commun qui relie tous les Labs et assure la continuité de chaque projet.",
    engineFeatures: [
      {
        title: "Identification des ressources",
        text: "Données, modèles et auteurs clairement référencés.",
      },
      { title: "Historique des projets", text: "Chaque étape et chaque version conservées." },
      { title: "Documentation", text: "Hypothèses et choix méthodologiques explicites." },
    ],
  },
  labs: {
    eyebrow: "Les six Labs",
    title: "Chaque famille de méthodes a son laboratoire",
    subtitle: "Six environnements spécialisés, reliés par un même socle.",
    items: [
      { name: "Data Lab", text: "Préparer, documenter et générer des données." },
      { name: "Learning & Neuronal Lab", text: "Machine learning et deep learning." },
      {
        name: "Intelligent Reasoning Lab",
        text: "Règles, probabilités, logique floue, décision multicritère, optimisation.",
      },
      { name: "NLP & LLM Lab", text: "Langage, modèles génératifs et assistants." },
      { name: "Hybrid AI Lab", text: "Combiner plusieurs approches quand c’est justifié." },
      {
        name: "Deployment & Frugal AI Lab",
        text: "Modèles légers et exploitables, y compris sur appareils Edge.",
      },
    ],
  },
  video: {
    eyebrow: "Vidéo",
    title: "Découvrez OXTONIA en 60 secondes",
    placeholder: "La vidéo de présentation sera ajoutée prochainement.",
    playLabel: "Vidéo de présentation d’OXTONIA",
  },
  modes: {
    eyebrow: "Trois façons de travailler",
    title:
      "Étudiant, chercheur, ingénieur : choisissez votre niveau, sans jamais cacher vos hypothèses.",
    items: [
      {
        name: "NoCode",
        lead: "Composer une expérience visuellement, étape par étape.",
        points: [
          "Parcours guidés",
          "Hypothèses visibles à chaque étape",
          "Pensé pour apprendre et explorer",
        ],
      },
      {
        name: "LowCode",
        lead: "Ajuster les étapes clés avec des blocs paramétrables.",
        points: ["Blocs configurables", "Scripts ciblés", "Comparaison de méthodes"],
      },
      {
        name: "Code",
        lead: "Accéder à l’ensemble du pipeline et l’étendre librement.",
        points: [
          "Contrôle complet des paramètres",
          "Extension par le code",
          "Export documenté et reproductible",
        ],
      },
    ],
  },
  trace: {
    eyebrow: "Traçabilité",
    title: "Chaque donnée, chaque paramètre, chaque résultat reste traçable et reproductible.",
    steps: ["Donnée", "Modèle", "Résultat"],
    verified: "Reproductible",
    fairIntro: "Les projets s’appuient sur les principes FAIR :",
    fair: [
      { letter: "F", word: "Faciles à trouver" },
      { letter: "A", word: "Accessibles" },
      { letter: "I", word: "Interopérables" },
      { letter: "R", word: "Réutilisables" },
    ],
  },
  audience: {
    eyebrow: "Pour qui",
    title: "Une plateforme pour chaque façon de faire de la science",
    items: [
      {
        name: "Étudiants",
        text: "Comprendre les méthodes en les manipulant, hypothèses comprises.",
      },
      {
        name: "Chercheurs",
        text: "Comparer des approches et partager des résultats reproductibles.",
      },
      {
        name: "Ingénieurs",
        text: "Prototyper, évaluer et déployer des modèles adaptés au terrain.",
      },
      { name: "Organisations", text: "Explorer des solutions d’IA documentées et maîtrisées." },
    ],
  },
  principles: {
    eyebrow: "Nos principes",
    items: [
      "L’humain reste responsable",
      "Frugalité",
      "Respect de la propriété intellectuelle et reconnaissance des auteurs",
    ],
  },
  ecosystem: {
    eyebrow: "Écosystème",
    title: "La composante scientifique de l’écosystème OXTONIA",
    text: "AI Model Factory s’inscrit dans un ensemble de plateformes complémentaires, dédiées à la recherche, à la formation et à l’usage responsable de l’IA.",
    core: "AI Model Factory",
  },
  cta: {
    eyebrow: "Accès anticipé",
    title: "Une communauté qui partage, qui crée, dans le respect de chaque contribution.",
    subtitle: "Demandez un accès anticipé et suivez le développement de la plateforme.",
    name: "Nom",
    namePh: "Votre nom",
    email: "E-mail",
    emailPh: "vous@exemple.com",
    profile: "Profil",
    profilePh: "Sélectionnez votre profil",
    profiles: {
      student: "Étudiant",
      researcher: "Chercheur",
      engineer: "Ingénieur",
      organization: "Organisation",
    },
    message: "Message",
    messagePh: "Parlez-nous de votre projet ou de vos attentes (facultatif)",
    submit: "Envoyer la demande",
    errors: {
      name: "Indiquez votre nom.",
      email: "Indiquez une adresse e-mail valide.",
      profile: "Choisissez un profil.",
    },
    successTitle: "Merci, votre demande a bien été reçue.",
    successText: "Nous reviendrons vers vous à l’ouverture des premiers accès.",
    again: "Envoyer une autre demande",
  },
  footer: {
    tagline: "Where Minds Create Value",
    rights: "© 2026 OXTONIA",
    status: "Plateforme en développement",
  },
};

export type Dict = typeof fr;

const en: Dict = {
  meta: {
    sphereLabel: "Luminous sphere of connected nodes, a symbol of interlinked AI methods",
    langToggle: "Switch language",
    menu: "Open menu",
    closeMenu: "Close menu",
  },
  nav: {
    concept: "Concept",
    labs: "Labs",
    audience: "Who it’s for",
    ecosystem: "Ecosystem",
    contact: "Contact",
    cta: "Request access",
  },
  hero: {
    eyebrow: "AI Model Factory · Platform in development",
    titleA: "Artificial intelligence has no shortage of algorithms.",
    titleB: "It lacks clarity.",
    subtitle:
      "OXTONIA AI Model Factory is a single environment to design, experiment with and document your AI models, with traceable and reproducible results.",
    primary: "Request access",
    secondary: "Watch the video",
    scroll: "Scroll",
  },
  problem: {
    eyebrow: "The challenge",
    title: "Three questions every AI project eventually raises",
    items: [
      {
        title: "Which method should you choose?",
        text: "Tools are scattered: each family of methods lives in its own ecosystem.",
      },
      {
        title: "Where does your data come from?",
        text: "Access to resources and their documentation is often reserved for experts.",
      },
      {
        title: "Are your results reproducible?",
        text: "Without a history of data and parameters, a result cannot be reproduced.",
      },
    ],
  },
  concept: {
    eyebrow: "The concept",
    title: "A model factory, multi-paradigm by design",
    quote:
      "AI is not just neural networks. Depending on the problem, you need to predict, reason, decide under constraints or optimize. Every approach keeps its place.",
    paradigms: ["Predict", "Reason", "Decide", "Optimize"],
    engineTitle: "Common Intelligence Engine",
    engineText: "The shared foundation that links every Lab and keeps each project continuous.",
    engineFeatures: [
      { title: "Resource identification", text: "Data, models and authors clearly referenced." },
      { title: "Project history", text: "Every step and every version preserved." },
      { title: "Documentation", text: "Assumptions and methodological choices made explicit." },
    ],
  },
  labs: {
    eyebrow: "The six Labs",
    title: "Every family of methods has its own lab",
    subtitle: "Six specialised environments, connected by one shared foundation.",
    items: [
      { name: "Data Lab", text: "Prepare, document and generate data." },
      { name: "Learning & Neuronal Lab", text: "Machine learning and deep learning." },
      {
        name: "Intelligent Reasoning Lab",
        text: "Rules, probabilities, fuzzy logic, multi-criteria decision, optimization.",
      },
      { name: "NLP & LLM Lab", text: "Language, generative models and assistants." },
      { name: "Hybrid AI Lab", text: "Combine several approaches when it is justified." },
      {
        name: "Deployment & Frugal AI Lab",
        text: "Lightweight, usable models, including on Edge devices.",
      },
    ],
  },
  video: {
    eyebrow: "Video",
    title: "Discover OXTONIA in 60 seconds",
    placeholder: "The presentation video will be added soon.",
    playLabel: "OXTONIA presentation video",
  },
  modes: {
    eyebrow: "Three ways to work",
    title:
      "Student, researcher, engineer: choose your level, without ever hiding your assumptions.",
    items: [
      {
        name: "NoCode",
        lead: "Compose an experiment visually, step by step.",
        points: [
          "Guided paths",
          "Assumptions visible at every step",
          "Designed for learning and exploring",
        ],
      },
      {
        name: "LowCode",
        lead: "Fine-tune key steps with configurable blocks.",
        points: ["Configurable blocks", "Targeted scripts", "Method comparison"],
      },
      {
        name: "Code",
        lead: "Access the whole pipeline and extend it freely.",
        points: [
          "Full control of parameters",
          "Extend through code",
          "Documented, reproducible export",
        ],
      },
    ],
  },
  trace: {
    eyebrow: "Traceability",
    title: "Every dataset, every parameter, every result stays traceable and reproducible.",
    steps: ["Data", "Model", "Result"],
    verified: "Reproducible",
    fairIntro: "Projects follow the FAIR principles:",
    fair: [
      { letter: "F", word: "Findable" },
      { letter: "A", word: "Accessible" },
      { letter: "I", word: "Interoperable" },
      { letter: "R", word: "Reusable" },
    ],
  },
  audience: {
    eyebrow: "Who it’s for",
    title: "A platform for every way of doing science",
    items: [
      { name: "Students", text: "Understand methods by working with them, assumptions included." },
      { name: "Researchers", text: "Compare approaches and share reproducible results." },
      { name: "Engineers", text: "Prototype, evaluate and deploy models fit for the field." },
      { name: "Organizations", text: "Explore documented, well-understood AI solutions." },
    ],
  },
  principles: {
    eyebrow: "Our principles",
    items: [
      "Humans remain accountable",
      "Frugality",
      "Respect for intellectual property and recognition of authors",
    ],
  },
  ecosystem: {
    eyebrow: "Ecosystem",
    title: "The scientific component of the OXTONIA ecosystem",
    text: "AI Model Factory is part of a set of complementary platforms dedicated to research, training and the responsible use of AI.",
    core: "AI Model Factory",
  },
  cta: {
    eyebrow: "Early access",
    title: "A community that shares and creates, respecting every contribution.",
    subtitle: "Request early access and follow the platform’s development.",
    name: "Name",
    namePh: "Your name",
    email: "Email",
    emailPh: "you@example.com",
    profile: "Profile",
    profilePh: "Select your profile",
    profiles: {
      student: "Student",
      researcher: "Researcher",
      engineer: "Engineer",
      organization: "Organization",
    },
    message: "Message",
    messagePh: "Tell us about your project or expectations (optional)",
    submit: "Send request",
    errors: {
      name: "Please enter your name.",
      email: "Please enter a valid email address.",
      profile: "Please choose a profile.",
    },
    successTitle: "Thank you, your request has been received.",
    successText: "We will get back to you when the first access opens.",
    again: "Send another request",
  },
  footer: {
    tagline: "Where Minds Create Value",
    rights: "© 2026 OXTONIA",
    status: "Platform in development",
  },
};

export const dictionaries: Record<Lang, Dict> = { fr, en };

export const ECOSYSTEM = [
  "AI Solutions Marketplace",
  "Scientific Research Platform",
  "AI Experts Federation",
  "AI Education & Training",
  "Green Edge Tiny Engine",
  "Smart-UP",
  "AST",
] as const;

/** Paste the presentation video embed URL here (e.g. https://www.youtube.com/embed/ID). */
export const VIDEO_EMBED_URL = "";

export const CONTACT_EMAIL = "contact@oxtonia.com";

type LangContextValue = { lang: Lang; t: Dict; setLang: (lang: Lang) => void };

export const LangContext = createContext<LangContextValue>({
  lang: "fr",
  t: fr,
  setLang: () => {},
});

export function useLang() {
  return useContext(LangContext);
}
