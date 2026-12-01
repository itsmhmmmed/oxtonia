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
    ecosystem: "Écosystème",
    "sos-expert": "SOS EXPERT",
    contact: "Contact",
    cta: "Demander un accès",
  },
  hero: {
    label: "OXTONIA - L’où les connaissances rencontrent les talents et deviennent des réalisations",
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
        intro: "Une donnée n'est pas qu'un fichier. Le Data Lab aide à comprendre d'où elle vient, ce qu'elle décrit et ce que l'on peut raisonnablement en faire, avant de lancer le moindre modèle. Il couvre l'examen des données existantes comme la génération contrôlée de jeux de données synthétiques.",
        explore: ["Tableaux, séries temporelles, images, textes et mesures de capteurs", "Exploration et diagnostic : types, distributions, valeurs manquantes, doublons, valeurs atypiques", "Nettoyage et transformations, avec conservation de la ressource originale et de chaque version préparée", "Valeurs manquantes : suppression, imputation et hypothèses associées", "Déséquilibre des classes et rééchantillonnage, sans fuite entre entraînement et évaluation", "Provenance et documentation des jeux de données, selon les principes FAIR"],
        caution: "Une valeur extrême peut être une erreur de saisie, ou l'observation la plus importante du jeu. Rien ne doit être supprimé automatiquement. Et la documentation d'un jeu de données ne supprime pas les droits qui lui sont associés : confidentialité, restrictions contractuelles, protection des données personnelles.",
      },
      {
        name: "Learning & Neuronal Lab",
        question: "Quel modèle apprend le mieux de mes données ?",
        intro: "L'apprentissage automatique construit des modèles à partir d'exemples. Ce Lab va des modèles statistiques classiques aux architectures profondes, pour comparer les méthodes dans des conditions compatibles avec leurs hypothèses. Entraîner un modèle n'est qu'une étape : l'évaluation, l'interprétation et la reproductibilité comptent autant.",
        explore: ["Apprentissage supervisé : classification et régression (modèles linéaires, arbres, forêts aléatoires, machines à vecteurs de support)", "Apprentissage non supervisé : regroupement et réduction de dimension", "Réseaux de neurones et apprentissage profond : convolutionnels, Transformers, architectures résiduelles", "Apprentissage de représentations et usage documenté de modèles préentraînés", "Apprentissage par renforcement"],
        caution: "Un score d'entraînement n'estime pas la capacité à généraliser, et une architecture plus sophistiquée ne garantit pas de meilleurs résultats. Un regroupement numérique ne correspond pas automatiquement à une catégorie scientifique réelle.",
      },
      {
        name: "Intelligent Reasoning Lab",
        question: "Comment décider quand les règles et l’incertitude comptent ?",
        intro: "Toute l'IA ne passe pas par un jeu de données d'entraînement. Ce Lab rassemble les approches qui représentent explicitement les connaissances, gèrent l'incertitude et aident à décider, en gardant bien distincts leurs formalismes.",
        explore: ["Représentation des connaissances : logique, ontologies, systèmes à règles", "Réseaux bayésiens pour estimer des situations incertaines", "Ensembles flous et inférence linguistique (« élevé », « faible », « proche »)", "Aide multicritère à la décision : AHP, TOPSIS, PROMETHEE, ELECTRE", "Analyse de sensibilité et de robustesse des classements", "Optimisation sous contraintes : planification, allocation de ressources, ordonnancement"],
        caution: "Une règle n'est pas valide parce qu'elle existe. Un arc dans un réseau bayésien ne prouve pas une causalité, un degré d'appartenance floue n'est pas une probabilité, et un coefficient TOPSIS n'est pas une probabilité de réussite.",
      },
      {
        name: "NLP & LLM Lab",
        question: "Comment faire travailler un modèle de langage sur mes textes ?",
        intro: "Le langage ne se résume pas aux grands modèles génératifs. Ce Lab permet d'expérimenter et d'évaluer des méthodes classiques, statistiques et neuronales selon la langue, le domaine et l'usage, et d'étudier les systèmes conversationnels.",
        explore: ["Méthodes classiques : tokenisation, analyse morphologique, lemmatisation, règles, n-grammes", "Représentations contextualisées et modèles d'encodage pour la compréhension et la classification", "Modèles génératifs et leurs limites", "Adaptation des modèles : instructions, exemples en contexte, ajustement, ressources externes", "Multilinguisme, dont le français et l'arabe"],
        caution: "Un texte plausible n'est pas un texte exact. Une bonne performance en anglais ne garantit pas la même qualité en français ou en arabe, et un modèle spécialisé n'est pas automatiquement plus fiable qu'un modèle généraliste. Une méthode classique peut suffire quand la transparence des règles est prioritaire.",
      },
      {
        name: "Hybrid AI Lab",
        question: "Faut-il combiner plusieurs approches ?",
        intro: "Les paradigmes de l'IA se complètent : les réseaux apprennent des représentations, les règles portent des connaissances explicites, les modèles probabilistes traitent l'incertitude, l'optimisation cherche sous contraintes. Ce Lab examine quand leur articulation répond mieux à un problème qu'une méthode seule, et pas seulement comment les empiler.",
        explore: ["Hybridation séquentielle, parallèle, hiérarchique ou intégrée", "Approches neuro-symboliques", "Approches probabilistes-floues", "Exemple de chaîne : détecter un événement à partir de données, l'interpréter par des règles, puis chercher une action qui respecte des contraintes métier"],
        caution: "Mettre plusieurs algorithmes dans le même catalogue ne fait pas une architecture hybride. L'hybridation n'est pas une garantie d'amélioration : elle se justifie, se compare et s'analyse. Une prédiction transmise à un moteur de raisonnement reste une estimation, pas un fait vérifié.",
      },
      {
        name: "Deployment & Frugal AI Lab",
        question: "Mon modèle peut-il tourner sur un petit appareil ?",
        intro: "Une méthode excellente en laboratoire ne fonctionne pas forcément sur le terrain : mémoire, latence, énergie, communication, sécurité et maintenance changent la donne. Ce Lab étudie comment adapter et évaluer les modèles pour différents environnements, par la mesure plutôt que par des qualificatifs comme « léger » ou « vert ».",
        explore: ["Exécution sur stations de travail, serveurs, Cloud ou équipements Edge", "TinyML et équipements très contraints", "Architectures neuronales efficientes", "Compression : élagage, quantification, distillation", "Comparaison avant et après adaptation, sur le matériel cible", "Mesure conjointe de l'exactitude, de la latence et de l'énergie"],
        caution: "La frugalité n'est pas une réduction automatique de l'impact environnemental. Un modèle exportable n'est pas un composant qualifié pour l'exploitation tant qu'il n'a pas été validé sur le matériel cible.",
      },
    ],
  },
  sosExpert: {
    label: "SOS EXPERT",
    title: "Reconnaître les compétences, constituer des équipes, mobiliser l'expertise",
    subtitle: "Une fédération ouverte aux talents IA, DATA, automatisation",
    intro: "SOS EXPERT est une plateforme de reconnaissance des compétences, de constitution d'équipes et de mobilisation de l'expertise à la demande. Chaque compétence est évaluée, métrée et certifiée selon un système de grades et de finitions.",
    badgeLabel: "Badge G1-G9",
    badgeTitle: "Des badges méritocratiques de G1 à G9",
    badgeIntro: "Chaque expertise est reconnue par un grade qui progresse avec l'expérience, la production et les validations. Les finitions Mat, Satin ou LaQUO témoignent de la qualité de l'acquisition.",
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
      intro: "Chaque portail propose une interface adaptée aux besoins spécifiques de chaque communauté de pratique.",
      items: [
        {
          name: "AI Lab Portal",
          benefit: "Accéder aux modèles, méthodes et résultats des Labs d'AI Model Factory",
          features: ["Interface de recherche par méthode", "Accès aux résultats qualifiés", "Documentation reproductible"],
        },
        {
          name: "Data Science Portal",
          benefit: "Explorer les jeux de données, outils d'analyse et pipelines de transformation",
          features: ["Catalogue de données FAIR", "Outils d'exploration et de nettoyage", "Pipelines reproductibles"],
        },
        {
          name: "Automation Portal",
          benefit: "Découvrir, configurer et piloter les workflows d'automatisation",
          features: ["Catalogue de processus automatisables", "Moteurs d'exécution Edge", "Surveillance en temps réel"],
        },
        {
          name: "Research Portal",
          benefit: "Organiser projets, publications, collaborations scientifiques",
          features: ["Gestion de projets de recherche", "Bibliographie et publications", "Outils de collaboration"],
        },
      ],
    },
    aiEngines: {
      title: "Moteurs IA pour l'évaluation et l'intégration",
      intro: "Des moteurs spécialisés transforment les compétences, données et résultats en valeur actionnable.",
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
      intro: "Les résultats des Labs nourrissent SOS EXPERT, les besoins de SOS EXPERT alimentent les nouvelles questions de recherche.",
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
        link: "Voir les six Labs"
      },
      {
        name: "SOS EXPERT / AI Experts Federation",
        benefit: "Reconnaître les compétences, constituer des équipes et mobiliser l’expertise à la demande",
        key1: "Badge méritocratique G1-G9 avec finitions Mat/Satin/LaQUO",
        key2: "Fédération ouverte aux talents IA, DATA, automatisation",
        link: "Découvrir SOS EXPERT"
      },
      {
        name: "AI Solutions Marketplace",
        benefit: "Mettre à disposition des solutions IA en service ou à intégrer",
        key1: "Catalogue de solutions qualifiées pour usage concret",
        key2: "Intégration assistée par des experts SOS EXPERT",
        link: "Explorer les solutions"
      },
      {
        name: "Scientific Research Platform",
        benefit: "Organiser les projets, publications, collaborations et productions scientifiques",
        key1: "Espaces dédiés aux projets, laboratoires, équipes",
        key2: "Valorisation des publications et contributions",
        link: "Rejoindre la recherche"
      },
      {
        name: "AI Education & Training",
        benefit: "Former, accompagner, transmettre les savoirs et développer les compétences",
        key1: "Parcours guidés et ateliers pratiques",
        key2: "Formations par des experts du terrain",
        link: "Proposer une formation"
      },
      {
        name: "Green Edge Tiny Engine",
        benefit: "Porter l’intelligence sur les systèmes Edge et environnements contraints",
        key1: "TinyML sur équipements très contraints",
        key2: "Exécution locale selon les cas d’usage",
        link: "Découvrir l’Edge AI"
      },
      {
        name: "Smart-UP",
        benefit: "Accompagner les idées, projets et initiatives entrepreneuriales",
        key1: "Formalisation de besoins et modèles économiques",
        key2: "Mobilisation d’experts, mentors, partenaires",
        link: "Structurer son projet"
      },
      {
        name: "AST - Agents de Survie Technologique",
        benefit: "Accompagner l’adoption des technologies dans les activités",
        key1: "Capaciter les personnes à apprivoiser les nouvelles technologies",
        key2: "Faciliter la continuité des pratiques professionnelles",
        link: "Devenir un Agent Technologique"
      }
    ],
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
    ecosystem: "Ecosystem",
    "sos-expert": "SOS EXPERT",
    contact: "Contact",
    cta: "Request access",
  },
  hero: {
    label: "OXTONIA - Where knowledge meets talent and becomes achievement",
    title: "Artificial intelligence has no shortage of algorithms. It lacks clarity.",
    subtitle:
      "OXTONIA AI Model Factory brings designing, testing and documenting your AI models into one environment. Every result stays traceable and reproducible. Six specialized Labs, a common engine, and an ecosystem of eight complementary platforms.",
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
        intro: "Data is not just a file. The Data Lab helps you understand where it comes from, what it describes and what you can reasonably do with it, before running any model. It covers examining existing data as well as the controlled generation of synthetic datasets.",
        explore: ["Tables, time series, images, texts and sensor measurements", "Exploration and diagnosis: types, distributions, missing values, duplicates, outliers", "Cleaning and transformations, preserving the original resource and every prepared version", "Missing values: deletion, imputation and associated assumptions", "Class imbalance and resampling, without leakage between training and evaluation", "Dataset provenance and documentation, following FAIR principles"],
        caution: "An extreme value may be a data-entry error, or the most important observation in the dataset. Nothing should be deleted automatically. And documenting a dataset does not remove the rights attached to it: confidentiality, contractual restrictions and personal data protection.",
      },
      {
        name: "Learning & Neuronal Lab",
        question: "Which model learns best from my data?",
        intro: "Machine learning builds models from examples. This Lab ranges from classical statistical models to deep architectures, comparing methods under conditions consistent with their assumptions. Training a model is only one step: evaluation, interpretation and reproducibility matter just as much.",
        explore: ["Supervised learning: classification and regression (linear models, trees, random forests, support vector machines)", "Unsupervised learning: clustering and dimensionality reduction", "Neural networks and deep learning: convolutional networks, Transformers, residual architectures", "Representation learning and documented use of pretrained models", "Reinforcement learning"],
        caution: "A training score does not estimate the ability to generalise, and a more sophisticated architecture does not guarantee better results. A numerical cluster does not automatically correspond to a real scientific category.",
      },
      {
        name: "Intelligent Reasoning Lab",
        question: "How do I decide when rules and uncertainty matter?",
        intro: "Not all AI relies on a training dataset. This Lab brings together approaches that explicitly represent knowledge, manage uncertainty and support decisions, while keeping their formalisms clearly distinct.",
        explore: ["Knowledge representation: logic, ontologies, rule-based systems", "Bayesian networks to estimate uncertain situations", "Fuzzy sets and linguistic inference (“high”, “low”, “close”)", "Multi-criteria decision support: AHP, TOPSIS, PROMETHEE, ELECTRE", "Sensitivity and robustness analysis of rankings", "Constrained optimization: planning, resource allocation, scheduling"],
        caution: "A rule is not valid just because it exists. An edge in a Bayesian network does not prove causality, a fuzzy membership degree is not a probability, and a TOPSIS coefficient is not a probability of success.",
      },
      {
        name: "NLP & LLM Lab",
        question: "How do I put a language model to work on my texts?",
        intro: "Language is not limited to large generative models. This Lab supports experimentation with and evaluation of classical, statistical and neural methods according to language, domain and use, as well as the study of conversational systems.",
        explore: ["Classical methods: tokenisation, morphological analysis, lemmatisation, rules, n-grams", "Contextualised representations and encoder models for understanding and classification", "Generative models and their limitations", "Model adaptation: instructions, in-context examples, fine-tuning, external resources", "Multilingualism, including French and Arabic"],
        caution: "A plausible text is not an accurate text. Good performance in English does not guarantee the same quality in French or Arabic, and a specialised model is not automatically more reliable than a general-purpose model. A classical method may suffice when transparent rules are the priority.",
      },
      {
        name: "Hybrid AI Lab",
        question: "Should I combine several approaches?",
        intro: "AI paradigms complement one another: networks learn representations, rules carry explicit knowledge, probabilistic models handle uncertainty, and optimization searches under constraints. This Lab examines when combining them addresses a problem better than a single method, not just how to stack them.",
        explore: ["Sequential, parallel, hierarchical or integrated hybridisation", "Neuro-symbolic approaches", "Probabilistic-fuzzy approaches", "Example pipeline: detect an event from data, interpret it using rules, then search for an action that respects business constraints"],
        caution: "Putting several algorithms in the same catalogue does not make a hybrid architecture. Hybridisation is not a guarantee of improvement: it must be justified, compared and analysed. A prediction passed to a reasoning engine remains an estimate, not a verified fact.",
      },
      {
        name: "Deployment & Frugal AI Lab",
        question: "Can my model run on a small device?",
        intro: "An excellent method in the laboratory does not necessarily work in the field: memory, latency, energy, communication, security and maintenance change the situation. This Lab studies how to adapt and evaluate models for different environments through measurement rather than labels such as “lightweight” or “green”.",
        explore: ["Execution on workstations, servers, Cloud or Edge devices", "TinyML and highly constrained devices", "Efficient neural architectures", "Compression: pruning, quantisation, distillation", "Comparison before and after adaptation, on the target hardware", "Joint measurement of accuracy, latency and energy"],
        caution: "Frugality does not automatically reduce environmental impact. An exportable model is not a component qualified for operation until it has been validated on the target hardware.",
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
    subtitle: "An open federation for IA, DATA, automation talents",
    intro: "SOS EXPERT is a platform for skill recognition, team formation and on-demand expertise mobilization. Each skill is evaluated, measured and certified according to a badge and finish system.",
    badgeLabel: "Badge G1-G9",
    badgeTitle: "Meritocratic badges from G1 to G9",
    badgeIntro: "Each expertise is recognized by a grade that progresses with experience, production and validation. Mat, Satin or LaQUO finishes testify to the quality of acquisition.",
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
        description: "Advanced skills, leadership and innovation",
        finitions: "LaQUO",
      },
    ],
    portals: {
      title: "Dedicated skill portals",
      intro: "Each portal offers an interface adapted to the specific needs of each professional community.",
      items: [
        {
          name: "AI Lab Portal",
          benefit: "Access models, methods and results from AI Model Factory Labs",
          features: ["Interface for searching by method", "Access to qualified results", "Reproducible documentation"],
        },
        {
          name: "Data Science Portal",
          benefit: "Explore datasets, analysis tools and transformation pipelines",
          features: ["FAIR dataset catalog", "Exploration and cleaning tools", "Reproducible pipelines"],
        },
        {
          name: "Automation Portal",
          benefit: "Discover, configure and operate automation workflows",
          features: ["Catalog of automatable processes", "Edge execution engines", "Real-time monitoring"],
        },
        {
          name: "Research Portal",
          benefit: "Organize projects, publications, scientific collaborations",
          features: ["Research project management", "Bibliography and publications", "Collaboration tools"],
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
        link: "See the six Labs"
      },
      {
        name: "SOS EXPERT / AI Experts Federation",
        benefit: "Recognize skills, form teams and mobilize expertise on demand",
        key1: "Meritocratic badges G1-G9 with Mat/Satin/LaQUO finishes",
        key2: "Open federation for IA, DATA, automation talents",
        link: "Discover SOS EXPERT"
      },
      {
        name: "AI Solutions Marketplace",
        benefit: "Provide AI solutions for use or integration",
        key1: "Catalog of qualified solutions for practical use",
        key2: "Integration assisted by SOS EXPERT experts",
        link: "Explore the solutions"
      },
      {
        name: "Scientific Research Platform",
        benefit: "Organize projects, publications, collaborations and scientific productions",
        key1: "Spaces dedicated to projects, labs, teams",
        key2: "Valorization of publications and contributions",
        link: "Join the research"
      },
      {
        name: "AI Education & Training",
        benefit: "Train, support, transmit knowledge and develop skills",
        key1: "Guided paths and hands-on workshops",
        key2: "Training by field experts",
        link: "Propose a training"
      },
      {
        name: "Green Edge Tiny Engine",
        benefit: "Bring intelligence to Edge systems and constrained environments",
        key1: "TinyML on highly constrained devices",
        key2: "Local execution according to use cases",
        link: "Discover Edge AI"
      },
      {
        name: "Smart-UP",
        benefit: "Support ideas, projects and entrepreneurial initiatives",
        key1: "Formalizing needs and business models",
        key2: "Mobilizing experts, mentors, partners",
        link: "Structure your project"
      },
      {
        name: "AST - Tech Survival Agents",
        benefit: "Support technology adoption in activities",
        key1: "Train people to tame new technologies",
        key2: "Enable continuity of professional practices",
        link: "Become a Tech Agent"
      }
    ],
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
