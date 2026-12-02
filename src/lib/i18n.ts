import { createContext, useContext } from "react";

export type Lang = "fr" | "en";

export const PLATFORM_ROUTES = [
  { href: "/ai-model-factory", key: "aiModelFactory" },
  { href: "/sos-expert", key: "sosExpert" },
  { href: "/marketplace", key: "marketplace" },
  { href: "/research", key: "research" },
  { href: "/education", key: "education" },
  { href: "/edge", key: "edge" },
  { href: "/smart-up", key: "smartUp" },
  { href: "/ast", key: "ast" },
] as const;

export type PlatformNavKey = (typeof PLATFORM_ROUTES)[number]["key"];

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
    homeTitle: "OXTONIA AI Model Factory — Où l'esprit crée de la valeur",
    homeDescription:
      "Découvrez nos 8 plateformes complémentaires pour concevoir, expérimenter et documenter vos modèles d'IA. Six Labs spécialisés, SOS EXPERT pour la reconnaissance des compétences, et un écosystème interconnecté.",
  },
  nav: {
    home: "Accueil",
    aiModelFactory: "Model Factory",
    sosExpert: "SOS EXPERT",
    marketplace: "Marketplace",
    research: "Recherche",
    education: "Éducation",
    edge: "Edge",
    smartUp: "Smart-UP",
    ast: "AST",
    contact: "Contact",
  },
  hero: {
    label: "OXTONIA — Là où les connaissances rencontrent les talents et deviennent des réalisations",
    title: "L’intelligence artificielle ne manque pas d’algorithmes. Elle manque de clarté.",
    subtitle:
      "OXTONIA AI Model Factory réunit en un seul environnement la conception, l’expérimentation et la documentation de vos modèles d’IA. Chaque résultat reste traçable et reproductible.",
    primary: "Demander un accès",
    secondary: "Regarder le film de 60 secondes",
    manifesto: "Faire circuler l’intelligence. Donner de la valeur aux talents.",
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
    exploreTitle: "Ce que l'on peut explorer",
    cautionTitle: "À garder en tête",
    note: "Périmètre scientifique des Labs, tel que décrit dans la monographie (version provisoire de novembre 2026).",
    items: [
      {
        name: "Data Lab",
        question: "Mes données sont-elles prêtes à l’emploi ?",
        intro:
          "Une donnée n'est pas qu'un fichier. Le Data Lab aide à comprendre d'où elle vient, ce qu'elle décrit et ce que l'on peut raisonnablement en faire, avant de lancer le moindre modèle. Il couvre l'examen des données existantes comme la génération contrôlée de jeux de données synthétiques.",
        explore: [
          "Tableaux, séries temporelles, images, textes et mesures de capteurs",
          "Exploration et diagnostic : types, distributions, valeurs manquantes, doublons, valeurs atypiques",
          "Nettoyage et transformations, avec conservation de la ressource originale et de chaque version préparée",
          "Valeurs manquantes : suppression, imputation et hypothèses associées",
          "Déséquilibre des classes et rééchantillonnage, sans fuite entre entraînement et évaluation",
          "Provenance et documentation des jeux de données, selon les principes FAIR",
        ],
        caution:
          "Une valeur extrême peut être une erreur de saisie, ou l'observation la plus importante du jeu. Rien ne doit être supprimé automatiquement. Et la documentation d'un jeu de données ne supprime pas les droits qui lui sont associés : confidentialité, restrictions contractuelles, protection des données personnelles.",
      },
      {
        name: "Learning & Neuronal Lab",
        question: "Quel modèle apprend le mieux de mes données ?",
        intro:
          "L'apprentissage automatique construit des modèles à partir d'exemples. Ce Lab va des modèles statistiques classiques aux architectures profondes, pour comparer les méthodes dans des conditions compatibles avec leurs hypothèses. Entraîner un modèle n'est qu'une étape : l'évaluation, l'interprétation et la reproductibilité comptent autant.",
        explore: [
          "Apprentissage supervisé : classification et régression (modèles linéaires, arbres, forêts aléatoires, machines à vecteurs de support)",
          "Apprentissage non supervisé : regroupement et réduction de dimension",
          "Réseaux de neurones et apprentissage profond : convolutionnels, Transformers, architectures résiduelles",
          "Apprentissage de représentations et usage documenté de modèles préentraînés",
          "Apprentissage par renforcement",
        ],
        caution:
          "Un score d'entraînement n'estime pas la capacité à généraliser, et une architecture plus sophistiquée ne garantit pas de meilleurs résultats. Un regroupement numérique ne correspond pas automatiquement à une catégorie scientifique réelle.",
      },
      {
        name: "Intelligent Reasoning Lab",
        question: "Comment décider quand les règles et l’incertitude comptent ?",
        intro:
          "Toute l'IA ne passe pas par un jeu de données d'entraînement. Ce Lab rassemble les approches qui représentent explicitement les connaissances, gèrent l'incertitude et aident à décider, en gardant bien distincts leurs formalismes.",
        explore: [
          "Représentation des connaissances : logique, ontologies, systèmes à règles",
          "Réseaux bayésiens pour estimer des situations incertaines",
          "Ensembles flous et inférence linguistique (« élevé », « faible », « proche »)",
          "Aide multicritère à la décision : AHP, TOPSIS, PROMETHEE, ELECTRE",
          "Analyse de sensibilité et de robustesse des classements",
          "Optimisation sous contraintes : planification, allocation de ressources, ordonnancement",
        ],
        caution:
          "Une règle n'est pas valide parce qu'elle existe. Un arc dans un réseau bayésien ne prouve pas une causalité, un degré d'appartenance floue n'est pas une probabilité, et un coefficient TOPSIS n'est pas une probabilité de réussite.",
      },
      {
        name: "NLP & LLM Lab",
        question: "Comment faire travailler un modèle de langage sur mes textes ?",
        intro:
          "Le langage ne se résume pas aux grands modèles génératifs. Ce Lab permet d'expérimenter et d'évaluer des méthodes classiques, statistiques et neuronales selon la langue, le domaine et l'usage, et d'étudier les systèmes conversationnels.",
        explore: [
          "Méthodes classiques : tokenisation, analyse morphologique, lemmatisation, règles, n-grammes",
          "Représentations contextualisées et modèles d'encodage pour la compréhension et la classification",
          "Modèles génératifs et leurs limites",
          "Adaptation des modèles : instructions, exemples en contexte, ajustement, ressources externes",
          "Multilinguisme, dont le français et l'arabe",
        ],
        caution:
          "Un texte plausible n'est pas un texte exact. Une bonne performance en anglais ne garantit pas la même qualité en français ou en arabe, et un modèle spécialisé n'est pas automatiquement plus fiable qu'un modèle généraliste. Une méthode classique peut suffire quand la transparence des règles est prioritaire.",
      },
      {
        name: "Hybrid AI Lab",
        question: "Faut-il combiner plusieurs approches ?",
        intro:
          "Les paradigmes de l'IA se complètent : les réseaux apprennent des représentations, les règles portent des connaissances explicites, les modèles probabilistes traitent l'incertitude, l'optimisation cherche sous contraintes. Ce Lab examine quand leur articulation répond mieux à un problème qu'une méthode seule, et pas seulement comment les empiler.",
        explore: [
          "Hybridation séquentielle, parallèle, hiérarchique ou intégrée",
          "Approches neuro-symboliques",
          "Approches probabilistes-floues",
          "Exemple de chaîne : détecter un événement à partir de données, l'interpréter par des règles, puis chercher une action qui respecte des contraintes métier",
        ],
        caution:
          "Mettre plusieurs algorithmes dans le même catalogue ne fait pas une architecture hybride. L'hybridation n'est pas une garantie d'amélioration : elle se justifie, se compare et s'analyse. Une prédiction transmise à un moteur de raisonnement reste une estimation, pas un fait vérifié.",
      },
      {
        name: "Deployment & Frugal AI Lab",
        question: "Mon modèle peut-il tourner sur un petit appareil ?",
        intro:
          "Une méthode excellente en laboratoire ne fonctionne pas forcément sur le terrain : mémoire, latence, énergie, communication, sécurité et maintenance changent la donne. Ce Lab étudie comment adapter et évaluer les modèles pour différents environnements, par la mesure plutôt que par des qualificatifs comme « léger » ou « vert ».",
        explore: [
          "Exécution sur stations de travail, serveurs, Cloud ou équipements Edge",
          "TinyML et équipements très contraints",
          "Architectures neuronales efficientes",
          "Compression : élagage, quantification, distillation",
          "Comparaison avant et après adaptation, sur le matériel cible",
          "Mesure conjointe de l'exactitude, de la latence et de l'énergie",
        ],
        caution:
          "La frugalité n'est pas une réduction automatique de l'impact environnemental. Un modèle exportable n'est pas un composant qualifié pour l'exploitation tant qu'il n'a pas été validé sur le matériel cible.",
      },
    ],
  },
  video: {
    label: "Vidéo",
    title: "Découvrez OXTONIA en 60 secondes",
    placeholder: "Le film de présentation sera ajouté prochainement.",
    playLabel: "Film de présentation d’OXTONIA",
  },
  sosExpert: {
    label: "SOS EXPERT",
    title: "Reconnaître les compétences, constituer des équipes, mobiliser l'expertise",
    subtitle: "Une fédération ouverte aux talents IA, DATA, automatisation",
    intro:
      "SOS EXPERT est une plateforme de reconnaissance des compétences, de constitution d'équipes et de mobilisation de l'expertise à la demande. Chaque compétence est évaluée, mesurée et certifiée selon un système de grades et de finitions.",
    badgeLabel: "Badge G1-G9",
    badgeTitle: "Des badges méritocratiques de G1 à G9",
    badgeIntro:
      "Chaque expertise est reconnue par un grade qui progresse avec l'expérience, la production et les validations. Les finitions Mat, Satin ou LaQUO témoignent de la qualité de l'acquisition.",
    finitionsLabel: "Finitions",
    badges: [
      {
        grade: "G1-G3",
        level: "Découverte",
        description: "Compétences fondamentales, maîtrise des bases",
        finitions: "Satin",
      },
      {
        grade: "G4-G6",
        level: "Expertise",
        description: "Compétences avancées, capacité à former et guider",
        finitions: "Mat",
      },
      {
        grade: "G7-G9",
        level: "Master",
        description: "Compétences de pointe, leadership et innovation",
        finitions: "LaQUO",
      },
    ],
    portals: {
      title: "Portails dédiés aux métiers",
      intro:
        "Chaque portail propose une interface adaptée aux besoins spécifiques de chaque communauté de pratique.",
      items: [
        {
          name: "AI Lab Portal",
          benefit: "Accéder aux modèles, méthodes et résultats des Labs d'AI Model Factory",
          features: [
            "Interface de recherche par méthode",
            "Accès aux résultats qualifiés",
            "Documentation reproductible",
          ],
        },
        {
          name: "Data Science Portal",
          benefit: "Explorer les jeux de données, outils d'analyse et pipelines de transformation",
          features: [
            "Catalogue de données FAIR",
            "Outils d'exploration et de nettoyage",
            "Pipelines reproductibles",
          ],
        },
        {
          name: "Automation Portal",
          benefit: "Découvrir, configurer et piloter les workflows d'automatisation",
          features: [
            "Catalogue de processus automatisables",
            "Moteurs d'exécution Edge",
            "Surveillance en temps réel",
          ],
        },
        {
          name: "Research Portal",
          benefit: "Organiser projets, publications, collaborations scientifiques",
          features: [
            "Gestion de projets de recherche",
            "Bibliographie et publications",
            "Outils de collaboration",
          ],
        },
      ],
    },
    aiEngines: {
      title: "Moteurs IA pour l'évaluation et l'intégration",
      intro:
        "Des moteurs spécialisés transforment les compétences, données et résultats en valeur actionnable.",
      methodLabel: "Méthode",
      outputLabel: "Sortie",
      engines: [
        {
          name: "Expertise Matching Engine",
          purpose: "Faire le lien entre besoins, compétences et projets",
          method: "Analyse des profils, matching sémantique, recommandation d'équipes",
          output: "Liste d'experts pertinents, évaluation des compétences",
        },
        {
          name: "Team Composition Engine",
          purpose: "Constituer des équipes optimales selon les objectifs et contraintes",
          method: "AHP, TOPSIS, optimisation sous contraintes",
          output: "Équipes recomposées, plan de ressources",
        },
        {
          name: "Certification Engine",
          purpose: "Évaluer, valider et certifier les compétences",
          method: "Tests, exercices, validation par pairs, audit de production",
          output: "Badge attribué, niveau Gx, finition qualité",
        },
        {
          name: "AI Solutions Recommender",
          purpose: "Recommander les solutions IA adaptées aux besoins",
          method: "Analyse de besoin, matching avec catalogue, estimation d'impact",
          output: "Solutions proposées, plan d'intégration",
        },
      ],
    },
    interoperability: {
      title: "Interopérabilité avec AI Model Factory",
      intro:
        "Les résultats des Labs nourrissent SOS EXPERT, les besoins de SOS EXPERT alimentent les nouvelles questions de recherche.",
      flows: [
        {
          from: "AI Model Factory",
          to: "SOS EXPERT",
          description: "Les modèles qualifiés sont intégrés comme moteurs d'évaluation",
        },
        {
          from: "SOS EXPERT",
          to: "AI Model Factory",
          description: "Les besoins terrain deviennent des questions de recherche",
        },
      ],
    },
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
          "Parcours guidés par l'IA",
          "Interface glisser-déposer intuitive",
          "Hypothèses visibles dans le plan de travail",
          "Validation automatique des résultats",
          "Export en documentation interactive",
        ],
      },
      {
        name: "LowCode",
        lead: "Ajustez les étapes clés avec des blocs paramétrables.",
        points: [
          "Configuration par blocs modulaires",
          "Scripts personnalisés pour la logique métier",
          "Comparaison des méthodes dans un tableau de bord",
          "Suivi des performances et métriques",
          "Intégration facile avec les API existantes",
        ],
      },
      {
        name: "Code",
        lead: "Accédez à tout le pipeline et étendez-le librement.",
        points: [
          "Contrôle total sur chaque paramètre",
          "Extension via SDK et modules Python",
          "Export documenté, versionné et reproductible",
          "Intégration CI/CD pour le déploiement",
          "Débogage avancé avec logs détaillés",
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
    label: "L’écosystème OXTONIA",
    title: "Huit univers complémentaires pour l’innovation en IA",
    text: "OXTONIA fédère les connaissances, les compétences, les technologies et les initiatives au sein d’un même écosystème de création de valeur. Le monde ne manque ni d’idées, ni de chercheurs, ni d’experts, ni d’outils. Ce qui manque souvent, ce sont les passerelles : entre une découverte et son application, entre une compétence et le projet qui en a besoin, entre une ambition entrepreneuriale et les ressources pour la réaliser.",
    current: "cette plateforme",
    universities: [
      {
        name: "AI Model Factory",
        benefit: "Explorer, créer, comparer et rendre reproductibles les méthodes et modèles d’IA",
        key1: "Expérimentation scientifique rigoureuse",
        key2: "Six Labs spécialisés avec traçabilité",
        link: "Voir les six Labs",
      },
      {
        name: "SOS EXPERT / AI Experts Federation",
        benefit:
          "Reconnaître les compétences, constituer des équipes et mobiliser l’expertise à la demande",
        key1: "Badge méritocratique G1-G9 avec finitions Mat/Satin/LaQUO",
        key2: "Fédération ouverte aux talents IA, DATA, automatisation",
        link: "Découvrir SOS EXPERT",
      },
      {
        name: "AI Solutions Marketplace",
        benefit: "Mettre à disposition des solutions IA en service ou à intégrer",
        key1: "Catalogue de solutions qualifiées pour usage concret",
        key2: "Intégration assistée par des experts SOS EXPERT",
        link: "Explorer les solutions",
      },
      {
        name: "Scientific Research Platform",
        benefit:
          "Organiser les projets, publications, collaborations et productions scientifiques",
        key1: "Espaces dédiés aux projets, laboratoires, équipes",
        key2: "Valorisation des publications et contributions",
        link: "Rejoindre la recherche",
      },
      {
        name: "AI Education & Training",
        benefit: "Former, accompagner, transmettre les savoirs et développer les compétences",
        key1: "Parcours guidés et ateliers pratiques",
        key2: "Formations par des experts du terrain",
        link: "Proposer une formation",
      },
      {
        name: "Green Edge Tiny Engine",
        benefit: "Porter l’intelligence sur les systèmes Edge et environnements contraints",
        key1: "TinyML sur équipements très contraints",
        key2: "Exécution locale selon les cas d’usage",
        link: "Découvrir l’Edge AI",
      },
      {
        name: "Smart-UP",
        benefit: "Accompagner les idées, projets et initiatives entrepreneuriales",
        key1: "Formalisation de besoins et modèles économiques",
        key2: "Mobilisation d’experts, mentors, partenaires",
        link: "Structurer son projet",
      },
      {
        name: "AST - Agents de Survie Technologique",
        benefit: "Accompagner l’adoption des technologies dans les activités",
        key1: "Capaciter les personnes à apprivoiser les nouvelles technologies",
        key2: "Faciliter la continuité des pratiques professionnelles",
        link: "Devenir un Agent Technologique",
      },
    ],
  },
  pages: {
    aiModelFactory: {
      metaTitle: "AI Model Factory — Six Labs spécialisés | OXTONIA",
      metaDescription:
        "Explorez, créez, comparez et rendez reproductibles les méthodes et modèles d'IA grâce aux six Labs spécialisés d'OXTONIA AI Model Factory.",
      label: "AI Model Factory",
      title: "Laboratoire IA — Six Labs spécialisés",
      intro:
        "Une usine à modèles multi-paradigme pour explorer, expérimenter et rendre reproductibles vos recherches en intelligence artificielle. Chaque approche garde sa trace, chaque résultat peut être reproduit.",
      imageAlt: "Schéma des six Labs spécialisés OXTONIA",
      connectedLabel: "Passerelles",
      connectedTitle: "Connecté à l'écosystème OXTONIA",
      connectedIntro:
        "L'AI Model Factory est au cœur des huit plateformes interconnectées. Les modèles qualifiés alimentent SOS EXPERT, la Marketplace, la recherche et l'Edge.",
      contactTitle: "Prêt à commencer votre exploration ?",
      contactSubtitle:
        "Demandez un accès aux six Labs spécialisés et au Common Intelligence Engine.",
    },
    sosExpert: {
      metaTitle: "SOS EXPERT — Reconnaissance des compétences | OXTONIA",
      metaDescription:
        "SOS EXPERT reconnaît les compétences, constitue des équipes et mobilise l'expertise grâce aux badges méritocratiques G1-G9 (Mat, Satin, LaQUO).",
      label: "SOS EXPERT",
      title: "SOS EXPERT — Reconnaissance des compétences",
      intro:
        "Un système méritocratique de reconnaissance des compétences, de constitution d'équipes et de mobilisation de l'expertise IA, DATA et automatisation.",
      imageAlt: "Architecture de la fédération SOS EXPERT",
      contactTitle: "Rejoignez l'écosystème SOS EXPERT",
      contactSubtitle:
        "Faites reconnaître vos compétences ou mobilisez une équipe qualifiée pour vos projets.",
    },
    marketplace: {
      metaTitle: "AI Solutions Marketplace — Solutions d'IA qualifiées | OXTONIA",
      metaDescription:
        "Catalogue de solutions d'IA documentées selon les principes FAIR et intégrables avec l'accompagnement des experts SOS EXPERT.",
      label: "Marketplace",
      title: "AI Solutions Marketplace",
      intro:
        "Mettez à disposition des solutions d'IA documentées, testables et reproductibles. Un catalogue de solutions qualifiées pour un usage concret, intégrable par des experts SOS EXPERT.",
      imageAlt: "Catalogue AI Solutions Marketplace OXTONIA",
      catalog: {
        label: "Catalogue",
        title: "Solutions qualifiées",
        intro:
          "Chaque solution du catalogue est évaluée, documentée selon les principes FAIR et associée à des badges de compétences validés.",
        badgeText: "Solution",
        actionLabel: "Demander une fiche",
        items: [
          {
            title: "Détecteur d'anomalies IA",
            description: "Module d'analyse comportementale et de détection d'écarts sur flux tabulaires et textuels.",
            tags: ["ML", "Tabulaire", "NLP"],
            certified: "Expert IA G5",
          },
          {
            title: "Assistant réglementaire",
            description: "Agent conversationnel documenté pour l'aide à la conformité et au recours administratif.",
            tags: ["LLM", "RAG", "Workflow"],
            certified: "Expert Conformité G4",
          },
          {
            title: "Planificateur logistique",
            description: "Optimisation sous contraintes de chaînes d'approvisionnement et d'ordonnancement.",
            tags: ["Optimisation", "Contraintes", "Simulation"],
            certified: "Expert Logistique G3",
          },
        ],
      },
      integration: {
        label: "Intégration",
        title: "Intégration par les experts",
        intro:
          "Chaque solution peut être intégrée dans votre environnement par des experts SOS EXPERT certifiés, afin d'assurer la qualité technique et l'adéquation métier.",
        steps: [
          {
            title: "Audit des besoins",
            text: "Identifier les besoins fonctionnels et les contraintes techniques.",
          },
          {
            title: "Matching avec le catalogue",
            text: "Sélectionner la ou les solutions adaptées au contexte.",
          },
          {
            title: "Validation par l'expert",
            text: "Mobilisation d'un expert certifié pour l'intégration et les tests.",
          },
          {
            title: "Déploiement traçable",
            text: "Mise en production avec documentation complète et reproductible.",
          },
        ],
        providerTitle: "Pour les fournisseurs",
        providerText:
          "Publiez votre solution dans le catalogue OXTONIA et gagnez en visibilité auprès d'une communauté d'experts et d'organisations.",
        providerCta: "Proposer une solution",
      },
      quality: {
        label: "Qualité",
        title: "Exigences de qualité et de souveraineté",
        cards: [
          {
            title: "Documentation FAIR",
            text: "Chaque solution dispose d'une documentation complète, traçable et reproductible.",
          },
          {
            title: "Tests reproductibles",
            text: "Protocoles d'évaluation et jeux de référence documentant les limites connues.",
          },
          {
            title: "Certification SOS EXPERT",
            text: "Les intégrateurs sont évalués par un système transparent de badges méritocratiques.",
          },
        ],
        sovereigntyTitle: "Souveraineté numérique",
        sovereigntyItems: [
          "Données conservées sous votre contrôle",
          "Architecture modulaire sans dépendance imposée",
          "Journalisation et audit complet des exécutions",
          "Documentation transparente des hypothèses",
        ],
      },
      contactTitle: "Prêt à intégrer ou publier ?",
      contactSubtitle: "Écrivez-nous pour accéder au catalogue ou soumettre une solution qualifiée.",
    },
    research: {
      metaTitle: "Research Platform — Plateforme scientifique | OXTONIA",
      metaDescription:
        "Organisez vos projets, publications et collaborations scientifiques dans un environnement dédié aux chercheurs et aux laboratoires.",
      label: "Research",
      title: "Scientific Research Platform",
      intro:
        "Organisez vos projets, publications et collaborations scientifiques dans un environnement dédié aux chercheurs et aux laboratoires.",
      imageAlt: "Cycle de recherche collaborative OXTONIA",
      projects: {
        label: "Projets",
        title: "Gestion de projets scientifiques",
        intro:
          "Chaque projet suit le cycle de vie scientifique : conception, exécution, analyse et publication. Toutes les données et méthodes sont documentées selon les principes FAIR.",
        items: [
          {
            title: "Projet Prédiction épidémiologique",
            status: "Actif",
            description: "Modélisation spatio-temporelle pour l'anticipation de dynamiques sanitaires.",
          },
          {
            title: "Analyse de sentiment multilingue",
            status: "En cours",
            description: "Évaluation linguistique transversale sur quinze langues documentées.",
          },
          {
            title: "Optimisation carbone-énergie",
            status: "Planifié",
            description: "Optimisation multi-objectif pour la réduction de consommation industrielle.",
          },
        ],
        lifecycleTitle: "Cycle de vie du projet",
        lifecycle: [
          { stage: "Conception", detail: "Hypothèses explicites et protocole expérimental" },
          { stage: "Exécution", detail: "Collecte documentée et expérimentation" },
          { stage: "Analyse", detail: "Résultats comparés, incertitudes et validation" },
          { stage: "Publication", detail: "Partage des artefacts et reproductibilité" },
        ],
      },
      publications: {
        label: "Publications",
        title: "Travaux et prépublications",
        items: [
          {
            title: "Towards Multimodal Language Models",
            authors: "M. Dupont, A. Martin, et al.",
            venue: "Atelier multimodalité, 2025",
            status: "Publié",
          },
          {
            title: "FAIR Data Practices in AI Research",
            authors: "L. Chen, S. Kumar, et al.",
            venue: "Atelier pratiques FAIR, 2025",
            status: "Accepté",
          },
          {
            title: "Reproducible ML Pipelines",
            authors: "T. Schneider, Équipe OXTONIA",
            venue: "Cahier technique, 2025",
            status: "Préprint",
          },
          {
            title: "Constraint-Based Reasoning for LLMs",
            authors: "P. Dubois, K. Li",
            venue: "Symposium raisonnement hybride, 2026",
            status: "En révision",
          },
          {
            title: "Edge vs Cloud: Energy-Accuracy Trade-offs",
            authors: "S. Rossi, M. Tanaka",
            venue: "Atelier IA frugale, 2026",
            status: "Soumis",
          },
        ],
      },
      collaboration: {
        label: "Collaboration",
        title: "Collaborations et partenariats",
        intro:
          "OXTONIA favorise les collaborations internationales et interdisciplinaires entre laboratoires, chercheurs indépendants et équipes R&D.",
        typesLabel: "Types de collaborations",
        types: [
          {
            title: "Équipes de recherche",
            text: "Groupes inter-universitaires et protocoles partagés",
          },
          {
            title: "Échanges internationaux",
            text: "Visites scientifiques et co-encadrement entre communautés",
          },
          {
            title: "Académique-industriel",
            text: "Transfert méthodologique et cas d'usage mesurés",
          },
          {
            title: "Science ouverte",
            text: "Séminaires, jeux d'évaluation et cahiers reproductibles",
          },
        ],
        ctaTitle: "Devenir collaborateur",
        ctaText:
          "Rejoignez notre réseau de recherche ouvert avec une infrastructure traçable et un cadre de citation clair.",
        ctaButton: "Proposer une collaboration",
      },
      contactTitle: "Prêt à collaborer ?",
      contactSubtitle: "Présentez votre laboratoire ou votre thématique de recherche.",
    },
    education: {
      metaTitle: "AI Education & Training — Formation IA | OXTONIA",
      metaDescription:
        "Parcours guidés, ateliers pratiques et mentorat par des experts du terrain pour maîtriser l'IA de façon rigoureuse.",
      label: "Éducation",
      title: "AI Education & Training",
      intro:
        "Formez, accompagnez et transmettez les savoirs avec des formations conçues par des experts du terrain, des ateliers pratiques et des parcours guidés.",
      imageAlt: "Parcours de formation AI Education & Training OXTONIA",
      programs: {
        label: "Programmes",
        title: "Programmes de formation",
        actionLabel: "Demander le programme",
        badgePrefix: "Badge",
        items: [
          {
            title: "Fondamentaux IA appliquée",
            level: "Niveau 1-2",
            duration: "12 semaines",
            description: "Maîtrise des bases de l'IA avec projets concrets et hypothèses explicites.",
            badge: "G2",
          },
          {
            title: "Pratique avancée Machine Learning",
            level: "Niveau 3-4",
            duration: "8 semaines",
            description: "Comparaison de modèles, évaluation rigoureuse et reproductibilité.",
            badge: "G4",
          },
          {
            title: "Ingénierie IA Edge",
            level: "Niveau 5",
            duration: "6 semaines",
            description: "Déploiement sur systèmes contraints, TinyML et mesure énergétique.",
            badge: "G5",
          },
        ],
        certTitle: "Parcours qualifiants",
        certText:
          "Chaque parcours prépare à l'évaluation par les pairs et à l'attribution de badges SOS EXPERT.",
        certDetails: [
          { term: "Principes pédagogiques", def: "Apprentissage par problèmes, projets concrets, mentorat" },
          { term: "Méthodes", def: "Ateliers pratiques, revues de code, validations par pairs" },
          { term: "Format", def: "En ligne et présentiel, avec suivi personnalisé" },
        ],
      },
      methods: {
        label: "Méthodes",
        title: "Approche pédagogique active",
        intro:
          "Notre approche repose sur l'apprentissage par la résolution de problèmes. Chaque module combine théorie, ateliers pratiques et révision par les pairs.",
        workshopsTitle: "Ateliers clés",
        workshops: [
          {
            title: "Exploration des données",
            duration: "2h",
            description: "Techniques de diagnostic, documentation FAIR et analyse exploratoire.",
          },
          {
            title: "Modélisation",
            duration: "3h",
            description: "Construction d'expériences, validation croisée et comparaison de métriques.",
          },
          {
            title: "Déploiement",
            duration: "2h30",
            description: "Packaging, reproductibilité et suivi en exploitation.",
          },
          {
            title: "Éthique & Responsabilité",
            duration: "1h30",
            description: "Biais, équité, confidentialité et traçabilité des décisions.",
          },
        ],
        testimonialsTitle: "Retours d'apprenants",
        testimonials: [
          {
            quote:
              "Les ateliers m'ont permis de comprendre non seulement comment entraîner un modèle, mais comment justifier chaque hypothèse.",
            author: "Marie — Ingénieure ML",
          },
          {
            quote:
              "Le module Edge m'a aidé à mesurer précisément la latence et la consommation de mon modèle sur matériel contraint.",
            author: "Jean — Chercheur en robotique",
          },
        ],
      },
      experts: {
        label: "Formateurs",
        title: "Formateurs référents SOS EXPERT",
        intro:
          "Apprenez auprès de praticiens et de chercheurs évalués sur leurs réalisations, ou proposez votre propre parcours.",
        items: [
          {
            name: "Dr. Amélie Martin",
            specialization: "Apprentissage automatique",
            certifications: "G3, G5",
            rating: "4.9 / 5",
          },
          {
            name: "Prof. Karim Ben Ali",
            specialization: "Optimisation & Recherche opérationnelle",
            certifications: "G4",
            rating: "4.8 / 5",
          },
          {
            name: "Sara Kim",
            specialization: "IA Éthique & Réglementation",
            certifications: "G5",
            rating: "5.0 / 5",
          },
        ],
      },
      contactTitle: "Prêt à commencer votre formation ?",
      contactSubtitle: "Indiquez le parcours qui vous intéresse ou proposez un atelier.",
    },
    edge: {
      metaTitle: "Green Edge Tiny Engine — IA frugale et Edge | OXTONIA",
      metaDescription:
        "Portez l'intelligence sur les systèmes Edge et environnements contraints grâce au TinyML et à l'exécution locale mesurée.",
      label: "Green Edge",
      title: "Green Edge Tiny Engine",
      intro:
        "Portez l'intelligence sur les systèmes Edge et environnements contraints grâce au TinyML. Exécution locale selon les cas d'usage, avec mesure conjointe de l'exactitude, de la latence et de l'énergie.",
      imageAlt: "Architecture matérielle Green Edge Tiny Engine",
      capabilities: {
        label: "Capacités",
        title: "Capacités techniques",
        intro:
          "Green Edge Tiny Engine adapte et évalue les modèles pour des appareils à ressources limitées sur matériel cible réel.",
        sublabel: "Techniques d'adaptation",
        items: [
          {
            title: "Élagage & Quantification",
            description: "Réduction mesurée de l'empreinte mémoire avec comparaison avant et après adaptation.",
          },
          {
            title: "Distillation",
            description: "Transfert vers des modèles compacts adaptés à l'exécution rapide sur Edge.",
          },
          {
            title: "Exécution multi-cibles",
            description: "Interfaces vérifiables pour Raspberry Pi, Jetson Nano et microcontrôleurs ESP32.",
          },
          {
            title: "Profilage matériel",
            description: "Sélection et validation des modèles sous contraintes strictes de latence et d'énergie.",
          },
        ],
        specsTitle: "Spécifications cibles",
        specs: [
          { term: "Processeurs", def: "ARM Cortex-M, RISC-V, x86 basse consommation" },
          { term: "Mémoire", def: "De 64 Ko à 8 Go de RAM" },
          { term: "Alimentation", def: "Adapté aux systèmes sur batterie et solaires" },
          { term: "Mises à jour", def: "Déploiement OTA signé et vérifiable" },
        ],
      },
      useCases: {
        label: "Cas d'usage",
        title: "Cas d'usage Edge",
        items: [
          {
            title: "Surveillance IoT",
            description: "Détection locale d'anomalies sur flux capteurs ou caméra embarquée.",
            metrics: "Cible : faible latence, traitement local",
          },
          {
            title: "Agriculture de précision",
            description: "Analyse embarquée d'images et de mesures hydriques sur parcelle.",
            metrics: "Autonomie énergétique sur terrain isolé",
          },
          {
            title: "Dispositifs portables",
            description: "Suivi continu de signaux physiologiques sans transfert cloud systématique.",
            metrics: "Confidentialité des données personnelles",
          },
          {
            title: "Mobilité contrainte",
            description: "Perception locale d'obstacles en environnement sans connectivité fiable.",
            metrics: "Fonctionnement hors ligne",
          },
          {
            title: "Industrie",
            description: "Analyse vibratoire pour la maintenance préventive d'équipements.",
            metrics: "Filtrage local avant remontée d'alertes",
          },
          {
            title: "Énergies renouvelables",
            description: "Estimation locale de production solaire et éolienne à court horizon.",
            metrics: "Couplage capteurs locaux",
          },
        ],
      },
      performance: {
        label: "Mesure",
        title: "Mesure & Déploiement",
        intro:
          "La frugalité se vérifie sur le matériel cible : exactitude, latence, mémoire et énergie sont mesurées ensemble plutôt que supposées.",
        metricsTitle: "Indicateurs suivis",
        metrics: [
          { metric: "Exactitude post-compression", value: "Évaluée", detail: "Comparée au modèle de référence" },
          { metric: "Consommation énergétique", value: "Mesurée", detail: "En mW / mJ par inférence sur cible" },
          { metric: "Latence d'inférence", value: "Locale", detail: "Sans aller-retour réseau requis" },
          { metric: "Empreinte mémoire", value: "Bornée", detail: "Adaptée à la RAM et à la flash disponibles" },
        ],
        runtimesTitle: "Environnements cibles",
        runtimes: ["MicroPython", "TF Lite Micro", "ONNX Runtime", "Rust embarqué"],
        deployTitle: "Chaîne de validation",
        deployText: "Qualification progressive avant mise en service sur le terrain.",
        deploySteps: [
          "Préparation et compression du modèle",
          "Construction du binaire embarqué",
          "Banc de mesure sur matériel cible",
          "Déploiement signé et suivi",
        ],
      },
      contactTitle: "Prêt à déployer sur Edge ?",
      contactSubtitle: "Décrivez vos contraintes matérielles et votre cas d'usage.",
    },
    smartUp: {
      metaTitle: "Smart-UP — Accompagnement entrepreneurial | OXTONIA",
      metaDescription:
        "Accompagnement des idées, projets et initiatives entrepreneuriales avec formalisation de besoins, modèles économiques et mobilisation d'experts.",
      label: "Smart-UP",
      title: "Smart-UP — Accompagnement d'idées",
      intro:
        "Accompagnez vos idées et projets entrepreneuriaux avec formalisation de besoins, modèles économiques et mobilisation d'experts, mentors et partenaires.",
      imageAlt: "Parcours entrepreneurial Smart-UP OXTONIA",
      process: {
        label: "Processus",
        title: "Notre méthode",
        intro:
          "Un parcours structuré pour passer d'une intuition à un projet documenté, techniquement crédible et économiquement viable.",
        steps: [
          {
            title: "Explorer",
            text: "Identifier le problème réel, valider le besoin et cartographier l'écosystème.",
          },
          {
            title: "Concevoir",
            text: "Construire un prototype traçable et définir le modèle économique.",
          },
          {
            title: "Valider",
            text: "Confronter l'hypothèse aux utilisateurs, experts et mentors.",
          },
          {
            title: "Déployer",
            text: "Structurer la mise en production et mobiliser les partenaires adaptés.",
          },
        ],
        teamTitle: "Accompagnement pluridisciplinaire",
        team: [
          { name: "Julien Moreau", role: "Mentor produit IA", expertise: "Amorçage de projets" },
          { name: "Fatima Zahra", role: "Conseillère stratégique", expertise: "Modèles économiques" },
          { name: "Thomas Klein", role: "Ingénieur R&D", expertise: "Prototypage & architecture" },
        ],
      },
      stories: {
        label: "Trajectoires",
        title: "Exemples de démarches accompagnées",
        items: [
          {
            title: "Triage clinique hors ligne",
            description:
              "Prototype d'aide à l'orientation basé sur des capteurs portables et des modèles compacts exécutés localement.",
            status: "Prototype terrain",
            team: "Équipe pluridisciplinaire",
          },
          {
            title: "Suivi hydrique agricole",
            description:
              "Système de prévision d'irrigation couplant imagerie et capteurs locaux pour réduire la consommation d'eau.",
            status: "Pilote régional",
            team: "Co-conception agronomique",
          },
        ],
        pillarsTitle: "Ce que Smart-UP réunit",
        pillars: [
          { label: "Cadrage", value: "Besoins & valeur" },
          { label: "Prototypage", value: "Accès aux Labs" },
          { label: "Expertise", value: "Réseau SOS EXPERT" },
          { label: "Déploiement", value: "Passerelle Marketplace" },
        ],
      },
      support: {
        label: "Soutien",
        title: "Espace d'accompagnement",
        intro:
          "Rejoignez des mentors, des chercheurs et des praticiens pour tester vos hypothèses et structurer votre initiative.",
        channelsTitle: "Canaux dédiés",
        channels: [
          {
            title: "Ateliers porteurs de projets",
            text: "Retours d'expérience techniques et revue d'architecture.",
          },
          {
            title: "Comités de mentors",
            text: "Échanges réguliers avec des experts sectoriels et scientifiques.",
          },
          {
            title: "Cliniques méthodologiques",
            text: "Aide au choix des modèles, à l'éthique et au cadre juridique.",
          },
        ],
        benefitsTitle: "Apports du programme",
        benefits: [
          "Accès aux ressources pédagogiques et méthodologiques",
          "Mise en relation avec des experts qualifiés SOS EXPERT",
          "Préparation à la publication sur le Marketplace OXTONIA",
          "Expérimentation traçable dans les Labs",
        ],
      },
      contactTitle: "Prêt à structurer votre projet ?",
      contactSubtitle: "Partagez votre idée et les compétences dont vous avez besoin.",
    },
    ast: {
      metaTitle: "AST — Agents de Survie Technologique | OXTONIA",
      metaDescription:
        "Accompagnement de l'adoption des technologies dans les activités professionnelles pour préserver la continuité et l'autonomie des personnes.",
      label: "AST",
      title: "AST — Agents de Survie Technologique",
      intro:
        "Accompagnement de l'adoption des technologies dans les activités professionnelles. Former les personnes à apprivoiser les nouveaux outils et faciliter la continuité des pratiques.",
      imageAlt: "Accompagnement AST — Agents de Survie Technologique OXTONIA",
      mission: {
        label: "Mission",
        title: "Notre mission",
        intro:
          "L'AST accompagne les personnes et les organisations dans l'appropriation lucide et responsable des technologies numériques et d'IA dans le paysage technologique actuel.",
        approachLabel: "Notre approche",
        items: [
          {
            title: "Pratique d'abord",
            text: "Nous formons par l'expérience, à partir de situations concrètes et de cas d'usage réels.",
          },
          {
            title: "Continuité professionnelle",
            text: "Nous aidons les personnes à maintenir et faire évoluer leurs savoir-faire face aux transformations.",
          },
          {
            title: "Adaptation responsable",
            text: "Nous évaluons les impacts d'usage et partageons des repères clairs sur les limites des outils.",
          },
          {
            title: "Collectif et entraide",
            text: "Nos accompagnements s'appuient sur une communauté de pairs et de formateurs de terrain.",
          },
        ],
        valuesTitle: "Valeurs clés",
        values: [
          "Maîtrise concrète des outils numériques",
          "Transparence sur les choix technologiques",
          "Sensibilité aux enjeux éthiques de l'IA et des données",
          "Respect de l'autonomie des personnes",
        ],
      },
      training: {
        label: "Ateliers",
        title: "Formations & accompagnements",
        actionLabel: "En savoir plus",
        items: [
          {
            title: "Découverte de l'IA",
            duration: "1 jour",
            level: "Tout public",
            description: "Comprendre les bases, les usages concrets et les limites des systèmes d'IA.",
          },
          {
            title: "Outils numériques au quotidien",
            duration: "2 jours",
            level: "Professionnels",
            description: "Maîtrise pratique des assistants numériques et vérification des résultats.",
          },
          {
            title: "IA responsable",
            duration: "3 jours",
            level: "Encadrants",
            description: "Gouvernance, biais, éthique et accompagnement humain des équipes.",
          },
          {
            title: "Systèmes Edge & autonomie",
            duration: "4 jours",
            level: "Techniciens",
            description: "Comprendre les déploiements locaux, la sobriété et la maintenance.",
          },
          {
            title: "Usages des modèles génératifs",
            duration: "2 jours",
            level: "Métiers créatifs",
            description: "Cadre d'usage, droit d'auteur, citation et esprit critique.",
          },
          {
            title: "Culture des données pour tous",
            duration: "5 jours",
            level: "Analystes",
            description: "Lire, documenter et vérifier des données et indicateurs au quotidien.",
          },
        ],
      },
      support: {
        label: "Accompagnement",
        title: "Accompagnement continu",
        intro:
          "L'accompagnement ne s'arrête pas à la fin d'un atelier. Les Agents de Survie Technologique restent mobilisables pour aider à ancrer les pratiques.",
        servicesTitle: "Services d'accompagnement",
        services: [
          {
            title: "Relais de proximité",
            description: "Accompagnement personnalisé lors de la prise en main d'un nouvel outil.",
          },
          {
            title: "Diagnostics d'usage",
            description: "Analyse des pratiques existantes et repérage des points de friction.",
          },
          {
            title: "Ateliers collaboratifs",
            description: "Sessions pratiques en binôme pour lever les blocages quotidiens.",
          },
          {
            title: "Groupes de retour d'expérience",
            description: "Partage d'astuces, de bonnes pratiques et de vigilance entre pairs.",
          },
        ],
        testimonialsTitle: "Retours du terrain",
        testimonials: [
          {
            quote:
              "L'accompagnement AST m'a permis de reprendre la main sur mes outils numériques sans subir les changements.",
            author: "Sophie — Responsable administrative",
          },
          {
            quote:
              "Clarifier ce que l'IA sait faire et ce qu'elle ne doit pas décider seule a rassuré toute l'équipe.",
            author: "Pierre — Responsable numérique",
          },
        ],
      },
      contactTitle: "Prêt pour votre transition technologique ?",
      contactSubtitle: "Contactez-nous pour devenir Agent Technologique ou organiser un accompagnement.",
    },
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
    platformsTitle: "Plateformes de l'écosystème",
    legalTitle: "Mentions légales",
    legalText:
      "OXTONIA — Initiative scientifique et technologique dédiée à la traçabilité, la reproductibilité et la souveraineté des travaux en intelligence artificielle.",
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
    homeTitle: "OXTONIA AI Model Factory — Where Minds Create Value",
    homeDescription:
      "Discover our 8 complementary platforms for designing, testing and documenting your AI models. Six specialised Labs, SOS EXPERT for skill recognition, and an interconnected ecosystem.",
  },
  nav: {
    home: "Home",
    aiModelFactory: "Model Factory",
    sosExpert: "SOS EXPERT",
    marketplace: "Marketplace",
    research: "Research",
    education: "Education",
    edge: "Edge",
    smartUp: "Smart-UP",
    ast: "AST",
    contact: "Contact",
  },
  hero: {
    label: "OXTONIA — Where knowledge meets talent and becomes achievement",
    title: "Artificial intelligence has no shortage of algorithms. It lacks clarity.",
    subtitle:
      "OXTONIA AI Model Factory brings designing, testing and documenting your AI models into one environment. Every result stays traceable and reproducible.",
    primary: "Request access",
    secondary: "Watch the 60-second film",
    manifesto: "Circulate intelligence. Give value to talent.",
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
    exploreTitle: "What you can explore",
    cautionTitle: "Keep in mind",
    note: "Scientific scope of the Labs, as described in the monograph (provisional version, November 2026).",
    items: [
      {
        name: "Data Lab",
        question: "Is my data ready to use?",
        intro:
          "Data is not just a file. The Data Lab helps you understand where it comes from, what it describes and what you can reasonably do with it, before running any model. It covers examining existing data as well as the controlled generation of synthetic datasets.",
        explore: [
          "Tables, time series, images, texts and sensor measurements",
          "Exploration and diagnosis: types, distributions, missing values, duplicates, outliers",
          "Cleaning and transformations, preserving the original resource and every prepared version",
          "Missing values: deletion, imputation and associated assumptions",
          "Class imbalance and resampling, without leakage between training and evaluation",
          "Dataset provenance and documentation, following FAIR principles",
        ],
        caution:
          "An extreme value may be a data-entry error, or the most important observation in the dataset. Nothing should be deleted automatically. And documenting a dataset does not remove the rights attached to it: confidentiality, contractual restrictions and personal data protection.",
      },
      {
        name: "Learning & Neuronal Lab",
        question: "Which model learns best from my data?",
        intro:
          "Machine learning builds models from examples. This Lab ranges from classical statistical models to deep architectures, comparing methods under conditions consistent with their assumptions. Training a model is only one step: evaluation, interpretation and reproducibility matter just as much.",
        explore: [
          "Supervised learning: classification and regression (linear models, trees, random forests, support vector machines)",
          "Unsupervised learning: clustering and dimensionality reduction",
          "Neural networks and deep learning: convolutional networks, Transformers, residual architectures",
          "Representation learning and documented use of pretrained models",
          "Reinforcement learning",
        ],
        caution:
          "A training score does not estimate the ability to generalise, and a more sophisticated architecture does not guarantee better results. A numerical cluster does not automatically correspond to a real scientific category.",
      },
      {
        name: "Intelligent Reasoning Lab",
        question: "How do I decide when rules and uncertainty matter?",
        intro:
          "Not all AI relies on a training dataset. This Lab brings together approaches that explicitly represent knowledge, manage uncertainty and support decisions, while keeping their formalisms clearly distinct.",
        explore: [
          "Knowledge representation: logic, ontologies, rule-based systems",
          "Bayesian networks to estimate uncertain situations",
          "Fuzzy sets and linguistic inference (“high”, “low”, “close”)",
          "Multi-criteria decision support: AHP, TOPSIS, PROMETHEE, ELECTRE",
          "Sensitivity and robustness analysis of rankings",
          "Constrained optimization: planning, resource allocation, scheduling",
        ],
        caution:
          "A rule is not valid just because it exists. An edge in a Bayesian network does not prove causality, a fuzzy membership degree is not a probability, and a TOPSIS coefficient is not a probability of success.",
      },
      {
        name: "NLP & LLM Lab",
        question: "How do I put a language model to work on my texts?",
        intro:
          "Language is not limited to large generative models. This Lab supports experimentation with and evaluation of classical, statistical and neural methods according to language, domain and use, as well as the study of conversational systems.",
        explore: [
          "Classical methods: tokenisation, morphological analysis, lemmatisation, rules, n-grams",
          "Contextualised representations and encoder models for understanding and classification",
          "Generative models and their limits",
          "Model adaptation: prompting, in-context examples, fine-tuning, external resources",
          "Multilingualism, including French and Arabic",
        ],
        caution:
          "A plausible text is not an accurate text. Good performance in English does not guarantee the same quality in French or Arabic, and a specialised model is not automatically more reliable than a general-purpose model. A classical method may suffice when transparent rules are the priority.",
      },
      {
        name: "Hybrid AI Lab",
        question: "Should I combine several approaches?",
        intro:
          "AI paradigms complement one another: networks learn representations, rules carry explicit knowledge, probabilistic models handle uncertainty, and optimization searches under constraints. This Lab examines when combining them addresses a problem better than a single method, not just how to stack them.",
        explore: [
          "Sequential, parallel, hierarchical or integrated hybridisation",
          "Neuro-symbolic approaches",
          "Probabilistic-fuzzy approaches",
          "Example pipeline: detect an event from data, interpret it using rules, then search for an action that respects business constraints",
        ],
        caution:
          "Putting several algorithms in the same catalogue does not make a hybrid architecture. Hybridisation is not a guarantee of improvement: it must be justified, compared and analysed. A prediction passed to a reasoning engine remains an estimate, not a verified fact.",
      },
      {
        name: "Deployment & Frugal AI Lab",
        question: "Can my model run on a small device?",
        intro:
          "An excellent method in the laboratory does not necessarily work in the field: memory, latency, energy, communication, security and maintenance change the situation. This Lab studies how to adapt and evaluate models for different environments through measurement rather than labels such as “lightweight” or “green”.",
        explore: [
          "Execution on workstations, servers, Cloud or Edge devices",
          "TinyML and highly constrained devices",
          "Efficient neural architectures",
          "Compression: pruning, quantisation, distillation",
          "Comparison before and after adaptation, on the target hardware",
          "Joint measurement of accuracy, latency and energy",
        ],
        caution:
          "Frugality does not automatically reduce environmental impact. An exportable model is not a component qualified for operation until it has been validated on the target hardware.",
      },
    ],
  },
  video: {
    label: "Video",
    title: "Discover OXTONIA in 60 seconds",
    placeholder: "The presentation film will be added soon.",
    playLabel: "OXTONIA presentation film",
  },
  sosExpert: {
    label: "SOS EXPERT",
    title: "Recognize skills, form teams, mobilize expertise",
    subtitle: "An open federation for AI, DATA and automation talent",
    intro:
      "SOS EXPERT is a platform for skill recognition, team formation and on-demand expertise mobilization. Each skill is evaluated, measured and certified according to a grade and finish system.",
    badgeLabel: "Badge G1-G9",
    badgeTitle: "Meritocratic badges from G1 to G9",
    badgeIntro:
      "Each expertise is recognized by a grade that progresses with experience, production and validation. Mat, Satin or LaQUO finishes testify to the quality of acquisition.",
    finitionsLabel: "Finishes",
    badges: [
      {
        grade: "G1-G3",
        level: "Discovery",
        description: "Foundational skills, mastery of basics",
        finitions: "Satin",
      },
      {
        grade: "G4-G6",
        level: "Expertise",
        description: "Advanced skills, ability to train and guide",
        finitions: "Mat",
      },
      {
        grade: "G7-G9",
        level: "Master",
        description: "Leading-edge skills, leadership and innovation",
        finitions: "LaQUO",
      },
    ],
    portals: {
      title: "Dedicated skill portals",
      intro:
        "Each portal offers an interface adapted to the specific needs of each professional community.",
      items: [
        {
          name: "AI Lab Portal",
          benefit: "Access models, methods and results from AI Model Factory Labs",
          features: [
            "Interface for searching by method",
            "Access to qualified results",
            "Reproducible documentation",
          ],
        },
        {
          name: "Data Science Portal",
          benefit: "Explore datasets, analysis tools and transformation pipelines",
          features: [
            "FAIR dataset catalog",
            "Exploration and cleaning tools",
            "Reproducible pipelines",
          ],
        },
        {
          name: "Automation Portal",
          benefit: "Discover, configure and operate automation workflows",
          features: [
            "Catalog of automatable processes",
            "Edge execution engines",
            "Real-time monitoring",
          ],
        },
        {
          name: "Research Portal",
          benefit: "Organize projects, publications, scientific collaborations",
          features: [
            "Research project management",
            "Bibliography and publications",
            "Collaboration tools",
          ],
        },
      ],
    },
    aiEngines: {
      title: "AI Engines for evaluation and integration",
      intro: "Specialized engines transform skills, data and results into actionable value.",
      methodLabel: "Method",
      outputLabel: "Output",
      engines: [
        {
          name: "Expertise Matching Engine",
          purpose: "Link needs, skills and projects",
          method: "Profile analysis, semantic matching, team recommendation",
          output: "List of relevant experts, skill assessment",
        },
        {
          name: "Team Composition Engine",
          purpose: "Form optimal teams according to objectives and constraints",
          method: "AHP, TOPSIS, constrained optimization",
          output: "Recomposed teams, resource plans",
        },
        {
          name: "Certification Engine",
          purpose: "Evaluate, validate and certify skills",
          method: "Tests, exercises, peer validation, production audit",
          output: "Awarded badge, Gx level, quality finish",
        },
        {
          name: "AI Solutions Recommender",
          purpose: "Recommend AI solutions appropriate to needs",
          method: "Need analysis, catalog matching, impact estimation",
          output: "Proposed solutions, integration plans",
        },
      ],
    },
    interoperability: {
      title: "Interoperability with AI Model Factory",
      intro: "Lab results feed SOS EXPERT, SOS EXPERT needs feed new research questions.",
      flows: [
        {
          from: "AI Model Factory",
          to: "SOS EXPERT",
          description: "Qualified models are integrated as evaluation engines",
        },
        {
          from: "SOS EXPERT",
          to: "AI Model Factory",
          description: "Field needs become research questions",
        },
      ],
    },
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
          "AI-guided exploration paths",
          "Visual drag-and-drop interface",
          "Hypotheses visible in the workspace",
          "Automatic result validation",
          "Interactive documentation export",
        ],
      },
      {
        name: "LowCode",
        lead: "Fine-tune key steps with configurable blocks.",
        points: [
          "Modular block-based configuration",
          "Custom scripts for business logic",
          "Dashboard comparison of methods",
          "Performance and metric tracking",
          "Easy API integration",
        ],
      },
      {
        name: "Code",
        lead: "Access the whole pipeline and extend it freely.",
        points: [
          "Full control over every parameter",
          "Extension via SDK and Python modules",
          "Documented, versioned, reproducible export",
          "CI/CD integration for deployment",
          "Advanced debugging with detailed logs",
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
    label: "The OXTONIA Ecosystem",
    title: "Eight complementary universes for AI innovation",
    text: "OXTONIA brings together knowledge, skills, technologies and initiatives within a shared ecosystem for creating value. The world doesn't lack ideas, researchers, experts, or tools. What often lacks are bridges: between discovery and application, between a skill and the project that needs it, between entrepreneurial ambition and the resources to realize it.",
    current: "this platform",
    universities: [
      {
        name: "AI Model Factory",
        benefit: "Explore, create, compare and make AI methods and models reproducible",
        key1: "Rigorous scientific experimentation",
        key2: "Six specialized Labs with traceability",
        link: "See the six Labs",
      },
      {
        name: "SOS EXPERT / AI Experts Federation",
        benefit: "Recognize skills, form teams and mobilize expertise on demand",
        key1: "Meritocratic badges G1-G9 with Mat/Satin/LaQUO finishes",
        key2: "Open federation for AI, DATA and automation talent",
        link: "Discover SOS EXPERT",
      },
      {
        name: "AI Solutions Marketplace",
        benefit: "Provide AI solutions for use or integration",
        key1: "Catalog of qualified solutions for practical use",
        key2: "Integration assisted by SOS EXPERT experts",
        link: "Explore the solutions",
      },
      {
        name: "Scientific Research Platform",
        benefit: "Organize projects, publications, collaborations and scientific productions",
        key1: "Spaces dedicated to projects, labs, teams",
        key2: "Valorization of publications and contributions",
        link: "Join the research",
      },
      {
        name: "AI Education & Training",
        benefit: "Train, support, transmit knowledge and develop skills",
        key1: "Guided paths and hands-on workshops",
        key2: "Training by field experts",
        link: "Propose a training",
      },
      {
        name: "Green Edge Tiny Engine",
        benefit: "Bring intelligence to Edge systems and constrained environments",
        key1: "TinyML on highly constrained devices",
        key2: "Local execution according to use cases",
        link: "Discover Edge AI",
      },
      {
        name: "Smart-UP",
        benefit: "Support ideas, projects and entrepreneurial initiatives",
        key1: "Formalizing needs and business models",
        key2: "Mobilizing experts, mentors, partners",
        link: "Structure your project",
      },
      {
        name: "AST - Tech Survival Agents",
        benefit: "Support technology adoption in activities",
        key1: "Train people to tame new technologies",
        key2: "Enable continuity of professional practices",
        link: "Become a Tech Agent",
      },
    ],
  },
  pages: {
    aiModelFactory: {
      metaTitle: "AI Model Factory — Six Specialised Labs | OXTONIA",
      metaDescription:
        "Explore, build, compare and make AI methods and models reproducible across the six specialised Labs of OXTONIA AI Model Factory.",
      label: "AI Model Factory",
      title: "AI Lab — Six Specialised Labs",
      intro:
        "A multi-paradigm model factory to explore, experiment and make your AI research reproducible. Every approach keeps its trace, and every result can be reproduced.",
      imageAlt: "Diagram of the six specialised OXTONIA Labs",
      connectedLabel: "Bridges",
      connectedTitle: "Connected to the OXTONIA Ecosystem",
      connectedIntro:
        "AI Model Factory sits at the heart of the eight interconnected platforms. Qualified models feed SOS EXPERT, the Marketplace, research and Edge.",
      contactTitle: "Ready to start exploring?",
      contactSubtitle:
        "Request early access to the six specialised Labs and the Common Intelligence Engine.",
    },
    sosExpert: {
      metaTitle: "SOS EXPERT — Skill Recognition | OXTONIA",
      metaDescription:
        "SOS EXPERT recognises skills, builds teams and mobilises expertise through meritocratic G1-G9 badges (Mat, Satin, LaQUO).",
      label: "SOS EXPERT",
      title: "SOS EXPERT — Skill Recognition",
      intro:
        "A meritocratic system for recognising skills, building teams and mobilising AI, DATA and automation expertise.",
      imageAlt: "SOS EXPERT federation architecture",
      contactTitle: "Join the SOS EXPERT ecosystem",
      contactSubtitle:
        "Have your skills recognised or mobilise a qualified team for your projects.",
    },
    marketplace: {
      metaTitle: "AI Solutions Marketplace — Qualified AI Solutions | OXTONIA",
      metaDescription:
        "Catalog of AI solutions documented under FAIR principles and integrated with certified SOS EXPERT specialists.",
      label: "Marketplace",
      title: "AI Solutions Marketplace",
      intro:
        "Share documented, testable and reproducible AI solutions. A catalog of qualified solutions for real-world use, ready for integration by SOS EXPERT specialists.",
      imageAlt: "OXTONIA AI Solutions Marketplace catalog",
      catalog: {
        label: "Catalog",
        title: "Qualified solutions",
        intro:
          "Every solution in the catalog is evaluated, documented following FAIR principles and linked to validated skill badges.",
        badgeText: "Solution",
        actionLabel: "Request brief",
        items: [
          {
            title: "AI Anomaly Detector",
            description: "Behavioural analysis and deviation detection across tabular and text streams.",
            tags: ["ML", "Tabular", "NLP"],
            certified: "AI Expert G5",
          },
          {
            title: "Regulatory Assistant",
            description: "Documented conversational assistant for compliance support and administrative review.",
            tags: ["LLM", "RAG", "Workflow"],
            certified: "Compliance Expert G4",
          },
          {
            title: "Logistics Planner",
            description: "Constrained optimization for supply-chain planning and resource scheduling.",
            tags: ["Optimization", "Constraints", "Simulation"],
            certified: "Logistics Expert G3",
          },
        ],
      },
      integration: {
        label: "Integration",
        title: "Expert-assisted integration",
        intro:
          "Every solution can be integrated into your environment by certified SOS EXPERT specialists to ensure technical fit and domain alignment.",
        steps: [
          {
            title: "Needs audit",
            text: "Identify functional goals and technical constraints.",
          },
          {
            title: "Catalog matching",
            text: "Select the solution or combination suited to your context.",
          },
          {
            title: "Expert validation",
            text: "Engage a certified specialist for integration and testing.",
          },
          {
            title: "Traceable deployment",
            text: "Move to production with complete, reproducible documentation.",
          },
        ],
        providerTitle: "For solution providers",
        providerText:
          "Publish your solution in the OXTONIA catalog and reach a community of qualified experts and organisations.",
        providerCta: "Submit a solution",
      },
      quality: {
        label: "Quality",
        title: "Quality and sovereignty commitments",
        cards: [
          {
            title: "FAIR documentation",
            text: "Each solution includes complete, traceable and reproducible documentation.",
          },
          {
            title: "Reproducible evaluation",
            text: "Evaluation protocols and reference datasets documenting known limits.",
          },
          {
            title: "SOS EXPERT certification",
            text: "Integrators are assessed through a transparent meritocratic badge system.",
          },
        ],
        sovereigntyTitle: "Digital sovereignty",
        sovereigntyItems: [
          "Data remains under your control",
          "Modular architecture with no forced lock-in",
          "Full execution logging and auditability",
          "Transparent documentation of assumptions",
        ],
      },
      contactTitle: "Ready to integrate or publish?",
      contactSubtitle: "Write to us to access the catalog or submit a qualified solution.",
    },
    research: {
      metaTitle: "Research Platform — Scientific Platform | OXTONIA",
      metaDescription:
        "Organise projects, publications and scientific collaborations in an environment built for researchers and laboratories.",
      label: "Research",
      title: "Scientific Research Platform",
      intro:
        "Organise your projects, publications and scientific collaborations in an environment built for researchers and laboratories.",
      imageAlt: "OXTONIA collaborative research cycle",
      projects: {
        label: "Projects",
        title: "Scientific project management",
        intro:
          "Every project follows the scientific lifecycle: design, execution, analysis and publication. All data and methods are documented under FAIR principles.",
        items: [
          {
            title: "Epidemiological Forecasting Project",
            status: "Active",
            description: "Spatio-temporal modelling for anticipating public health dynamics.",
          },
          {
            title: "Multilingual Sentiment Analysis",
            status: "In progress",
            description: "Cross-lingual evaluation across fifteen documented languages.",
          },
          {
            title: "Carbon-Energy Optimization",
            status: "Planned",
            description: "Multi-objective optimization for lowering industrial energy footprints.",
          },
        ],
        lifecycleTitle: "Project lifecycle",
        lifecycle: [
          { stage: "Design", detail: "Explicit hypotheses and experimental protocol" },
          { stage: "Execution", detail: "Documented data collection and experimentation" },
          { stage: "Analysis", detail: "Comparative results, uncertainty and validation" },
          { stage: "Publication", detail: "Artifact sharing and reproducibility" },
        ],
      },
      publications: {
        label: "Publications",
        title: "Papers and preprints",
        items: [
          {
            title: "Towards Multimodal Language Models",
            authors: "M. Dupont, A. Martin, et al.",
            venue: "Multimodal Workshop, 2025",
            status: "Published",
          },
          {
            title: "FAIR Data Practices in AI Research",
            authors: "L. Chen, S. Kumar, et al.",
            venue: "FAIR Practices Workshop, 2025",
            status: "Accepted",
          },
          {
            title: "Reproducible ML Pipelines",
            authors: "T. Schneider, OXTONIA Team",
            venue: "Technical Report, 2025",
            status: "Preprint",
          },
          {
            title: "Constraint-Based Reasoning for LLMs",
            authors: "P. Dubois, K. Li",
            venue: "Hybrid Reasoning Symposium, 2026",
            status: "Under review",
          },
          {
            title: "Edge vs Cloud: Energy-Accuracy Trade-offs",
            authors: "S. Rossi, M. Tanaka",
            venue: "Frugal AI Workshop, 2026",
            status: "Submitted",
          },
        ],
      },
      collaboration: {
        label: "Collaboration",
        title: "Collaborations and partnerships",
        intro:
          "OXTONIA fosters international and interdisciplinary collaboration between laboratories, independent researchers and R&D teams.",
        typesLabel: "Collaboration formats",
        types: [
          {
            title: "Research teams",
            text: "Cross-university groups and shared experimental protocols",
          },
          {
            title: "International exchanges",
            text: "Scientific visits and joint supervision across communities",
          },
          {
            title: "Academic-industry",
            text: "Methodological transfer and measured field use cases",
          },
          {
            title: "Open science",
            text: "Seminars, benchmark suites and reproducible notebooks",
          },
        ],
        ctaTitle: "Become a collaborator",
        ctaText:
          "Join our open research network backed by traceable infrastructure and clear attribution.",
        ctaButton: "Propose a collaboration",
      },
      contactTitle: "Ready to collaborate?",
      contactSubtitle: "Tell us about your laboratory or research topic.",
    },
    education: {
      metaTitle: "AI Education & Training — AI Training | OXTONIA",
      metaDescription:
        "Guided learning paths, hands-on workshops and mentoring by field experts to master AI rigorously.",
      label: "Education",
      title: "AI Education & Training",
      intro:
        "Train, support and share knowledge with courses led by field experts, hands-on workshops and guided paths.",
      imageAlt: "OXTONIA AI Education & Training paths",
      programs: {
        label: "Programs",
        title: "Training programs",
        actionLabel: "Request syllabus",
        badgePrefix: "Badge",
        items: [
          {
            title: "Applied AI Foundations",
            level: "Level 1-2",
            duration: "12 weeks",
            description: "Master core AI principles through hands-on projects and explicit assumptions.",
            badge: "G2",
          },
          {
            title: "Advanced Machine Learning Practice",
            level: "Level 3-4",
            duration: "8 weeks",
            description: "Model comparison, rigorous evaluation and reproducibility.",
            badge: "G4",
          },
          {
            title: "Edge AI Engineering",
            level: "Level 5",
            duration: "6 weeks",
            description: "Deployment on constrained devices, TinyML and energy measurement.",
            badge: "G5",
          },
        ],
        certTitle: "Qualifying paths",
        certText:
          "Each track prepares learners for peer review and SOS EXPERT badge certification.",
        certDetails: [
          { term: "Pedagogy", def: "Problem-based learning, concrete projects, mentoring" },
          { term: "Methods", def: "Hands-on workshops, code reviews, peer validation" },
          { term: "Format", def: "Online and in-person with tailored follow-up" },
        ],
      },
      methods: {
        label: "Methods",
        title: "Active learning approach",
        intro:
          "Our teaching model centres on problem-solving. Every module pairs theory with practical workshops and peer review.",
        workshopsTitle: "Core workshops",
        workshops: [
          {
            title: "Data exploration",
            duration: "2h",
            description: "Diagnostics, FAIR documentation and exploratory analysis.",
          },
          {
            title: "Modelling",
            duration: "3h",
            description: "Experiment design, cross-validation and metric comparison.",
          },
          {
            title: "Deployment",
            duration: "2.5h",
            description: "Packaging, reproducibility and production monitoring.",
          },
          {
            title: "Ethics & Accountability",
            duration: "1.5h",
            description: "Bias, fairness, privacy and decision traceability.",
          },
        ],
        testimonialsTitle: "Learner feedback",
        testimonials: [
          {
            quote:
              "The workshops taught me not just how to train a model, but how to justify every assumption.",
            author: "Marie — ML Engineer",
          },
          {
            quote:
              "The Edge module helped me measure latency and power draw directly on constrained hardware.",
            author: "Jean — Robotics Researcher",
          },
        ],
      },
      experts: {
        label: "Instructors",
        title: "SOS EXPERT reference instructors",
        intro:
          "Learn alongside practitioners and researchers recognised for their work, or propose your own track.",
        items: [
          {
            name: "Dr. Amélie Martin",
            specialization: "Machine Learning",
            certifications: "G3, G5",
            rating: "4.9 / 5",
          },
          {
            name: "Prof. Karim Ben Ali",
            specialization: "Optimization & Operations Research",
            certifications: "G4",
            rating: "4.8 / 5",
          },
          {
            name: "Sara Kim",
            specialization: "AI Ethics & Regulation",
            certifications: "G5",
            rating: "5.0 / 5",
          },
        ],
      },
      contactTitle: "Ready to start your training?",
      contactSubtitle: "Let us know which track interests you or propose a workshop.",
    },
    edge: {
      metaTitle: "Green Edge Tiny Engine — Frugal & Edge AI | OXTONIA",
      metaDescription:
        "Bring intelligence to Edge systems and constrained environments with TinyML and measured local execution.",
      label: "Green Edge",
      title: "Green Edge Tiny Engine",
      intro:
        "Bring intelligence to Edge systems and constrained environments with TinyML. Local execution tailored to each use case, measuring accuracy, latency and energy together.",
      imageAlt: "Green Edge Tiny Engine hardware architecture",
      capabilities: {
        label: "Capabilities",
        title: "Technical capabilities",
        intro:
          "Green Edge Tiny Engine adapts and evaluates models for resource-constrained devices on real target hardware.",
        sublabel: "Adaptation techniques",
        items: [
          {
            title: "Pruning & Quantisation",
            description: "Measured memory footprint reduction with before-and-after comparison.",
          },
          {
            title: "Distillation",
            description: "Knowledge transfer into compact models built for fast Edge execution.",
          },
          {
            title: "Multi-target execution",
            description: "Verifiable interfaces for Raspberry Pi, Jetson Nano and ESP32 microcontrollers.",
          },
          {
            title: "Hardware profiling",
            description: "Model selection and validation under strict latency and power budgets.",
          },
        ],
        specsTitle: "Target specifications",
        specs: [
          { term: "Processors", def: "ARM Cortex-M, RISC-V, low-power x86" },
          { term: "Memory", def: "From 64 KB to 8 GB RAM" },
          { term: "Power", def: "Suited to battery and solar-powered systems" },
          { term: "Updates", def: "Signed, verifiable OTA deployment" },
        ],
      },
      useCases: {
        label: "Use cases",
        title: "Edge use cases",
        items: [
          {
            title: "IoT monitoring",
            description: "Local anomaly detection on sensor streams or embedded cameras.",
            metrics: "Goal: low latency, local processing",
          },
          {
            title: "Precision agriculture",
            description: "On-device image and soil moisture analysis directly in the field.",
            metrics: "Energy autonomy in remote plots",
          },
          {
            title: "Wearable health devices",
            description: "Continuous vital-signal monitoring without constant cloud round-trips.",
            metrics: "Personal data privacy",
          },
          {
            title: "Constrained mobility",
            description: "Local obstacle perception where connectivity is intermittent.",
            metrics: "Offline operation",
          },
          {
            title: "Industry",
            description: "Vibration analysis for predictive equipment maintenance.",
            metrics: "Local filtering before raising alerts",
          },
          {
            title: "Renewable energy",
            description: "Short-horizon local estimation of solar and wind output.",
            metrics: "Coupled with local sensors",
          },
        ],
      },
      performance: {
        label: "Measurement",
        title: "Measurement & Deployment",
        intro:
          "Frugality is verified on the target hardware: accuracy, latency, memory and energy are measured together rather than assumed.",
        metricsTitle: "Tracked indicators",
        metrics: [
          { metric: "Post-compression accuracy", value: "Evaluated", detail: "Compared against the baseline model" },
          { metric: "Energy draw", value: "Measured", detail: "In mW / mJ per inference on target" },
          { metric: "Inference latency", value: "Local", detail: "No network round-trip required" },
          { metric: "Memory footprint", value: "Bounded", detail: "Fitted to available RAM and flash" },
        ],
        runtimesTitle: "Target runtimes",
        runtimes: ["MicroPython", "TF Lite Micro", "ONNX Runtime", "Embedded Rust"],
        deployTitle: "Qualification pipeline",
        deployText: "Stepwise qualification before field operation.",
        deploySteps: [
          "Model preparation and compression",
          "Embedded firmware build",
          "Target hardware testbench",
          "Signed deployment and monitoring",
        ],
      },
      contactTitle: "Ready to deploy on the Edge?",
      contactSubtitle: "Describe your hardware constraints and target use case.",
    },
    smartUp: {
      metaTitle: "Smart-UP — Entrepreneurial Support | OXTONIA",
      metaDescription:
        "Support ideas, projects and entrepreneurial initiatives with needs formalisation, business models and expert mobilisation.",
      label: "Smart-UP",
      title: "Smart-UP — Venture Support",
      intro:
        "Support your ideas and entrepreneurial initiatives with needs formalisation, business models and access to experts, mentors and partners.",
      imageAlt: "OXTONIA Smart-UP entrepreneurial journey",
      process: {
        label: "Process",
        title: "Our method",
        intro:
          "A structured path to turn an early idea into a documented, technically sound and viable venture.",
        steps: [
          {
            title: "Explore",
            text: "Identify the real problem, validate the need and map the ecosystem.",
          },
          {
            title: "Design",
            text: "Build a traceable prototype and define the business model.",
          },
          {
            title: "Validate",
            text: "Test assumptions with users, domain experts and mentors.",
          },
          {
            title: "Launch",
            text: "Structure deployment and mobilise the right partners.",
          },
        ],
        teamTitle: "Multidisciplinary support",
        team: [
          { name: "Julien Moreau", role: "AI Product Mentor", expertise: "Early-stage ventures" },
          { name: "Fatima Zahra", role: "Strategy Advisor", expertise: "Business models" },
          { name: "Thomas Klein", role: "R&D Engineer", expertise: "Prototyping & architecture" },
        ],
      },
      stories: {
        label: "Trajectories",
        title: "Example supported initiatives",
        items: [
          {
            title: "Offline clinical triage",
            description:
              "Prototype guidance tool combining portable sensors with compact models running locally.",
            status: "Field prototype",
            team: "Multidisciplinary team",
          },
          {
            title: "Agricultural water tracking",
            description:
              "Irrigation forecasting combining imagery and local sensors to reduce water usage.",
            status: "Regional pilot",
            team: "Agronomic co-design",
          },
        ],
        pillarsTitle: "What Smart-UP brings together",
        pillars: [
          { label: "Framing", value: "Needs & value" },
          { label: "Prototyping", value: "Lab access" },
          { label: "Expertise", value: "SOS EXPERT network" },
          { label: "Rollout", value: "Marketplace bridge" },
        ],
      },
      support: {
        label: "Support",
        title: "Support space",
        intro:
          "Work with mentors, researchers and practitioners to test your assumptions and structure your venture.",
        channelsTitle: "Dedicated channels",
        channels: [
          {
            title: "Founder workshops",
            text: "Technical feedback and architecture reviews.",
          },
          {
            title: "Mentor committees",
            text: "Regular sessions with domain and scientific specialists.",
          },
          {
            title: "Methodology clinics",
            text: "Guidance on model selection, ethics and legal framing.",
          },
        ],
        benefitsTitle: "Program benefits",
        benefits: [
          "Access to educational and methodological resources",
          "Matching with qualified SOS EXPERT specialists",
          "Preparation for listing on the OXTONIA Marketplace",
          "Traceable experimentation inside the Labs",
        ],
      },
      contactTitle: "Ready to structure your project?",
      contactSubtitle: "Share your idea and the expertise you are looking for.",
    },
    ast: {
      metaTitle: "AST — Tech Survival Agents | OXTONIA",
      metaDescription:
        "Support technology adoption in professional activities to preserve continuity and human autonomy.",
      label: "AST",
      title: "AST — Tech Survival Agents",
      intro:
        "Support technology adoption in professional activities. Help people tame new tools and sustain continuity in their daily work.",
      imageAlt: "OXTONIA AST — Tech Survival Agents support",
      mission: {
        label: "Mission",
        title: "Our mission",
        intro:
          "AST supports individuals and organisations in adopting digital and AI tools thoughtfully and responsibly in today’s fast-changing landscape.",
        approachLabel: "Our approach",
        items: [
          {
            title: "Practice first",
            text: "We train through hands-on experience anchored in real workflows and concrete situations.",
          },
          {
            title: "Professional continuity",
            text: "We help people preserve and evolve their craft as tools transform.",
          },
          {
            title: "Responsible adoption",
            text: "We assess real-world impact and provide clear guidance on tool boundaries.",
          },
          {
            title: "Peer community",
            text: "Support relies on a community of peers and field practitioners.",
          },
        ],
        valuesTitle: "Core values",
        values: [
          "Practical command of digital tools",
          "Transparency about technology choices",
          "Awareness of AI and data ethics",
          "Respect for human autonomy",
        ],
      },
      training: {
        label: "Workshops",
        title: "Training & support",
        actionLabel: "Learn more",
        items: [
          {
            title: "Discovering AI",
            duration: "1 day",
            level: "All audiences",
            description: "Understand fundamentals, practical uses and limits of AI systems.",
          },
          {
            title: "Daily digital tools",
            duration: "2 days",
            level: "Professionals",
            description: "Hands-on mastery of digital assistants and output verification.",
          },
          {
            title: "Responsible AI",
            duration: "3 days",
            level: "Managers",
            description: "Governance, bias, ethics and human support across teams.",
          },
          {
            title: "Edge systems & autonomy",
            duration: "4 days",
            level: "Technicians",
            description: "Understanding local deployments, frugality and maintenance.",
          },
          {
            title: "Using generative models",
            duration: "2 days",
            level: "Creative roles",
            description: "Usage boundaries, copyright, attribution and critical review.",
          },
          {
            title: "Data literacy for everyone",
            duration: "5 days",
            level: "Analysts",
            description: "Reading, documenting and verifying data and metrics every day.",
          },
        ],
      },
      support: {
        label: "Support",
        title: "Continuous support",
        intro:
          "Support does not stop when a workshop ends. Tech Survival Agents remain available to help anchor new practices.",
        servicesTitle: "Support services",
        services: [
          {
            title: "Local relays",
            description: "Personalised guidance when adopting a new tool in daily work.",
          },
          {
            title: "Usage diagnostics",
            description: "Reviewing existing workflows and identifying friction points.",
          },
          {
            title: "Collaborative sessions",
            description: "Pair-working sessions to resolve day-to-day blockers.",
          },
          {
            title: "Peer feedback groups",
            description: "Sharing tips, good practices and vigilance across practitioners.",
          },
        ],
        testimonialsTitle: "Field feedback",
        testimonials: [
          {
            quote:
              "AST support helped me regain confidence with my digital tools instead of feeling overwhelmed by change.",
            author: "Sophie — Administrative Lead",
          },
          {
            quote:
              "Clarifying what AI can do—and what it should never decide alone—reassured our whole team.",
            author: "Pierre — Digital Lead",
          },
        ],
      },
      contactTitle: "Ready for your technology transition?",
      contactSubtitle: "Contact us to become a Tech Agent or organise team support.",
    },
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
    platformsTitle: "Ecosystem platforms",
    legalTitle: "Legal notice",
    legalText:
      "OXTONIA — Scientific and technological initiative dedicated to traceability, reproducibility and sovereignty in artificial intelligence.",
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
