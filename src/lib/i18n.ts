import { createContext, useContext } from "react";

export type Lang = "fr" | "en";

const fr = {
  science: {
    label: "Le cœur scientifique de l'écosystème",
    title:
      "Aucune méthode n'entre dans l'écosystème sans avoir été testée, comparée et documentée.",
    intro:
      "AI Model Factory est le laboratoire où les méthodes sont conçues, testées et qualifiées. Elles peuvent ensuite alimenter les autres volets, par exemple les moteurs de SOS EXPERT, après adaptation et validation. En retour, les besoins du terrain font naître de nouvelles questions de recherche.",
    loopLabel: "De la recherche à l'usage réel, puis retour aux besoins du terrain",
    loop: ["Besoin du terrain", "Expérimentation", "Qualification", "Moteur intégré", "Usage réel"],
    tableTitle: "Ce que chaque méthode apporte, et sa limite connue",
    columns: ["Méthode", "Ce qu'elle permet", "Limite à tester"],
    methods: [
      {
        name: "Classement multicritère (AHP / TOPSIS)",
        capability: "Classer des profils et comparer des scénarios sur des critères transparents.",
        limit: "Une excellente note individuelle n'assure pas l'efficacité collective.",
      },
      {
        name: "Réseaux de neurones sur graphes (GNN)",
        capability:
          "Représenter les relations entre experts, compétences et projets, et apprendre les complémentarités.",
        limit: "Les données historiques peuvent être rares ou biaisées.",
      },
      {
        name: "Réseaux de neurones bayésiens (BNN)",
        capability: "Estimer l'incertitude sous hypothèses explicites.",
        limit: "Une probabilité calibrée n'est pas une garantie de performance.",
      },
      {
        name: "Réseaux de Petri",
        capability: "Représenter activités, dépendances, ressources et disponibilités.",
        limit: "Le modèle doit être valide au regard des workflows réels.",
      },
      {
        name: "Optimisation sous contraintes",
        capability: "Générer et comparer des configurations d'équipes admissibles.",
        limit: "L'optimalité dépend du modèle et du solveur.",
      },
      {
        name: "Négociation et équilibre de Nash",
        capability: "Comparer des accords possibles sous des préférences explicites.",
        limit:
          "Une solution de Nash n'est pas automatiquement une négociation juste ou juridiquement admissible.",
      },
    ],
    closing: [
      "Chaque méthode est rattachée à ses publications, jeux de données, implémentations, hypothèses, métriques et limites.",
      "L'existence d'une publication ne prouve pas à elle seule qu'une méthode est transférable en production. Elle doit d'abord être qualifiée et comparée à des références.",
    ],
    note: "Méthodes envisagées dans la vision de l'écosystème à maturité.",
  },
  ethics: {
    label: "Éthique",
    title: "L'IA propose. Les personnes décident.",
    intro:
      "Les systèmes intelligents peuvent proposer, analyser et prioriser. Les décisions qui engagent les personnes, leur réputation, leurs droits, une certification ou des obligations contractuelles restent encadrées par des règles explicites, une supervision adaptée et des possibilités de recours.",
    items: [
      {
        title: "Des critères compréhensibles",
        text: "Chaque membre peut comprendre les critères généraux d'admissibilité, de classement et d'attribution des badges. Les biais et la robustesse des méthodes de recommandation sont évalués.",
      },
      {
        title: "Le droit de contester",
        text: "Une décision défavorable ou une correction de profil peut être contestée.",
      },
      {
        title: "Des signaux, pas des sanctions automatiques",
        text: "La détection de fraude, de plagiat ou de manipulation produit des indices et des dossiers d'analyse. Un indice de similarité n'est pas une violation : il faut examiner le contexte, les sources et les droits.",
      },
      {
        title: "Des listes d'exclusion encadrées",
        text: "Critères explicites, preuve, durée, périmètre, autorisations de consultation et voies de contestation. Aucune accusation non établie n'est diffusée publiquement.",
      },
      {
        title: "Pas de tri à partir de la santé",
        text: "Les aspects de santé, de risque de burn-out ou de prédictions comportementales ne servent pas à exclure automatiquement des personnes.",
      },
      {
        title: "Le consentement avant l'accord",
        text: "Aucun accord issu d'une négociation assistée n'est imposé sans le consentement des parties.",
      },
      {
        title: "L'IA assiste, elle ne remplace pas",
        text: "Les actions sensibles sont validées par un humain. Les agents IA peuvent assister les professionnels d'accompagnement, sans se substituer à eux.",
      },
    ],
    closing:
      "Chaque contribution garde sa paternité. Les autorisations de partage et les contextes d'évaluation sont respectés.",
  },
  sovereignty: {
    label: "Souveraineté",
    title: "Garder la maîtrise de ses données, de ses contributions et de la technologie.",
    intro:
      "Une plateforme de confiance ne demande pas d'abandonner le contrôle. OXTONIA est pensé pour que les personnes et les organisations décident de ce qui est partagé, avec qui, et dans quelles conditions.",
    items: [
      {
        title: "Les données",
        text: "Les données personnelles restent dans des systèmes contrôlés. Seules les données nécessaires sont collectées, et les informations ne sont partagées qu’avec les autorisations requises. Les registres distribués ne deviennent jamais des dépôts de documents personnels.",
      },
      {
        title: "Les contributions",
        text: "La paternité des travaux et leurs conditions de diffusion sont préservées. Empreintes cryptographiques, horodatage et tatouage numérique renforcent la preuve, sans remplacer les contrats ni l'établissement juridique de la propriété intellectuelle. Attestations, données et compétences sont conçues pour rester portables lorsque des normes adaptées sont retenues.",
      },
      {
        title: "La technologie",
        text: "Une architecture modulaire, avec des interfaces vérifiables. Une IA frugale qui peut s'exécuter localement sur des systèmes Edge selon les cas d'usage. Un service adapté aux langues, aux fuseaux horaires et aux réglementations de chaque pays.",
      },
    ],
    closing:
      "Les talents locaux, la diaspora et les experts internationaux y sont visibles et reconnus sur les mêmes bases : leurs preuves.",
  },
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
    science: "Science",
    ethique: "Éthique",
    souverainete: "Souveraineté",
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
    vision: "Vision de l’écosystème à maturité. Certains services sont en préparation.",
  },
};

export type Dict = typeof fr;

const en: Dict = {
  science: {
    label: "The scientific heart of the ecosystem",
    title: "No method enters the ecosystem without being tested, compared and documented.",
    intro:
      "AI Model Factory is the laboratory where methods are designed, tested and qualified. They can then feed other parts of the ecosystem, such as the SOS EXPERT engines, after adaptation and validation. In return, needs from the field give rise to new research questions.",
    loopLabel: "From research to real-world use, then back to needs from the field",
    loop: [
      "Needs from the field",
      "Experimentation",
      "Qualification",
      "Integrated engine",
      "Real-world use",
    ],
    tableTitle: "What each method offers, and its known limitation",
    columns: ["Method", "What it enables", "Limitation to test"],
    methods: [
      {
        name: "Multi-criteria ranking (AHP / TOPSIS)",
        capability: "Rank profiles and compare scenarios using transparent criteria.",
        limit: "An excellent individual score does not ensure collective effectiveness.",
      },
      {
        name: "Graph neural networks (GNN)",
        capability:
          "Represent relationships between experts, skills and projects, and learn complementarities.",
        limit: "Historical data may be scarce or biased.",
      },
      {
        name: "Bayesian neural networks (BNN)",
        capability: "Estimate uncertainty under explicit assumptions.",
        limit: "A calibrated probability is not a guarantee of performance.",
      },
      {
        name: "Petri nets",
        capability: "Represent activities, dependencies, resources and availability.",
        limit: "The model must be valid against real workflows.",
      },
      {
        name: "Constrained optimization",
        capability: "Generate and compare feasible team configurations.",
        limit: "Optimality depends on the model and the solver.",
      },
      {
        name: "Negotiation and Nash equilibrium",
        capability: "Compare possible agreements under explicit preferences.",
        limit: "A Nash solution is not automatically a fair or legally admissible negotiation.",
      },
    ],
    closing: [
      "Each method is linked to its publications, datasets, implementations, assumptions, metrics and limitations.",
      "The existence of a publication alone does not prove that a method can be transferred to production. It must first be qualified and compared against baselines.",
    ],
    note: "Methods envisaged in the vision of the mature ecosystem.",
  },
  ethics: {
    label: "Ethics",
    title: "AI proposes. People decide.",
    intro:
      "Intelligent systems can propose, analyse and prioritise. Decisions that affect people, their reputation, their rights, a certification or contractual obligations remain governed by explicit rules, appropriate oversight and opportunities for appeal.",
    items: [
      {
        title: "Understandable criteria",
        text: "Every member can understand the general criteria for eligibility, ranking and badge allocation. Bias and the robustness of recommendation methods are evaluated.",
      },
      {
        title: "The right to challenge",
        text: "An unfavourable decision or a profile correction can be challenged.",
      },
      {
        title: "Signals, not automatic sanctions",
        text: "Fraud, plagiarism or manipulation detection produces indicators and analysis files. A similarity score is not a violation: context, sources and rights must be examined.",
      },
      {
        title: "Exclusion lists with safeguards",
        text: "Explicit criteria, evidence, duration, scope, viewing permissions and avenues for challenge. No unsubstantiated accusation is made public.",
      },
      {
        title: "No screening based on health",
        text: "Health factors, burnout risk or behavioural predictions are not used to automatically exclude people.",
      },
      {
        title: "Consent before agreement",
        text: "No agreement resulting from assisted negotiation is imposed without the consent of the parties.",
      },
      {
        title: "AI assists, it does not replace",
        text: "Sensitive actions are validated by a human. AI agents can assist support professionals without taking their place.",
      },
    ],
    closing:
      "Every contribution retains its authorship. Sharing permissions and evaluation contexts are respected.",
  },
  sovereignty: {
    label: "Sovereignty",
    title: "Keep control of your data, your contributions and the technology.",
    intro:
      "A trusted platform does not ask you to give up control. OXTONIA is designed so that people and organisations decide what is shared, with whom, and under what conditions.",
    items: [
      {
        title: "Data",
        text: "Personal data stays in controlled systems. Only necessary data is collected, and information is shared only with the required permissions. Distributed ledgers never become repositories for personal documents.",
      },
      {
        title: "Contributions",
        text: "Authorship of work and its distribution conditions are preserved. Cryptographic fingerprints, timestamps and digital watermarking strengthen evidence without replacing contracts or the legal establishment of intellectual property. Credentials, data and skills are designed to remain portable when suitable standards are adopted.",
      },
      {
        title: "Technology",
        text: "A modular architecture with verifiable interfaces. Frugal AI that can run locally on Edge systems depending on the use case. A service adapted to the languages, time zones and regulations of each country.",
      },
    ],
    closing:
      "Local talent, the diaspora and international experts are visible and recognised on the same basis: their evidence.",
  },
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
    science: "Science",
    ethique: "Ethics",
    souverainete: "Sovereignty",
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
    vision: "Vision of the mature ecosystem. Some services are in preparation.",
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
