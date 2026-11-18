import { createContext, useContext } from "react";

export type Lang = "fr" | "en";

const fr = {
  meta: {
    sphereLabel:
      "Des fragments épars se rassemblent en une sphère de nœuds reliés, image des méthodes d’IA réunies",
    langToggle: "Changer de langue",
    menu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    expand: "Afficher la description",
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
    label: "AI Model Factory, plateforme en développement",
    title: "L’intelligence artificielle ne manque pas d’algorithmes. Elle manque de clarté.",
    subtitle:
      "OXTONIA AI Model Factory réunit en un seul environnement la conception, l’expérimentation et la documentation de vos modèles d’IA. Chaque résultat reste traçable et reproductible.",
    primary: "Demander un accès",
    secondary: "Regarder le film de 60 secondes",
  },
  problem: {
    label: "Le constat",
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
        text: "Sans historique des données et des paramètres, personne ne peut reproduire un résultat.",
      },
    ],
  },
  concept: {
    label: "Le concept",
    title: "Une usine à modèles, multi-paradigme par nature",
    quote:
      "L’IA ne se résume pas aux réseaux de neurones. Selon le problème, vous devez prédire, raisonner, décider sous contrainte ou optimiser. Chaque approche garde sa place.",
    paradigmsLabel: "Quatre façons de résoudre un problème",
    paradigms: ["Prédire", "Raisonner", "Décider", "Optimiser"],
    engineTitle: "Common Intelligence Engine",
    engineText: "Le socle commun relie tous les Labs et suit chaque projet d’un Lab à l’autre.",
    engineFeatures: [
      {
        title: "Identification des ressources",
        text: "Il référence clairement les données, les modèles et leurs auteurs.",
      },
      { title: "Historique des projets", text: "Il conserve chaque étape et chaque version." },
      {
        title: "Documentation",
        text: "Il rend explicites les hypothèses et les choix de méthode.",
      },
    ],
  },
  labs: {
    label: "Les six Labs",
    title: "Chaque famille de méthodes a son laboratoire",
    subtitle:
      "Six environnements spécialisés, reliés par le même socle. Ouvrez un Lab pour lire ce qu’il fait.",
    items: [
      {
        name: "Data Lab",
        question: "Mes données sont-elles prêtes à l’emploi ?",
        text: "Préparez, documentez et générez des données. Chaque jeu de données garde sa source et l’historique de ses transformations.",
      },
      {
        name: "Learning & Neuronal Lab",
        question: "Quel modèle apprend le mieux de mes données ?",
        text: "Entraînez et comparez des modèles de machine learning et de deep learning, paramètres consignés.",
      },
      {
        name: "Intelligent Reasoning Lab",
        question: "Comment décider quand les règles et l’incertitude comptent ?",
        text: "Combinez règles, probabilités, logique floue, décision multicritère et optimisation.",
      },
      {
        name: "NLP & LLM Lab",
        question: "Comment faire travailler un modèle de langage sur mes textes ?",
        text: "Travaillez le langage avec des modèles génératifs et construisez des assistants.",
      },
      {
        name: "Hybrid AI Lab",
        question: "Faut-il combiner plusieurs approches ?",
        text: "Associez plusieurs familles de méthodes, et seulement quand le problème le justifie.",
      },
      {
        name: "Deployment & Frugal AI Lab",
        question: "Mon modèle peut-il tourner sur un petit appareil ?",
        text: "Allégez vos modèles pour les exploiter, y compris sur des appareils Edge.",
      },
    ],
  },
  video: {
    label: "Vidéo",
    title: "Découvrez OXTONIA en 60 secondes",
    placeholder: "Le film de présentation sera ajouté prochainement.",
    playLabel: "Film de présentation d’OXTONIA",
  },
  modes: {
    label: "Trois façons de travailler",
    title: "Choisissez votre niveau. Vos hypothèses restent visibles à chaque étape.",
    tabsLabel: "Modes de travail",
    items: [
      {
        name: "NoCode",
        lead: "Composez une expérience visuellement, étape par étape.",
        points: [
          "Parcours guidés",
          "Hypothèses visibles à chaque étape",
          "Pensé pour apprendre et explorer",
        ],
      },
      {
        name: "LowCode",
        lead: "Ajustez les étapes clés avec des blocs paramétrables.",
        points: ["Blocs configurables", "Scripts ciblés", "Comparaison de méthodes"],
      },
      {
        name: "Code",
        lead: "Accédez à tout le pipeline et étendez-le librement.",
        points: [
          "Contrôle complet des paramètres",
          "Extension par le code",
          "Export documenté et reproductible",
        ],
      },
    ],
  },
  trace: {
    label: "Traçabilité",
    title: "Chaque donnée, chaque paramètre, chaque résultat reste traçable et reproductible.",
    steps: ["Donnée", "Modèle", "Résultat"],
    verified: "Reproductible",
    fairIntro: "Les projets suivent les principes FAIR.",
    fair: [
      { letter: "F", word: "Faciles à trouver" },
      { letter: "A", word: "Accessibles" },
      { letter: "I", word: "Interopérables" },
      { letter: "R", word: "Réutilisables" },
    ],
  },
  audience: {
    label: "Pour qui",
    title: "Une plateforme pour chaque façon de faire de la science",
    items: [
      {
        name: "Étudiants",
        text: "Comprenez les méthodes en les manipulant, hypothèses comprises.",
      },
      {
        name: "Chercheurs",
        text: "Comparez des approches et partagez des résultats reproductibles.",
      },
      {
        name: "Ingénieurs",
        text: "Prototypez, évaluez et déployez des modèles adaptés au terrain.",
      },
      { name: "Organisations", text: "Explorez des solutions d’IA documentées et maîtrisées." },
    ],
  },
  principles: {
    label: "Nos principes",
    items: [
      "L’humain reste responsable.",
      "Frugalité.",
      "Respect de la propriété intellectuelle et reconnaissance des auteurs.",
    ],
  },
  ecosystem: {
    label: "Écosystème",
    title: "La composante scientifique de l’écosystème OXTONIA",
    text: "AI Model Factory fait partie d’un ensemble de plateformes complémentaires, consacrées à la recherche, à la formation et à l’usage responsable de l’IA.",
    current: "cette plateforme",
  },
  cta: {
    label: "Accès anticipé",
    title: "Une communauté qui partage, qui crée, dans le respect de chaque contribution.",
    subtitle: "Demandez un accès anticipé. Nous vous écrirons à l’ouverture des premiers accès.",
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
    submit: "Demander un accès",
    errors: {
      name: "Indiquez votre nom.",
      email: "Indiquez une adresse e-mail valide.",
      profile: "Choisissez un profil.",
    },
    successTitle: "Merci, nous avons reçu votre demande.",
    successText: "Nous vous écrirons à l’ouverture des premiers accès.",
    again: "Envoyer une autre demande",
  },
  footer: {
    tagline: "Where Minds Create Value",
    rights: "© 2026 OXTONIA",
    status: "Version provisoire, novembre 2026",
  },
};

export type Dict = typeof fr;

const en: Dict = {
  meta: {
    sphereLabel:
      "Scattered fragments come together into a sphere of connected nodes, an image of AI methods brought together",
    langToggle: "Switch language",
    menu: "Open menu",
    closeMenu: "Close menu",
    expand: "Show description",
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
    label: "AI Model Factory, platform in development",
    title: "Artificial intelligence has no shortage of algorithms. It lacks clarity.",
    subtitle:
      "OXTONIA AI Model Factory brings designing, testing and documenting your AI models into one environment. Every result stays traceable and reproducible.",
    primary: "Request access",
    secondary: "Watch the 60-second film",
  },
  problem: {
    label: "The challenge",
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
        text: "Without a history of data and parameters, nobody can reproduce a result.",
      },
    ],
  },
  concept: {
    label: "The concept",
    title: "A model factory, multi-paradigm by design",
    quote:
      "AI is not just neural networks. Depending on the problem, you need to predict, reason, decide under constraints or optimize. Every approach keeps its place.",
    paradigmsLabel: "Four ways to solve a problem",
    paradigms: ["Predict", "Reason", "Decide", "Optimize"],
    engineTitle: "Common Intelligence Engine",
    engineText:
      "The shared foundation links every Lab and follows each project from one Lab to the next.",
    engineFeatures: [
      {
        title: "Resource identification",
        text: "It clearly references data, models and their authors.",
      },
      { title: "Project history", text: "It keeps every step and every version." },
      { title: "Documentation", text: "It makes assumptions and method choices explicit." },
    ],
  },
  labs: {
    label: "The six Labs",
    title: "Every family of methods has its own lab",
    subtitle:
      "Six specialised environments, connected by one foundation. Open a Lab to read what it does.",
    items: [
      {
        name: "Data Lab",
        question: "Is my data ready to use?",
        text: "Prepare, document and generate data. Every dataset keeps its source and the history of its transformations.",
      },
      {
        name: "Learning & Neuronal Lab",
        question: "Which model learns best from my data?",
        text: "Train and compare machine learning and deep learning models, with parameters recorded.",
      },
      {
        name: "Intelligent Reasoning Lab",
        question: "How do I decide when rules and uncertainty matter?",
        text: "Combine rules, probabilities, fuzzy logic, multi-criteria decision and optimization.",
      },
      {
        name: "NLP & LLM Lab",
        question: "How do I put a language model to work on my texts?",
        text: "Work with language through generative models and build assistants.",
      },
      {
        name: "Hybrid AI Lab",
        question: "Should I combine several approaches?",
        text: "Pair several families of methods, and only when the problem justifies it.",
      },
      {
        name: "Deployment & Frugal AI Lab",
        question: "Can my model run on a small device?",
        text: "Make your models lighter so you can run them, including on Edge devices.",
      },
    ],
  },
  video: {
    label: "Video",
    title: "Discover OXTONIA in 60 seconds",
    placeholder: "The presentation film will be added soon.",
    playLabel: "OXTONIA presentation film",
  },
  modes: {
    label: "Three ways to work",
    title: "Choose your level. Your assumptions stay visible at every step.",
    tabsLabel: "Ways of working",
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
    label: "Traceability",
    title: "Every dataset, every parameter, every result stays traceable and reproducible.",
    steps: ["Data", "Model", "Result"],
    verified: "Reproducible",
    fairIntro: "Projects follow the FAIR principles.",
    fair: [
      { letter: "F", word: "Findable" },
      { letter: "A", word: "Accessible" },
      { letter: "I", word: "Interoperable" },
      { letter: "R", word: "Reusable" },
    ],
  },
  audience: {
    label: "Who it’s for",
    title: "A platform for every way of doing science",
    items: [
      { name: "Students", text: "Understand methods by working with them, assumptions included." },
      { name: "Researchers", text: "Compare approaches and share reproducible results." },
      { name: "Engineers", text: "Prototype, evaluate and deploy models fit for the field." },
      { name: "Organizations", text: "Explore documented, well-understood AI solutions." },
    ],
  },
  principles: {
    label: "Our principles",
    items: [
      "Humans remain accountable.",
      "Frugality.",
      "Respect for intellectual property and recognition of authors.",
    ],
  },
  ecosystem: {
    label: "Ecosystem",
    title: "The scientific component of the OXTONIA ecosystem",
    text: "AI Model Factory is part of a set of complementary platforms dedicated to research, training and the responsible use of AI.",
    current: "this platform",
  },
  cta: {
    label: "Early access",
    title: "A community that shares and creates, respecting every contribution.",
    subtitle: "Request early access. We will write to you when the first access opens.",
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
    submit: "Request access",
    errors: {
      name: "Please enter your name.",
      email: "Please enter a valid email address.",
      profile: "Please choose a profile.",
    },
    successTitle: "Thank you, we have received your request.",
    successText: "We will write to you when the first access opens.",
    again: "Send another request",
  },
  footer: {
    tagline: "Where Minds Create Value",
    rights: "© 2026 OXTONIA",
    status: "Provisional version, November 2026",
  },
};

export const dictionaries: Record<Lang, Dict> = { fr, en };

/** Platforms of the OXTONIA ecosystem. AI Model Factory is this platform. */
export const ECOSYSTEM = [
  "AI Model Factory",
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
