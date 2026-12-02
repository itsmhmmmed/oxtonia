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
    label: "Éthique et confiance",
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
    label: "Souveraineté et protection",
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
    homeTitle: "OXTONIA — Where Minds Create Value",
    homeDescription:
      "OXTONIA fédère les connaissances, les compétences, les technologies et les initiatives au sein d’un écosystème de huit univers complémentaires.",
  },
  nav: {
    home: "Accueil",
    aiModelFactory: "AI Model Factory",
    sosExpert: "SOS EXPERT",
    marketplace: "Marketplace",
    research: "Research",
    education: "Education",
    edge: "Green Edge",
    smartUp: "Smart-UP",
    ast: "AST",
    contact: "Contact",
  },
  hero: {
    label: "OXTONIA — Là où les connaissances rencontrent les talents et deviennent des réalisations",
    title: "L’intelligence artificielle ne manque pas d’algorithmes. Elle manque de clarté.",
    subtitle:
      "Un écosystème de huit univers pour explorer l’IA, reconnaître les compétences, diffuser des solutions, accélérer la recherche et accompagner la transformation.",
    primary: "Découvrir l’écosystème",
    secondary: "Regarder le film",
    manifesto: "Faire circuler l’intelligence. Donner de la valeur aux talents.",
  },
  problem: {
    label: "Le constat",
    title: "Trois difficultés scientifiques et pratiques visées",
    items: [
      {
        title: "Accès inégal aux outils d’IA",
        text: "L’accès aux méthodes demeure inégal selon les compétences en programmation, les ressources computationnelles, les disciplines et les environnements institutionnels.",
      },
      {
        title: "Fragmentation des expérimentations",
        text: "Données, scripts, paramètres, modèles, graphiques et conclusions sont souvent répartis entre plusieurs logiciels sans liens de provenance clairement préservés.",
      },
      {
        title: "Valorisation responsable des contributions",
        text: "Le passage d’un article ou d’un prototype vers une ressource exploitable implique de documenter les droits, les limites et les conditions de qualification.",
      },
    ],
  },
  concept: {
    label: "Le concept",
    title: "La science de l’IA, du premier jeu de données à la méthode reproductible",
    quote:
      "L’IA ne se résume pas aux réseaux de neurones. Selon le problème, vous devez prévoir, inférer, décider sous contrainte ou optimiser. Chaque approche garde sa place.",
    paradigmsLabel: "Quatre raisonnements méthodologiques distincts",
    paradigms: ["Prévoir", "Inférer", "Décider", "Optimiser"],
    engineTitle: "Common Intelligence Engine",
    engineText:
      "Cadre de mutualisation des capacités et interfaces scientifiques utiles aux différents Labs, sans remplacer les méthodes spécialisées.",
    engineFeatures: [
      {
        title: "Identification et provenance",
        text: "Relie les expériences aux données, méthodes, configurations, résultats et auteurs (FAIR et W3C PROV-O).",
      },
      {
        title: "Continuité des travaux",
        text: "Conserve les versions, les paramètres et le contexte d’un Lab à l’autre tout en préservant les droits d’accès.",
      },
      {
        title: "Documentation explicite",
        text: "Distingue les observations, les métriques et les interprétations sans masquer les hypothèses ni les limites.",
      },
    ],
  },
  labs: {
    label: "Les six Scientific AI Labs",
    title: "Chaque famille de méthodes a son laboratoire",
    subtitle:
      "Six environnements scientifiques complémentaires reliés par le Common Intelligence Engine. Ils ne constituent pas un parcours obligatoire, mais des domaines de compétences spécialisés.",
    exploreTitle: "Ce que l'on peut explorer",
    cautionTitle: "Précautions d’interprétation",
    note: "Périmètre scientifique des Labs décrit dans la monographie OXTONIA AI Model Factory (Pr. Abdellah Azmani, version provisoire, novembre 2026).",
    items: [
      {
        name: "Data Lab",
        question: "Compréhension, préparation, transformation et génération contrôlée de données",
        intro:
          "Consacré à la compréhension, à la préparation, à la documentation et à la génération contrôlée de ressources de données, incluant l'examen de jeux existants et la génération guidée par spécifications.",
        explore: [
          "Tableaux, séries temporelles, images, textes, mesures de capteurs et matrices décisionnelles",
          "Exploration et diagnostic : dimensions, types, distributions, valeurs manquantes, doublons, valeurs atypiques",
          "Nettoyage et transformations avec conservation des données originales et des versions préparées",
          "Valeurs manquantes (suppression, imputation) et déséquilibre de classes (ex. SMOTE) sans fuite d'information",
          "Génération de données synthétiques guidée par spécifications et contraintes",
          "Provenance et gouvernance des jeux de données (principes FAIR, Datasheets for Datasets)",
        ],
        caution:
          "Une valeur extrême peut être une erreur de saisie ou l'observation la plus importante du jeu. Les données synthétiques ne sont pas automatiquement anonymes, et la documentation d'un jeu ne supprime ni la confidentialité ni les droits associés.",
      },
      {
        name: "Learning & Neuronal Lab",
        question: "Méthodes d'apprentissage statistique, neuronal et par renforcement",
        intro:
          "Consacré aux méthodes d'apprentissage automatique, des modèles statistiques classiques aux architectures profondes, en comparant les approches dans des conditions compatibles avec leurs hypothèses.",
        explore: [
          "Apprentissage supervisé : classification et régression (modèles linéaires, arbres, forêts aléatoires, SVM)",
          "Apprentissage non supervisé : clustering, réduction de dimension, détection d'anomalies",
          "Réseaux de neurones et apprentissage profond : architectures convolutionnelles, Transformers, réseaux résiduels",
          "Apprentissage de représentations et usage documenté de modèles préentraînés",
          "Apprentissage par renforcement : politiques de décision et évaluation des retours",
          "Explicabilité, analyse d'erreurs et documentation des limites (Model Cards)",
        ],
        caution:
          "Le score d'entraînement n'estime pas la capacité de généralisation, et la sophistication architecturale ne garantit pas de meilleurs résultats. Un regroupement numérique ne correspond pas automatiquement à une catégorie scientifique réelle, et la corrélation n'est pas la causalité.",
      },
      {
        name: "Intelligent Reasoning Lab",
        question: "Raisonnement symbolique, probabiliste, logique floue, décision et optimisation",
        intro:
          "Rassemble les approches qui représentent explicitement les connaissances, modélisent l'incertitude, soutiennent la décision multicritère et optimisent sous contraintes, en préservant la distinction entre leurs formalismes.",
        explore: [
          "Représentation des connaissances : logique propositionnelle et des prédicats, ontologies, systèmes à règles",
          "Raisonnement symbolique : chaînage avant, chaînage arrière et vérification de cohérence",
          "Réseaux bayésiens et modèles graphiques probabilistes",
          "Ensembles flous et inférence linguistique, ainsi que les articulations probabilistes–floues",
          "Aide multicritère à la décision : AHP, TOPSIS, PROMETHEE, ELECTRE et analyse de sensibilité",
          "Optimisation convexe, combinatoire, sous contraintes et multiobjectif (ex. NSGA-II)",
        ],
        caution:
          "La présence d'une règle n'est pas une preuve de sa validité. Un arc dans un réseau bayésien ne démontre pas une causalité, un degré d'appartenance floue n'est pas une probabilité, et un coefficient TOPSIS ne représente pas une probabilité de réussite.",
      },
      {
        name: "NLP & LLM Lab",
        question: "Traitement automatique des langues, modèles génératifs et assistants",
        intro:
          "Consacré aux approches linguistiques classiques, statistiques et neuronales, ainsi qu'à l'étude des modèles génératifs, du RAG et des systèmes conversationnels selon les langues et les usages.",
        explore: [
          "Méthodes linguistiques classiques : tokenisation, analyse morphologique, lemmatisation, règles, n-grammes",
          "Représentations contextualisées et modèles d'encodage (ex. BERT) pour la compréhension et la classification",
          "Modèles génératifs, adaptation par instructions ou exemples en contexte, et spécialisation",
          "Multilinguisme (XLM-R, AraBERT) et prise en compte de langues et dialectes divers",
          "Recherche documentaire et génération augmentée par récupération (RAG) avec traçabilité des sources",
          "Assistants conversationnels et systèmes agentiques encadrés par des droits d'accès explicites",
        ],
        caution:
          "Un texte plausible n'est pas un texte exact et les modèles génératifs peuvent produire des hallucinations. Une bonne performance en anglais n'assure pas la même qualité en français ou en arabe, et une réponse linguistique ne remplace jamais un calcul scientifique vérifié.",
      },
      {
        name: "Hybrid AI Lab",
        question: "Articulation scientifique d'approches apprenantes, symboliques et décisionnelles",
        intro:
          "Étudie les architectures combinant plusieurs paradigmes lorsque leur articulation répond à un problème mieux qu'une méthode isolée, tout en évaluant la contribution de chaque composant.",
        explore: [
          "Architectures séquentielles, parallèles, hiérarchiques ou intégrées",
          "Approches neuro-symboliques reliant apprentissage et règles explicites",
          "Approches probabilistes–floues (ex. réseaux bayésiens et logique floue)",
          "Couplages apprentissage–optimisation et apprentissage–décision multicritère",
          "Études d'ablation et comparaison par rapport à des architectures plus simples",
        ],
        caution:
          "Juxtaposer plusieurs algorithmes dans un catalogue ne constitue pas une architecture hybride, et l'hybridation n'assure pas une amélioration automatique. Une prédiction transmise à un moteur de raisonnement demeure une estimation, pas un fait vérifié.",
      },
      {
        name: "Deployment & Frugal AI Lab",
        question: "Adaptation, évaluation de sobriété et conditions d'exploitation",
        intro:
          "Étudie les conditions permettant d'adapter et d'évaluer des modèles et méthodes pour différents environnements (stations de travail, serveurs, Cloud, Edge et TinyML) par des mesures documentées.",
        explore: [
          "Portabilité du modèle scientifique vers un composant logiciel exploitable",
          "Architectures neuronales efficientes et compression (élagage, quantification, distillation)",
          "TinyML et équipements très contraints (ex. évaluation selon exactitude, latence et énergie)",
          "Adaptation des méthodes non neuronales (règles, probabilités, optimisation) sous contraintes de calcul",
          "Mesure conjointe de la qualité de service, de l'énergie et de la sécurité / maintenance (MLOps)",
        ],
        caution:
          "La sobriété doit être établie par des mesures plutôt que par des qualificatifs non vérifiés comme « léger » ou « vert ». Un artefact exportable n'est pas un composant qualifié pour l'exploitation tant qu'il n'a pas été validé sur le matériel cible.",
      },
    ],
  },
  video: {
    label: "Scénarios vidéo",
    title: "OXTONIA en mouvement",
    placeholder:
      "Les films de présentation (format court 30 secondes et manifeste 75–90 secondes) sont en préparation.",
    playLabel: "Présentation d’OXTONIA",
  },
  sosExpert: {
    label: "SOS EXPERT",
    title: "Une plateforme généraliste de reconnaissance, de mobilisation et de valorisation des expertises",
    subtitle:
      "SOS EXPERT désigne la plateforme généraliste, ouverte aux expertises scientifiques, technologiques, industrielles, professionnelles et sectorielles. Sa communauté spécialisée IA, DATA et automatisation porte l’appellation provisoire AI Federation / AIFedExpert.",
    intro:
      "De la compétence déclarée à la compétence démontrée ; du profil isolé à l’équipe complémentaire ; de la mission ponctuelle à une trajectoire professionnelle reconnue.",
    badgeLabel: "Fédération méritocratique",
    badgeTitle: "Badges, finitions, grades et échelons",
    badgeIntro:
      "La structure retenue repose sur 9 grades (G1 à G9) comportant chacun 3 échelons (1, 2, 3), soit 27 positions générales possibles. Chaque badge possède trois finitions distinctes — Mat, Satiné et Laqué — qui rendent visible la progression sans confondre les disciplines. Le nombre de badges ne détermine pas mécaniquement le grade.",
    finitionsLabel: "Interprétation de travail",
    finishes: [
      {
        grade: "Finition Mat",
        level: "Premier niveau d’exigence",
        description: "Compétence démontrée selon un premier niveau d’exigence du badge.",
        finitions: "Éléments de formation, tests, réalisations contrôlées",
      },
      {
        grade: "Finition Satiné",
        level: "Maîtrise confirmée",
        description: "Maîtrise confirmée sur des situations réelles ou des travaux plus complexes.",
        finitions: "Missions validées, autonomie, contributions évaluées",
      },
      {
        grade: "Finition Laqué",
        level: "Maîtrise supérieure",
        description: "Maîtrise supérieure ou contribution de référence, selon le référentiel du badge.",
        finitions: "Résultats exigeants, preuves multiples, évaluations expertes",
      },
    ],
    taxonomyTitle: "Taxonomie des badges et statuts de preuve",
    taxonomyNote:
      "L’ancienne grille évoquant « neuf badges » et les groupes G1–G3, G4–G6 et G7–G9 correspond à une présentation historique. Chaque élément du dossier de compétences conserve un statut distinct : Déclaré, Documenté, Vérifié, Évalué ou Certifié / attesté.",
    taxonomyFamilies: [
      "Compétences disciplinaires (IA, données, cybersécurité, mécanique, gestion, droit, formation, maintenance…)",
      "Compétences transversales (pilotage, qualité, innovation, communication, éthique, mentorat, revue scientifique)",
      "Réalisations (projets achevés, produits créés, publications, code, prototypes, contributions réutilisées)",
      "Rôles et habilitations (reviewer qualifié, chef d’équipe, jury, formateur accrédité, responsable de mission)",
      "Engagement communautaire (contribution scientifique, transfert de savoir, participation à un défi ou une formation)",
    ],
    portals: {
      title: "Les quatre portails de SOS EXPERT",
      intro:
        "Une plateforme intégrée, avec des interfaces dédiées aux responsabilités de chacun dans la vision à maturité.",
      items: [
        {
          name: "Portail public",
          benefit: "Découvrir la fédération, ses domaines d’expertise et ses travaux accessibles.",
          features: [
            "Présentation de la fédération, annuaire public et recherche",
            "Réalisations accessibles, publications, événements et FAQ",
            "Missions ouvertes, communautés et règles de confiance",
          ],
        },
        {
          name: "Espace expert",
          benefit: "Gérer son dossier de preuves, sa progression, ses missions et son parcours.",
          features: [
            "Portfolio, preuves, badges, finitions, grades (G1–G9) et échelons (1–3)",
            "Career Intelligence, agendas privés, offres, candidatures et missions",
            "Équipes, mentorat, publications, rencontres, contrats et alertes",
          ],
        },
        {
          name: "Espace donneur d’ordre",
          benefit: "Formaliser un besoin sous contraintes et mobiliser les compétences fiables.",
          features: [
            "Expression du besoin, exigences impératives et publication d’offres",
            "Sourcing, classement AHP/TOPSIS et comparaison argumentée",
            "Team Builder, négociation, rendez-vous, contrats, projets et réclamations",
          ],
        },
        {
          name: "Administration / supervision",
          benefit: "Garantir l’intégrité des référentiels, des preuves et des procédures.",
          features: [
            "Taxonomies configurables, règles, sécurité et identités",
            "Preuves, évaluations par les pairs, recours, litiges et fraude",
            "Qualité des données, agents IA, traçabilité et paramètres de services",
          ],
        },
      ],
    },
    aiEngines: {
      title: "Moteurs intelligents, recherche et équipe",
      intro:
        "Une combinaison de règles métier, de méthodes scientifiques documentées et d’assistance générative, sous contrôle humain.",
      methodLabel: "Finalité dans SOS EXPERT",
      outputLabel: "Garde-fou",
      engines: [
        {
          name: "Sourcing & Classement multicritère (AHP / TOPSIS)",
          purpose: "Filtrage des profils admissibles puis classement argumenté selon les critères pondérés.",
          method:
            "Admissibilité automatique selon les contraintes impératives ; recherche de profils proches avec écarts explicites si aucun candidat exact n’est trouvé.",
          output:
            "Exposer hypothèses, sensibilité et divergences sans assouplir silencieusement les critères obligatoires.",
        },
        {
          name: "Team Builder (GNN / BNN / Réseaux de Petri / Optimisation)",
          purpose: "Constituer et comparer des équipes complémentaires sous contraintes de compétences, coût, délai, disponibilité et risque.",
          method:
            "GNN pour les complémentarités, BNN pour l’incertitude, Réseaux de Petri pour les workflows et optimisation sous contraintes pour les configurations admissibles.",
          output:
            "Une excellente note individuelle n’assure pas l’efficacité collective ; les arbitrages restent validés par le donneur d’ordre et le chef d’équipe.",
        },
        {
          name: "Négociation classique & Équilibre de Nash",
          purpose: "Assister la recherche d’accords possibles sous préférences et contraintes explicites.",
          method:
            "Workflow de négociation structuré complété par l’analyse de scénarios d’équilibre lorsque les fonctions d’utilité sont documentées.",
          output:
            "Aucun accord n’est imposé sans le consentement des parties ; une solution de Nash n’est pas automatiquement juste ou juridiquement admissible.",
        },
        {
          name: "Career Intelligence & Skills Foresight",
          purpose: "Piloter la trajectoire professionnelle de l’expert et anticiper les besoins en compétences des employeurs.",
          method:
            "Veille multi-source autorisée, analyse d’écarts de compétences, et anticipation des charges et scénarios RH (formation, mobilité, recrutement, mission).",
          output:
            "L’assistant conseille sans automatisation interdite sur des sites externes et sans tri automatisé à partir de la santé.",
        },
        {
          name: "LLM, agents, RAG & e-Réputation / Anti-plagiat",
          purpose: "Aide aux dossiers, recherche sémantique, détection d’anomalies et instruction des différends.",
          method:
            "Indexation sémantique respectant les permissions, revue triangulaire par les pairs et production de dossiers d’analyse.",
          output:
            "Signaux d’analyse et non sanctions automatiques ; validation humaine requise pour toute décision engageant les personnes.",
        },
      ],
    },
    interoperability: {
      title: "Interopérabilité et patrimoine MEAN",
      intro:
        "SOS EXPERT distingue trois statuts : CIBLE (à maturité), EXISTANT DÉCLARÉ (socle générique MEAN Stack signalé comme conçu mais non audité dans le dossier) et OUVERT (points à arbitrer).",
      flows: [
        {
          from: "Preuve → Reconnaissance → Mobilisation → Mission",
          to: "Boucle interopérable OXTONIA",
          description:
            "Chaque réalisation vérifiée enrichit les badges et grades, permettant de mobiliser experts et équipes dont les résultats nourrissent de nouvelles preuves sous contrôle et recours.",
        },
        {
          from: "AI Model Factory ↔ SOS EXPERT",
          to: "Transfert scientifique et besoins du terrain",
          description:
            "Les méthodes qualifiées dans AI Model Factory peuvent alimenter les moteurs de SOS EXPERT après validation ; les besoins du terrain créent de nouvelles questions de recherche.",
        },
      ],
    },
  },
  modes: {
    label: "Trois modalités d’accès",
    title: "La même exigence scientifique, trois façons de travailler.",
    tabsLabel: "Modalités d’interaction",
    items: [
      {
        name: "NoCode",
        lead: "Expérimenter avec des parcours guidés, sans écrire directement de code.",
        points: [
          "Faciliter la découverte et la configuration guidée des méthodes",
          "Préserver la visibilité sur les hypothèses et les paramètres qui influencent les résultats",
          "Comprendre les familles scientifiques sans les confondre",
        ],
      },
      {
        name: "LowCode",
        lead: "Personnaliser les workflows et ajuster les paramètres clés.",
        points: [
          "Combiner interfaces assistées et interventions ciblées dans le code",
          "Comparer plusieurs approches dans des conditions expérimentales cohérentes",
          "Conserver la continuité du projet et la traçabilité des transformations",
        ],
      },
      {
        name: "Code",
        lead: "Intervenir directement sur les programmes et les étendre selon les droits.",
        points: [
          "Accéder aux implémentations et aux paramètres complets lorsque les licences le permettent",
          "Conserver programmes, dépendances et conditions de calcul pour l'examen scientifique",
          "Produire des livrables documentés et réutilisables sans imposer un chemin unique",
        ],
      },
    ],
  },
  trace: {
    label: "Traçabilité et reproductibilité",
    title: "Chaque donnée, chaque paramètre, chaque résultat reste relié à son origine.",
    steps: ["Donnée", "Modèle", "Résultat"],
    verified: "Reproductible",
    fairIntro:
      "La structuration des ressources s’appuie sur les principes FAIR et le modèle de provenance W3C PROV-O.",
    fair: [
      { letter: "F", word: "Faciles à trouver" },
      { letter: "A", word: "Accessibles" },
      { letter: "I", word: "Interopérables" },
      { letter: "R", word: "Réutilisables" },
    ],
  },
  audience: {
    label: "Pour celles et ceux qui créent",
    title: "Un même écosystème, plusieurs raisons d’y entrer",
    items: [
      {
        name: "Chercheurs, doctorants, enseignants",
        text: "Expérimenter, collaborer, publier, partager et valoriser des contributions scientifiques.",
      },
      {
        name: "Ingénieurs et experts",
        text: "Démontrer leurs compétences, rejoindre des projets, transmettre et développer leur réputation professionnelle.",
      },
      {
        name: "Entreprises et administrations",
        text: "Accéder à des solutions, identifier des talents et constituer des équipes adaptées aux objectifs.",
      },
      {
        name: "Étudiants, retraités, diaspora et innovateurs",
        text: "Apprendre, transmettre les savoir-faire, structurer des initiatives et réunir des compétences complémentaires.",
      },
    ],
  },
  principles: {
    label: "Les quatre piliers",
    items: [
      "La preuve plutôt que la seule déclaration.",
      "La qualité plutôt que la quantité de fonctionnalités.",
      "La coopération plutôt que la juxtaposition de plateformes.",
      "La reconnaissance des contributions plutôt que l’effacement du travail humain.",
    ],
  },
  ecosystem: {
    label: "L’écosystème OXTONIA",
    title: "Huit univers. Un même mouvement.",
    text: "OXTONIA fédère les connaissances, les compétences, les technologies et les initiatives au sein d’un même écosystème de création de valeur. Ce qui manque souvent, ce sont les passerelles : entre une découverte et son application, entre une compétence et le projet qui en a besoin, entre une ambition entrepreneuriale et les ressources pour la réaliser.",
    current: "cette plateforme",
    universities: [
      {
        name: "AI Model Factory",
        benefit: "Explorer, créer, comparer et rendre reproductibles les méthodes et modèles d’IA.",
        key1: "Six Scientific AI Labs spécialisés",
        key2: "NoCode, LowCode & Code traçables",
        link: "Explorer AI Model Factory",
      },
      {
        name: "SOS EXPERT / AI Experts Federation",
        benefit:
          "Reconnaître les compétences, constituer des équipes et mobiliser l’expertise à la demande.",
        key1: "Plateforme généraliste ; branche IA/DATA/automatisation (AIFed provisoire)",
        key2: "Badges (Mat, Satiné, Laqué), grades G1–G9 et 3 échelons",
        link: "Découvrir SOS EXPERT",
      },
      {
        name: "AI Solutions Marketplace",
        benefit:
          "Mettre à disposition des solutions IA en service ou à intégrer aux systèmes des organisations.",
        key1: "Utilisation en ligne (SaaS)",
        key2: "Intégration sur mesure via SOS EXPERT",
        link: "Découvrir le Marketplace",
      },
      {
        name: "Scientific Research Platform",
        benefit:
          "Organiser les projets, publications, collaborations et productions scientifiques.",
        key1: "Espaces projets, laboratoires et équipes",
        key2: "Valorisation des publications et contributions",
        link: "Découvrir Research Platform",
      },
      {
        name: "AI Education & Training",
        benefit: "Former, accompagner, transmettre les savoirs et développer les compétences.",
        key1: "Parcours guidés et ateliers pratiques",
        key2: "Mentorat par enseignants et experts de terrain",
        link: "Découvrir Education & Training",
      },
      {
        name: "Green Edge Tiny Engine",
        benefit:
          "Porter l’intelligence sur des systèmes Edge et des environnements de calcul contraints.",
        key1: "Ressources embarquées et contraintes énergétiques",
        key2: "Exécution locale selon les cas d’usage",
        link: "Découvrir Green Edge",
      },
      {
        name: "Smart-UP",
        benefit: "Accompagner les idées, les projets et les initiatives entrepreneuriales.",
        key1: "Proposition de valeur et modèle économique",
        key2: "Mobilisation d’experts, mentors et partenaires",
        link: "Découvrir Smart-UP",
      },
      {
        name: "AST — Agents de Survie Technologique",
        benefit:
          "Aider les personnes et les organisations à adopter les technologies dans leurs activités.",
        key1: "Accompagnement humain de la transition",
        key2: "Sensibilisation, diagnostic et continuité des pratiques",
        link: "Découvrir AST",
      },
    ],
  },
  pages: {
    home: {
      storiesLabel: "Trois histoires, une vision",
      storiesTitle: "Des parcours qui relient des univers sans les confondre",
      storiesIntro:
        "OXTONIA offre plusieurs portes d’entrée. Chaque utilisateur mobilise les services utiles à son propre projet, sans parcours imposé.",
      stories: [
        {
          actor: "Je représente une organisation",
          title: "Une organisation veut intégrer l’IA",
          text: "Elle identifie une solution sur AI Solutions Marketplace. Une équipe SOS EXPERT l’aide à évaluer son intégration. AST accompagne les utilisateurs. AI Education & Training apporte les formations nécessaires. Les besoins nouveaux peuvent alimenter AI Model Factory ou une collaboration de recherche.",
        },
        {
          actor: "Je suis chercheuse ou chercheur",
          title: "Une chercheuse souhaite valoriser ses travaux",
          text: "Elle conduit ses expérimentations dans AI Model Factory, organise ses collaborations avec Scientific Research Platform, présente et documente ses résultats, puis choisit de diffuser une contribution, de former d’autres personnes ou de participer à une mission SOS EXPERT — selon ses droits et préférences.",
        },
        {
          actor: "Je porte un projet",
          title: "Un porteur de projet cherche à accélérer",
          text: "Il structure son idée avec Smart-UP, sollicite des retours de la communauté, mobilise des talents via SOS EXPERT, utilise les ressources scientifiques appropriées, organise ses prestations et peut, lorsqu’une solution atteint le niveau requis, choisir sa diffusion commerciale.",
        },
      ],
      valueLabel: "Notre différence",
      valueTitle: "Une même ambition, quatre formes de valeur",
      values: [
        {
          name: "Scientifique",
          text: "Méthodes documentées, résultats examinables, collaborations et apprentissage.",
        },
        {
          name: "Humaine",
          text: "Compétences reconnues, mentorat, mobilisation des talents et transmission.",
        },
        {
          name: "Technologique",
          text: "Solutions intégrables, parcours assistés, interfaces de coopération et IA utile.",
        },
        {
          name: "Économique et sociétale",
          text: "Opportunités de missions, entrepreneuriat, création de produits et accompagnement de l’adoption.",
        },
      ],
    },
    aiModelFactory: {
      metaTitle: "AI Model Factory — Six Scientific AI Labs | OXTONIA",
      metaDescription:
        "Au cœur du volet scientifique d'OXTONIA : six Scientific AI Labs, le Common Intelligence Engine et trois modalités d'accès (NoCode, LowCode, Code).",
      label: "Volet 1 · AI Model Factory",
      title: "La science de l’IA, du premier jeu de données à la méthode reproductible",
      intro:
        "Au cœur du volet scientifique d’OXTONIA, AI Model Factory réunit six environnements d’expérimentation permettant d’explorer plusieurs paradigmes : apprentissage, raisonnement, langage, méthodes hybrides, optimisation et décision.",
      imageAlt: "Organisation conceptuelle des six Scientific AI Labs OXTONIA",
      connectedLabel: "Complémentarités OXTONIA",
      connectedTitle: "Des passerelles facultatives et respectueuses des droits",
      connectedIntro:
        "Les ressources issues de la recherche peuvent contribuer à d’autres volets sous réserve de qualification et d’autorisations explicites, sans imposer un parcours unique.",
      contactTitle: "Échanger autour d’AI Model Factory",
      contactSubtitle:
        "Demandez un accès anticipé ou partagez un besoin d’expérimentation scientifique.",
    },
    sosExpert: {
      metaTitle: "SOS EXPERT / AI Federation — Reconnaissance des expertises | OXTONIA",
      metaDescription:
        "Plateforme généraliste de reconnaissance, de mobilisation et de valorisation des expertises (badges Mat/Satiné/Laqué, grades G1–G9, 3 échelons).",
      label: "Volet 2 · SOS EXPERT",
      title: "SOS EXPERT : la compétence devient une force mobilisable",
      intro:
        "Une fédération ouverte aux talents scientifiques, technologiques, industriels et professionnels — avec une branche spécialisée IA, DATA et automatisation (AI Federation / AIFedExpert, nom définitif à arrêter).",
      imageAlt: "Schéma SOS EXPERT — Preuve, Reconnaissance, Mobilisation, Mission",
      statusesLabel: "Règle de lecture · V0.1",
      statusesTitle: "Trois statuts à ne pas confondre",
      statuses: [
        {
          code: "CIBLE",
          text: "Expérience et capacités recherchées à maturité dans les quatre portails et vingt domaines fonctionnels D01–D20.",
        },
        {
          code: "EXISTANT DÉCLARÉ",
          text: "Socle générique MEAN Stack et modèles IA signalés comme conçus ou partiellement intégrés par le porteur du projet, à auditer module par module.",
        },
        {
          code: "OUVERT",
          text: "Options de méthode, nom définitif de la branche IA, seuils de progression, gouvernance et interopérabilité à arbitrer.",
        },
      ],
      contactTitle: "Rejoindre ou mobiliser SOS EXPERT",
      contactSubtitle:
        "Manifestez votre intérêt en tant qu’expert, chercheur, organisation ou partenaire.",
    },
    marketplace: {
      metaTitle: "AI Solutions Marketplace — Diffusion des solutions | OXTONIA",
      metaDescription:
        "Des ressources scientifiques aux solutions accessibles aux organisations : utilisation en ligne (SaaS) ou intégration sur mesure accompagnée par SOS EXPERT.",
      label: "Volet 3 · AI Solutions Marketplace",
      title: "Des ressources scientifiques aux solutions accessibles aux organisations",
      intro:
        "La marketplace d’OXTONIA est le lieu de découverte, de diffusion et de valorisation des solutions intelligentes : applications, outils métiers, services et composants qualifiés pour leur usage prévu.",
      imageAlt: "AI Solutions Marketplace OXTONIA",
      modesLabel: "Modalités de mise à disposition",
      modesTitle: "Deux façons d’adopter une solution",
      modes: [
        {
          title: "Utilisation en ligne · SaaS",
          text: "Accéder à un produit ou service IA dans un environnement géré, selon le modèle de mise à disposition proposé.",
        },
        {
          title: "Intégration sur mesure",
          text: "Identifier une solution puis mobiliser les experts SOS EXPERT pour son paramétrage, son intégration, sa formation et son accompagnement.",
        },
      ],
      bridgeLabel: "Ce qui relie la recherche au terrain",
      bridgeTitle: "Une continuité choisie, jamais automatique",
      bridgeIntro:
        "AI Model Factory contribue à concevoir et qualifier des méthodes. AI Solutions Marketplace organise la diffusion de solutions destinées à des usages réels. SOS EXPERT mobilise des personnes compétentes lorsque leur déploiement requiert expertise et intervention humaine.",
      bridgeCards: [
        {
          title: "Distinction science / produit",
          text: "Un composant scientifique peut contribuer à une solution sans être lui-même un produit complet. Une contribution publiée dans une revue ne devient pas automatiquement une offre commercialisable.",
        },
        {
          title: "Vérifications préalables",
          text: "La transformation d’une méthode ou d’un prototype vers une application exploitable suppose des vérifications de qualité, de sécurité, de droits et de conditions de support.",
        },
        {
          title: "Souveraineté et licences",
          text: "Le dépôt d’une ressource dans un environnement scientifique ne constitue pas une permission générale de vente : licences, propriété intellectuelle et autorisations restent explicites.",
        },
      ],
      diffQuote:
        "Notre différence : associer la qualité des ressources intelligentes à la capacité humaine de les adopter et de les faire vivre.",
      contactTitle: "Échanger autour du Marketplace",
      contactSubtitle:
        "Faites-nous part de vos besoins d’intégration ou de diffusion de solutions qualifiées.",
    },
    research: {
      metaTitle: "Scientific Research Platform — Recherche et publications | OXTONIA",
      metaDescription:
        "Structuration de projets, constitution d'équipes de recherche, publications, collaborations académiques et partenariats avec les organisations.",
      label: "Volet 4 · Scientific Research Platform",
      title: "Donner aux connaissances un espace pour progresser",
      intro:
        "Cet univers accompagne l’activité scientifique : structuration de projets, constitution d’équipes de recherche, publications et productions intellectuelles, collaborations, événements académiques et partenariats avec les organisations.",
      imageAlt: "Scientific Research Platform OXTONIA",
      pillarsLabel: "Capacités envisagées",
      pillarsTitle: "Accompagner la production scientifique dans le respect des auteurs",
      pillarsIntro:
        "Il rapproche chercheurs, institutions et partenaires industriels tout en préservant l’attribution des travaux (taxonomie CRediT), leur provenance (W3C PROV-O) et leurs conditions de diffusion.",
      pillars: [
        {
          title: "Espaces de recherche dédiés",
          text: "Espaces consacrés aux projets, laboratoires, équipes et productions de recherche.",
        },
        {
          title: "Valorisation des contributions",
          text: "Valorisation des publications, créations et contributions scientifiques sans confondre attribution et titularité des droits.",
        },
        {
          title: "Collaborations et financements",
          text: "Organisation de collaborations, évaluations par les pairs, appels à projets et opportunités de financement pertinentes.",
        },
      ],
      caveat:
        "L’existence d’outils d’assistance documentaire ne remplace pas l’évaluation par les pairs ni les décisions des responsables éditoriaux et scientifiques.",
      heritageLabel: "Patrimoine scientifique illustré (Annexe C)",
      heritageTitle: "Exemples de publications attribuables citées dans la monographie",
      heritageIntro:
        "Ces quatre travaux associés à l’équipe du Pr. Abdellah Azmani illustrent des orientations méthodologiques étudiées. Leur présence ne signifie pas qu’une implémentation correspondante est intégrée ou commercialisée dans la plateforme.",
      publications: [
        {
          ref: "[16]",
          title:
            "Specification-Driven Synthetic Tabular Data Generation for System Validation and Management Decision Support",
          authors: "Boukhryss, M. S., Lechhab Ouadrassi, N., Azmani, A., & Jebari Hassani, K.",
          venue: "Journal of System and Management Sciences, 16(1), 37–55 (2026)",
          scope: "Génération de données tabulaires synthétiques guidée par spécifications et contraintes (Data Lab).",
        },
        {
          ref: "[35]",
          title:
            "Symbiotic Combination of a Bayesian Network and Fuzzy Logic to Quantify the QoS in a VANET: Application in Logistic 4.0",
          authors: "Khalfaoui, H., Azmani, A., Farchane, A., & Safi, S.",
          venue: "Computers, 12(2), Article 40 (2023)",
          scope: "Combinaison explicite réseau bayésien et logique floue pour la qualité de service sous incertitude.",
        },
        {
          ref: "[36]",
          title:
            "Using a Fuzzy-Bayesian Approach for Predictive Analysis of Delivery Delay Risk",
          authors: "El Bouhadi, O., Azmani, M., Azmani, A., & Atik el ftouh, M.",
          venue: "IJACSA, 13(7) (2022)",
          scope: "Analyse prédictive des risques de retard de livraison et interprétation de scénarios.",
        },
        {
          ref: "[57]",
          title:
            "The Using Bayesian Networks and Fuzzy Logic to Predict Warehouse Planning Disruption Risks",
          authors: "Kerouich, A., Azmani, A., & Azmani, M.",
          venue: "ITEGAM-JETIA, 11(53), 112–121 (2025)",
          scope: "Articulation entre facteurs de risque opérationnels et raisonnement probabiliste–flou.",
        },
      ],
      contactTitle: "Proposer une collaboration de recherche",
      contactSubtitle:
        "Écrivez-nous pour explorer un partenariat scientifique, une publication ou un projet commun.",
    },
    education: {
      metaTitle: "AI Education & Training — Savoirs et compétences | OXTONIA",
      metaDescription:
        "Transformer les savoirs en parcours d'apprentissage et en compétences concrètes : parcours guidés, ateliers, mentorat et passerelles.",
      label: "Volet 5 · AI Education & Training",
      title: "Transformer les savoirs en parcours d’apprentissage et en compétences concrètes",
      intro:
        "Étudiants, enseignants, professionnels et organisations y trouvent des formations, ateliers, ressources, accompagnements et dispositifs de mentorat adaptés à leurs objectifs.",
      imageAlt: "AI Education & Training OXTONIA",
      offerLabel: "Dispositifs envisagés",
      offerTitle: "Quand la recherche rencontre l’enseignement",
      offerItems: [
        {
          title: "Parcours guidés et mise en pratique",
          text: "Parcours guidés et ateliers de mise en pratique mobilisant les six Scientific AI Labs lorsque leur utilisation est autorisée et adaptée.",
        },
        {
          title: "Formations et mentorat de terrain",
          text: "Formations et mentorat proposés par des enseignants, des chercheurs et des experts de terrain.",
        },
        {
          title: "Évaluations et attestations encadrées",
          text: "Évaluations et attestations émises selon des règles et par des établissements ou organismes compétents.",
        },
        {
          title: "Passerelles vers les projets",
          text: "Passerelles facultatives vers des projets, des réalisations et des communautés d’expertise, sans obligation de parcours unique.",
        },
      ],
      principlesLabel: "Principes pédagogiques (Monographie)",
      principlesTitle: "Comprendre les hypothèses plutôt que subir l’automatisation",
      principles: [
        {
          title: "Pour les étudiants et apprenants",
          text: "L’environnement évite de présenter l’exécution automatique d’un algorithme comme la maîtrise d’une démarche scientifique : l’apprentissage exige de comprendre la question posée, les données, les hypothèses et les limites.",
        },
        {
          title: "Pour les enseignants et établissements",
          text: "Les ressources peuvent soutenir les cours et travaux pratiques (notamment pour comparer prédiction, inférence, décision et optimisation) sans se substituer aux cursus ni aux validations institutionnelles.",
        },
      ],
      quote:
        "Le savoir ne s’épuise pas en se partageant : quand la recherche rencontre l’enseignement, une découverte devient une ressource ; quand l’expérience rencontre le mentorat, un savoir-faire devient un héritage transmissible.",
      contactTitle: "Échanger autour d’AI Education & Training",
      contactSubtitle:
        "Contactez-nous en tant qu’étudiant, enseignant, établissement ou formateur.",
    },
    edge: {
      metaTitle: "Green Edge Tiny Engine — Systèmes Edge et calcul contraint | OXTONIA",
      metaDescription:
        "Porter l'intelligence sur des systèmes Edge et des environnements de calcul contraints : ressources embarquées, contraintes énergétiques et exécution locale.",
      label: "Volet 6 · Green Edge Tiny Engine",
      title: "Porter l’intelligence au plus près des besoins et des contraintes du terrain",
      intro:
        "Green Edge Tiny Engine se consacre aux environnements Edge et aux dispositifs de calcul contraints : ressources embarquées, contraintes énergétiques, compatibilité matérielle et exécution locale selon les cas d’usage.",
      imageAlt: "Green Edge Tiny Engine OXTONIA",
      relationLabel: "Articulation avec le Lab 6",
      relationTitle: "Complémentarité entre méthode scientifique et matériel Edge",
      relationIntro:
        "Le volet est complémentaire du Deployment & Frugal AI Lab d’AI Model Factory, tout en conservant sa vocation matérielle et opérationnelle propre.",
      relationCards: [
        {
          title: "Deployment & Frugal AI Lab (Volet 1)",
          text: "Développe et évalue les méthodes scientifiques d’adaptation, de compression (élagage, quantification, distillation) et de frugalité, y compris pour les méthodes non neuronales.",
        },
        {
          title: "Green Edge Tiny Engine (Volet 6)",
          text: "Porte les dispositifs, les environnements d’exécution en périphérie et les besoins réels de mise en œuvre au niveau Edge.",
        },
      ],
      rigorLabel: "Exigences de mesure (Monographie Ch. II.6)",
      rigorTitle: "Mesurer plutôt que qualifier a priori",
      rigorItems: [
        {
          title: "TinyML et Edge AI distingués",
          text: "TinyML concerne des systèmes fortement limités (tels que certains microcontrôleurs), à distinguer de l’Edge AI au sens large qui peut mobiliser des processeurs ou accélérateurs plus puissants.",
        },
        {
          title: "Mesure conjointe sur cible",
          text: "L’évaluation porte conjointement sur l’exactitude, la latence, la mémoire, la stabilité et la consommation énergétique sur le matériel cible, avec comparaison avant et après adaptation.",
        },
        {
          title: "Distinction artefact / composant qualifié",
          text: "Un modèle exportable techniquement disponible n’est pas un composant qualifié pour l’exploitation tant qu’il n’a pas été validé sur l’équipement cible.",
        },
        {
          title: "Périmètre public",
          text: "Les configurations expérimentales internes, les essais non rendus publics et les orientations de conception matérielle réservées ne sont pas publiés dans les documents publics.",
        },
      ],
      contactTitle: "Échanger autour de Green Edge Tiny Engine",
      contactSubtitle:
        "Présentez vos contraintes d’environnement embarqué ou de calcul en périphérie.",
    },
    smartUp: {
      metaTitle: "Smart-UP — Idées, projets et entrepreneuriat | OXTONIA",
      metaDescription:
        "Transformer une intuition en projet structuré : besoin, proposition de valeur, compétences, modèle économique et mobilisation de mentors.",
      label: "Volet 7 · Smart-UP",
      title: "De l’intuition au projet structuré",
      intro:
        "Smart-UP accompagne les porteurs d’idées et les équipes qui souhaitent transformer une intuition en projet structuré : préciser le besoin, formaliser la proposition de valeur, organiser les compétences et préparer les étapes de création et de développement.",
      imageAlt: "Smart-UP OXTONIA",
      capabilitiesLabel: "Capacités envisagées",
      capabilitiesTitle: "Structurer l’initiative sans imposer un parcours unique",
      capabilities: [
        {
          title: "Boîte à idées et appels à contributions",
          text: "Recueillir les idées, faire émerger des projets collaboratifs et solliciter les retours constructifs de la communauté.",
        },
        {
          title: "Business model et évaluation d’hypothèses",
          text: "Business model et business plan assistés (distinction entre valeur scientifique, valeur d’usage et valeur économique) avec examen des hypothèses.",
        },
        {
          title: "Mobilisation d’experts et de mentors",
          text: "Identifier des talents complémentaires, mentors et partenaires via SOS EXPERT selon les besoins du projet.",
        },
        {
          title: "Orientation financement et coopération",
          text: "Orientation vers les dispositifs de financement et de partenariat pertinents, selon les règles applicables.",
        },
      ],
      networkLabel: "Synergies possibles",
      networkTitle: "L’innovation en mouvement dans OXTONIA",
      networkText:
        "Un porteur de projet peut structurer son idée avec Smart-UP, étudier la faisabilité scientifique d’une méthode dans AI Model Factory, réunir des talents via SOS EXPERT et choisir ultérieurement, si la solution atteint le niveau requis, une diffusion sur AI Solutions Marketplace.",
      caveat:
        "Mobiliser AI Model Factory pour étudier la faisabilité scientifique d’une idée ne démontre pas, à lui seul, la viabilité commerciale d’une entreprise.",
      contactTitle: "Présenter votre projet à Smart-UP",
      contactSubtitle:
        "Partagez votre idée, votre besoin d’accompagnement ou votre souhait de contribuer comme mentor.",
    },
    ast: {
      metaTitle: "AST — Agents de Survie Technologique | OXTONIA",
      metaDescription:
        "Accompagnement humain de l'adoption technologique : sensibiliser, diagnostiquer les besoins, former et assurer la continuité des pratiques.",
      label: "Volet 8 · AST",
      title: "AST — Agents de Survie Technologique",
      intro:
        "Une transformation technologique réussit lorsque les personnes comprennent ses apports, savent l’utiliser, l’adaptent à leurs contraintes et en conservent la maîtrise. AST place l’accompagnement humain au centre de cette transition.",
      imageAlt: "AST — Agents de Survie Technologique OXTONIA",
      identityNoteTitle: "AST, ce sont des personnes",
      identityNoteText:
        "Ce programme d’accompagnement humain ne doit pas être confondu avec les agents logiciels d’intelligence artificielle étudiés dans le NLP & LLM Lab. Les agents IA peuvent assister les professionnels AST, sans se substituer à eux.",
      activitiesLabel: "Au contact des réalités professionnelles",
      activitiesTitle: "Quatre missions d’accompagnement sur le terrain",
      activities: [
        {
          title: "Sensibiliser et expliquer",
          text: "Expliquer avec clarté les possibilités réelles et les limites des technologies émergentes.",
        },
        {
          title: "Diagnostiquer les besoins concrets",
          text: "Aider les petites et grandes structures à identifier les usages pertinents au regard de leurs activités.",
        },
        {
          title: "Accompagner l’adoption et la continuité",
          text: "Soutenir les premiers pas, la formation des utilisateurs et l’évolution maîtrisée des pratiques professionnelles.",
        },
        {
          title: "Orienter vers l’expertise adaptée",
          text: "Orienter vers les experts SOS EXPERT ou les solutions complémentaires lorsque le besoin le justifie.",
        },
      ],
      complementarityLabel: "Complémentarité OXTONIA",
      complementarityTitle: "Donner aux personnes les capacités d’agir",
      complementarityText:
        "AST, AI Education & Training et SOS EXPERT partagent une même préoccupation à des niveaux complémentaires : initiation, apprentissage, expertise et accompagnement sur le terrain. L’existence du programme ne garantit pas automatiquement l’obtention d’un emploi ou d’une mission rémunérée.",
      contactTitle: "Échanger autour d’AST",
      contactSubtitle:
        "Contactez-nous pour vous informer sur l’accompagnement technologique ou la démarche AST.",
    },
  },
  cta: {
    label: "Accès anticipé",
    title: "Les idées avancent plus loin lorsqu’elles rencontrent les bonnes personnes.",
    subtitle:
      "Découvrez les compétences, les outils et les communautés capables de faire grandir vos projets. Demandez un accès anticipé.",
    name: "Nom",
    namePh: "Votre nom",
    email: "E-mail",
    emailPh: "vous@exemple.com",
    profile: "Profil",
    profilePh: "Sélectionnez votre profil",
    profiles: {
      student: "Étudiant / Doctorant",
      researcher: "Chercheur / Enseignant",
      engineer: "Ingénieur / Expert",
      organization: "Entreprise / Organisation",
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
    platformsTitle: "Les huit univers",
    legalTitle: "Statut et mentions",
    legalText:
      "Vision de l’écosystème à maturité et cadre scientifique de référence (novembre 2026) — distinct d’un inventaire vérifié de services en production.",
    rights: "© 2026 OXTONIA",
    status: "Édition de travail, novembre 2026",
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
    label: "Ethics and trust",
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
    label: "Sovereignty and protection",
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
    homeTitle: "OXTONIA — Where Minds Create Value",
    homeDescription:
      "OXTONIA brings together knowledge, skills, technologies and initiatives within a shared ecosystem of eight complementary universes.",
  },
  nav: {
    home: "Home",
    aiModelFactory: "AI Model Factory",
    sosExpert: "SOS EXPERT",
    marketplace: "Marketplace",
    research: "Research",
    education: "Education",
    edge: "Green Edge",
    smartUp: "Smart-UP",
    ast: "AST",
    contact: "Contact",
  },
  hero: {
    label: "OXTONIA — Where knowledge meets talent and becomes achievement",
    title: "Artificial intelligence has no shortage of algorithms. It lacks clarity.",
    subtitle:
      "An ecosystem of eight universes to explore AI, recognise skills, share solutions, accelerate research and support transformation.",
    primary: "Discover the ecosystem",
    secondary: "Watch the film",
    manifesto: "Circulate intelligence. Give value to talent.",
  },
  problem: {
    label: "The challenge",
    title: "Three scientific and practical difficulties addressed",
    items: [
      {
        title: "Unequal access to AI tools",
        text: "Access to methods remains uneven across programming skills, compute resources, disciplines and institutional environments.",
      },
      {
        title: "Fragmented experiments",
        text: "Data, scripts, parameters, models, plots and conclusions are often scattered across separate tools without preserved provenance links.",
      },
      {
        title: "Responsible valorisation of contributions",
        text: "Moving from a paper or prototype to a usable resource requires documenting rights, limitations and qualification conditions.",
      },
    ],
  },
  concept: {
    label: "The concept",
    title: "AI science, from the first dataset to the reproducible method",
    quote:
      "AI is not just neural networks. Depending on the problem, you need to predict, infer, decide under constraints or optimize. Every approach keeps its place.",
    paradigmsLabel: "Four distinct methodological reasonings",
    paradigms: ["Predict", "Infer", "Decide", "Optimize"],
    engineTitle: "Common Intelligence Engine",
    engineText:
      "A conceptual framework for pooling scientific capabilities and interfaces across the Labs, without replacing specialised methods.",
    engineFeatures: [
      {
        title: "Identification and provenance",
        text: "Links experiments to data, methods, configurations, results and authors (FAIR and W3C PROV-O).",
      },
      {
        title: "Continuity of work",
        text: "Preserves versions, parameters and context across Labs while respecting access rights.",
      },
      {
        title: "Explicit documentation",
        text: "Separates observations, metrics and interpretations without hiding assumptions or limits.",
      },
    ],
  },
  labs: {
    label: "The six Scientific AI Labs",
    title: "Every family of methods has its own lab",
    subtitle:
      "Six complementary scientific environments linked by the Common Intelligence Engine. They are specialised domains of competence rather than a mandatory step-by-step path.",
    exploreTitle: "What you can explore",
    cautionTitle: "Interpretation precautions",
    note: "Scientific scope of the Labs as described in the OXTONIA AI Model Factory monograph (Prof. Abdellah Azmani, provisional version, November 2026).",
    items: [
      {
        name: "Data Lab",
        question: "Understanding, preparing, transforming and controlled generation of data",
        intro:
          "Dedicated to understanding, preparing, documenting and controlled generation of data resources, covering both inspection of existing datasets and specification-driven generation.",
        explore: [
          "Tables, time series, images, texts, sensor measurements and decision matrices",
          "Exploration and diagnosis: dimensions, types, distributions, missing values, duplicates, outliers",
          "Cleaning and transformations while preserving original datasets and prepared versions",
          "Missing values (deletion, imputation) and class imbalance (e.g. SMOTE) without data leakage",
          "Synthetic data generation driven by specifications and constraints",
          "Dataset provenance and governance (FAIR principles, Datasheets for Datasets)",
        ],
        caution:
          "An extreme value may be an entry error or the most important observation in the dataset. Synthetic data is not automatically anonymous, and documenting a dataset does not remove confidentiality or usage rights.",
      },
      {
        name: "Learning & Neuronal Lab",
        question: "Statistical, neural and reinforcement learning methods",
        intro:
          "Dedicated to machine learning methods, from classical statistical models to deep architectures, comparing approaches under conditions consistent with their assumptions.",
        explore: [
          "Supervised learning: classification and regression (linear models, trees, random forests, SVMs)",
          "Unsupervised learning: clustering, dimensionality reduction, anomaly detection",
          "Neural networks and deep learning: convolutional architectures, Transformers, residual networks",
          "Representation learning and documented use of pretrained models",
          "Reinforcement learning: decision policies and reward evaluation",
          "Explainability, error analysis and limitation documentation (Model Cards)",
        ],
        caution:
          "A training score does not estimate generalisation ability, and architectural sophistication does not guarantee better results. A numerical cluster does not automatically correspond to a real scientific category, and correlation is not causation.",
      },
      {
        name: "Intelligent Reasoning Lab",
        question: "Symbolic, probabilistic, fuzzy reasoning, decision support and optimization",
        intro:
          "Brings together approaches that explicitly represent knowledge, model uncertainty, support multi-criteria decisions and optimize under constraints while keeping formalisms distinct.",
        explore: [
          "Knowledge representation: propositional and predicate logic, ontologies, rule-based systems",
          "Symbolic reasoning: forward chaining, backward chaining and consistency checking",
          "Bayesian networks and probabilistic graphical models",
          "Fuzzy sets, linguistic inference and probabilistic-fuzzy combinations",
          "Multi-criteria decision aid: AHP, TOPSIS, PROMETHEE, ELECTRE and sensitivity analysis",
          "Convex, combinatorial, constrained and multi-objective optimization (e.g. NSGA-II)",
        ],
        caution:
          "The existence of a rule does not prove its validity. An edge in a Bayesian network does not demonstrate causality, a fuzzy membership degree is not a probability, and a TOPSIS coefficient is not a probability of success.",
      },
      {
        name: "NLP & LLM Lab",
        question: "Natural language processing, generative models and assistants",
        intro:
          "Dedicated to classical, statistical and neural linguistic methods, as well as generative models, RAG and conversational systems across languages and domains.",
        explore: [
          "Classical linguistic methods: tokenisation, morphological analysis, lemmatisation, rules, n-grams",
          "Contextualised representations and encoder models (e.g. BERT) for understanding and classification",
          "Generative models, instruction adaptation, in-context examples and specialisation",
          "Multilingualism (XLM-R, AraBERT) and handling diverse languages and dialects",
          "Document retrieval and retrieval-augmented generation (RAG) with source traceability",
          "Conversational assistants and tool-using agents bound by explicit access rights",
        ],
        caution:
          "A plausible text is not an accurate text and generative models can hallucinate. Strong performance in English does not ensure the same quality in French or Arabic, and a linguistic response never replaces verified scientific computation.",
      },
      {
        name: "Hybrid AI Lab",
        question: "Scientific combination of learning, symbolic and decision approaches",
        intro:
          "Studies architectures combining multiple paradigms when their articulation addresses a problem better than a single method, evaluating each component's contribution.",
        explore: [
          "Sequential, parallel, hierarchical or integrated architectures",
          "Neuro-symbolic approaches linking learning and explicit rules",
          "Probabilistic-fuzzy approaches (e.g. Bayesian networks and fuzzy logic)",
          "Learning-optimization and learning-multicriteria decision couplings",
          "Ablation studies and comparison against simpler baselines",
        ],
        caution:
          "Putting several algorithms in the same catalog does not create a hybrid architecture, and hybridisation does not automatically improve results. A prediction passed into a reasoning engine remains an estimate, not a verified fact.",
      },
      {
        name: "Deployment & Frugal AI Lab",
        question: "Adaptation, frugality evaluation and operational constraints",
        intro:
          "Studies how to adapt and evaluate models and methods across target environments (workstations, servers, Cloud, Edge and TinyML) through documented measurements.",
        explore: [
          "Portability from a scientific model to an operational software component",
          "Efficient neural architectures and compression (pruning, quantisation, distillation)",
          "TinyML and highly constrained devices (evaluating accuracy, latency and energy together)",
          "Adapting non-neural methods (rules, probabilistic models, optimization) under compute budgets",
          "Joint measurement of quality of service, energy use and security / maintenance (MLOps)",
        ],
        caution:
          "Frugality must be established through measurements rather than unverified labels such as “lightweight” or “green”. A technically exportable artefact is not a qualified operational component until validated on the target hardware.",
      },
    ],
  },
  video: {
    label: "Video storyboards",
    title: "OXTONIA in motion",
    placeholder:
      "The presentation films (30-second short cut and 75–90 second manifesto) are in preparation.",
    playLabel: "OXTONIA presentation",
  },
  sosExpert: {
    label: "SOS EXPERT",
    title: "A generalist platform for recognising, mobilising and valuing expertise",
    subtitle:
      "SOS EXPERT denotes the generalist platform open to scientific, technological, industrial, professional and sector-specific expertise. Its branch dedicated to AI, DATA and automation carries the provisional name AI Federation / AIFedExpert.",
    intro:
      "From declared skill to demonstrated competence; from an isolated profile to a complementary team; from a one-off assignment to a recognised professional trajectory.",
    badgeLabel: "Meritocratic federation",
    badgeTitle: "Badges, finishes, grades and steps",
    badgeIntro:
      "The reference structure comprises 9 grades (G1 to G9), each with 3 steps (1, 2, 3), giving 27 general positions. Every badge has three distinct finishes — Mat, Satin and Lacquered — showing progression within a badge without conflating disciplines. Badge count alone does not mechanically determine grade.",
    finitionsLabel: "Working interpretation",
    finishes: [
      {
        grade: "Mat finish",
        level: "First threshold",
        description: "Competence demonstrated at the badge's initial requirement level.",
        finitions: "Training elements, tests, supervised achievements",
      },
      {
        grade: "Satin finish",
        level: "Confirmed mastery",
        description: "Confirmed mastery across real-world situations or more complex work.",
        finitions: "Validated assignments, autonomy, evaluated contributions",
      },
      {
        grade: "Lacquered finish",
        level: "Reference mastery",
        description: "Superior mastery or benchmark contribution under the badge framework.",
        finitions: "Demanding outcomes, multiple proofs, expert reviews",
      },
    ],
    taxonomyTitle: "Badge taxonomy and proof statuses",
    taxonomyNote:
      "The earlier grid referencing “nine badges” and groups G1–G3, G4–G6 and G7–G9 reflects a historical presentation. Every item in a skill record keeps a distinct status: Declared, Documented, Verified, Evaluated or Certified / attested.",
    taxonomyFamilies: [
      "Disciplinary skills (AI, data, cybersecurity, mechanics, management, law, training, maintenance…)",
      "Cross-cutting skills (leadership, quality, innovation, communication, ethics, mentoring, scientific review)",
      "Achievements (completed projects, created products, publications, code, prototypes, reused contributions)",
      "Roles and authorisations (qualified reviewer, team lead, jury member, accredited trainer, mission lead)",
      "Community engagement (scientific contribution, knowledge transfer, participation in a challenge or course)",
    ],
    portals: {
      title: "The four SOS EXPERT portals",
      intro:
        "An integrated platform with dedicated interfaces tailored to each role in the mature vision.",
      items: [
        {
          name: "Public portal",
          benefit: "Explore the federation, domains of expertise and publicly accessible work.",
          features: [
            "Federation overview, public directory and search",
            "Accessible achievements, publications, events and FAQ",
            "Open missions, communities and trust rules",
          ],
        },
        {
          name: "Expert workspace",
          benefit: "Manage your proof portfolio, progression, missions and career path.",
          features: [
            "Portfolio, proofs, badges, finishes, grades (G1–G9) and steps (1–3)",
            "Career Intelligence, private calendars, offers, applications and missions",
            "Teams, mentoring, publications, meetings, contracts and alerts",
          ],
        },
        {
          name: "Client / requester workspace",
          benefit: "Formalise a constrained need and mobilise reliable expertise.",
          features: [
            "Need specification, mandatory requirements and offer publication",
            "Sourcing, AHP/TOPSIS ranking and justified comparison",
            "Team Builder, negotiation, scheduling, contracts, projects and claims",
          ],
        },
        {
          name: "Administration / oversight",
          benefit: "Ensure integrity of frameworks, proofs and dispute procedures.",
          features: [
            "Configurable taxonomies, rules, security and identities",
            "Proofs, peer review, appeals, disputes and fraud signals",
            "Data quality, AI agents, traceability and service settings",
          ],
        },
      ],
    },
    aiEngines: {
      title: "Intelligent engines, search and team assembly",
      intro:
        "A combination of business rules, documented scientific methods and generative assistance under human oversight.",
      methodLabel: "Role in SOS EXPERT",
      outputLabel: "Safeguard",
      engines: [
        {
          name: "Sourcing & Multi-criteria Ranking (AHP / TOPSIS)",
          purpose: "Filter eligible profiles and rank candidates transparently against weighted criteria.",
          method:
            "Automatic eligibility against mandatory constraints; similarity-based search showing explicit gaps when no exact match exists.",
          output:
            "Expose assumptions, sensitivity and divergences without silently relaxing mandatory criteria.",
        },
        {
          name: "Team Builder (GNN / BNN / Petri Nets / Optimization)",
          purpose: "Assemble and compare complementary teams under skill, budget, schedule, availability and risk constraints.",
          method:
            "GNNs for complementarities, BNNs for uncertainty, Petri nets for workflows and constrained optimization for feasible team configurations.",
          output:
            "High individual scores do not ensure collective effectiveness; final choices stay with the client and team lead.",
        },
        {
          name: "Classical Negotiation & Nash Equilibrium",
          purpose: "Support finding feasible agreements under explicit preferences and constraints.",
          method:
            "Structured negotiation workflow complemented by equilibrium scenario analysis when utility functions are documented.",
          output:
            "No agreement is imposed without consent; a Nash solution is not automatically fair or legally admissible.",
        },
        {
          name: "Career Intelligence & Skills Foresight",
          purpose: "Support an expert's career trajectory and help employers anticipate future skill needs.",
          method:
            "Authorised multi-source monitoring, skill-gap analysis and workforce scenario planning (training, mobility, hiring, missions).",
          output:
            "Assists without prohibited automation on external platforms and without health-based automated screening.",
        },
        {
          name: "LLM, Agents, RAG & e-Reputation / Anti-plagiarism",
          purpose: "Assist portfolios, semantic discovery, anomaly detection and dispute review.",
          method:
            "Permission-aware semantic indexing, triangular peer review and structured review files.",
          output:
            "Produces review signals rather than automatic sanctions; human validation is required for decisions affecting people.",
        },
      ],
    },
    interoperability: {
      title: "Interoperability and declared MEAN heritage",
      intro:
        "SOS EXPERT separates three statuses: TARGET (mature capabilities), DECLARED EXISTING (generic MEAN Stack base reported by the project sponsor, pending module audit) and OPEN (decisions to arbitrate).",
      flows: [
        {
          from: "Proof → Recognition → Mobilisation → Mission",
          to: "Interoperable OXTONIA loop",
          description:
            "Each verified achievement enriches badges and grades, enabling the mobilisation of experts and teams whose outcomes create new proofs with oversight and appeal.",
        },
        {
          from: "AI Model Factory ↔ SOS EXPERT",
          to: "Scientific transfer and field needs",
          description:
            "Methods qualified in AI Model Factory can feed SOS EXPERT engines after validation; field needs generate new research questions.",
        },
      ],
    },
  },
  modes: {
    label: "Three access modes",
    title: "The same scientific rigour, three ways of working.",
    tabsLabel: "Interaction modes",
    items: [
      {
        name: "NoCode",
        lead: "Experiment with guided workflows without writing code directly.",
        points: [
          "Facilitates discovery and guided method configuration",
          "Keeps hypotheses and outcome-shaping parameters visible",
          "Helps users distinguish scientific families without conflating them",
        ],
      },
      {
        name: "LowCode",
        lead: "Customise workflows and tune key parameters.",
        points: [
          "Combines assisted interfaces with targeted code interventions",
          "Supports comparing approaches under consistent experimental conditions",
          "Preserves project continuity and transformation traceability",
        ],
      },
      {
        name: "Code",
        lead: "Edit programs directly and extend them where licences permit.",
        points: [
          "Provides full access to implementations and parameters subject to rights",
          "Preserves code, dependencies and execution settings for scientific review",
          "Produces documented, reusable deliverables without imposing a single path",
        ],
      },
    ],
  },
  trace: {
    label: "Traceability and reproducibility",
    title: "Every dataset, every parameter, every result stays linked to its origin.",
    steps: ["Data", "Model", "Result"],
    verified: "Reproducible",
    fairIntro:
      "Resource organisation builds on the FAIR principles and the W3C PROV-O provenance model.",
    fair: [
      { letter: "F", word: "Findable" },
      { letter: "A", word: "Accessible" },
      { letter: "I", word: "Interoperable" },
      { letter: "R", word: "Reusable" },
    ],
  },
  audience: {
    label: "For those who create",
    title: "One ecosystem, many reasons to enter",
    items: [
      {
        name: "Researchers, doctoral students, faculty",
        text: "Experiment, collaborate, publish, share and gain recognition for scientific contributions.",
      },
      {
        name: "Engineers and experts",
        text: "Demonstrate skills, join projects, pass on know-how and build professional reputation.",
      },
      {
        name: "Enterprises and public institutions",
        text: "Access solutions, identify talent and assemble teams fitted to objectives.",
      },
      {
        name: "Students, retirees, diaspora and innovators",
        text: "Learn, transmit experience, structure initiatives and bring complementary skills together.",
      },
    ],
  },
  principles: {
    label: "The four pillars",
    items: [
      "Evidence rather than mere declaration.",
      "Quality rather than sheer feature count.",
      "Cooperation rather than siloed platforms.",
      "Recognition of contributions rather than erasing human work.",
    ],
  },
  ecosystem: {
    label: "The OXTONIA Ecosystem",
    title: "Eight universes. One movement.",
    text: "OXTONIA brings together knowledge, skills, technologies and initiatives within a shared ecosystem for creating value. What is often missing are bridges: between a discovery and its application, between a skill and the project that needs it, between an entrepreneurial ambition and the resources to realise it.",
    current: "this platform",
    universities: [
      {
        name: "AI Model Factory",
        benefit: "Explore, create, compare and make AI methods and models reproducible.",
        key1: "Six specialised Scientific AI Labs",
        key2: "Traceable NoCode, LowCode & Code",
        link: "Explore AI Model Factory",
      },
      {
        name: "SOS EXPERT / AI Experts Federation",
        benefit: "Recognise skills, form teams and mobilise expertise on demand.",
        key1: "Generalist platform; AI/DATA/automation branch (provisional AIFed)",
        key2: "Badges (Mat, Satin, Lacquered), G1–G9 grades & 3 steps",
        link: "Discover SOS EXPERT",
      },
      {
        name: "AI Solutions Marketplace",
        benefit: "Provide AI solutions as a service or for integration into organisational systems.",
        key1: "Online usage (SaaS)",
        key2: "Custom integration via SOS EXPERT",
        link: "Explore Marketplace",
      },
      {
        name: "Scientific Research Platform",
        benefit: "Organise projects, publications, collaborations and scientific outputs.",
        key1: "Dedicated project, lab and team spaces",
        key2: "Valorisation of publications and contributions",
        link: "Explore Research Platform",
      },
      {
        name: "AI Education & Training",
        benefit: "Train, support, transmit knowledge and build practical skills.",
        key1: "Guided learning paths and hands-on workshops",
        key2: "Mentoring by faculty and field experts",
        link: "Explore Education & Training",
      },
      {
        name: "Green Edge Tiny Engine",
        benefit: "Bring intelligence to Edge systems and constrained computing environments.",
        key1: "Embedded resources and energy constraints",
        key2: "Local execution tailored to use cases",
        link: "Explore Green Edge",
      },
      {
        name: "Smart-UP",
        benefit: "Support ideas, projects and entrepreneurial initiatives.",
        key1: "Value proposition and business model framing",
        key2: "Mobilising experts, mentors and partners",
        link: "Explore Smart-UP",
      },
      {
        name: "AST — Tech Survival Agents",
        benefit: "Help people and organisations adopt technologies in their daily work.",
        key1: "Human accompaniment of technology adoption",
        key2: "Awareness, diagnostics and workflow continuity",
        link: "Explore AST",
      },
    ],
  },
  pages: {
    home: {
      storiesLabel: "Three stories, one vision",
      storiesTitle: "Pathways connecting universes without conflating them",
      storiesIntro:
        "OXTONIA offers multiple entry points. Each user activates the services needed for their own project, with no mandatory funnel.",
      stories: [
        {
          actor: "I represent an organisation",
          title: "An organisation wants to integrate AI",
          text: "It identifies a solution on AI Solutions Marketplace. An SOS EXPERT team helps evaluate integration. AST accompanies end users. AI Education & Training delivers the needed training. New needs can feed back into AI Model Factory or a research collaboration.",
        },
        {
          actor: "I am a researcher",
          title: "A researcher wants to valorise her work",
          text: "She runs experiments in AI Model Factory, organises collaborations through Scientific Research Platform, documents her results, and chooses whether to share a contribution, train others or join an SOS EXPERT mission — according to her rights and preferences.",
        },
        {
          actor: "I am leading a project",
          title: "A project lead wants to accelerate",
          text: "He structures his idea with Smart-UP, gathers community feedback, mobilises talent via SOS EXPERT, draws on appropriate scientific resources, organises services and can, once a solution matures, choose commercial distribution.",
        },
      ],
      valueLabel: "Our difference",
      valueTitle: "One ambition, four forms of value",
      values: [
        {
          name: "Scientific",
          text: "Documented methods, inspectable results, collaborations and learning.",
        },
        {
          name: "Human",
          text: "Recognised skills, mentoring, talent mobilisation and knowledge transfer.",
        },
        {
          name: "Technological",
          text: "Integrable solutions, guided workflows, cooperation interfaces and useful AI.",
        },
        {
          name: "Economic & societal",
          text: "Mission opportunities, entrepreneurship, product creation and adoption support.",
        },
      ],
    },
    aiModelFactory: {
      metaTitle: "AI Model Factory — Six Scientific AI Labs | OXTONIA",
      metaDescription:
        "At the scientific core of OXTONIA: six Scientific AI Labs, the Common Intelligence Engine and three access modes (NoCode, LowCode, Code).",
      label: "Pillar 1 · AI Model Factory",
      title: "AI science, from the first dataset to the reproducible method",
      intro:
        "At the scientific heart of OXTONIA, AI Model Factory brings together six experimental environments covering multiple paradigms: learning, reasoning, language, hybrid methods, optimization and decision.",
      imageAlt: "Conceptual layout of the six OXTONIA Scientific AI Labs",
      connectedLabel: "OXTONIA Complementarities",
      connectedTitle: "Optional bridges that respect contributor rights",
      connectedIntro:
        "Research resources can support other pillars subject to qualification and explicit permissions, without imposing a single mandatory path.",
      contactTitle: "Connect around AI Model Factory",
      contactSubtitle:
        "Request early access or share a scientific experimentation need.",
    },
    sosExpert: {
      metaTitle: "SOS EXPERT / AI Federation — Expertise Recognition | OXTONIA",
      metaDescription:
        "Generalist platform for recognising, mobilising and valuing expertise (Mat/Satin/Lacquered badges, grades G1–G9, 3 steps).",
      label: "Pillar 2 · SOS EXPERT",
      title: "SOS EXPERT: competence becomes a mobilisable force",
      intro:
        "A federation open to scientific, technological, industrial and professional talent — with a specialised branch for AI, DATA and automation (provisional name AI Federation / AIFedExpert).",
      imageAlt: "SOS EXPERT diagram — Proof, Recognition, Mobilisation, Mission",
      statusesLabel: "Reading rule · V0.1",
      statusesTitle: "Three statuses not to be confused",
      statuses: [
        {
          code: "TARGET",
          text: "Mature target experience and capabilities across the four portals and twenty functional domains D01–D20.",
        },
        {
          code: "DECLARED EXISTING",
          text: "Generic MEAN Stack core and AI models reported by the project sponsor as designed or partially integrated, pending module-by-module audit.",
        },
        {
          code: "OPEN",
          text: "Method choices, final AI branch naming, progression thresholds, governance and interoperability options to arbitrate.",
        },
      ],
      contactTitle: "Join or mobilise SOS EXPERT",
      contactSubtitle:
        "Register your interest as an expert, researcher, organisation or partner.",
    },
    marketplace: {
      metaTitle: "AI Solutions Marketplace — Solution Distribution | OXTONIA",
      metaDescription:
        "From scientific resources to solutions accessible to organisations: online SaaS usage or custom integration assisted by SOS EXPERT.",
      label: "Pillar 3 · AI Solutions Marketplace",
      title: "From scientific resources to solutions accessible to organisations",
      intro:
        "The OXTONIA marketplace is the place to discover, distribute and valorise intelligent solutions: applications, domain tools, services and components qualified for their intended use.",
      imageAlt: "OXTONIA AI Solutions Marketplace",
      modesLabel: "Delivery modes",
      modesTitle: "Two ways to adopt a solution",
      modes: [
        {
          title: "Online usage · SaaS",
          text: "Access an AI product or service in a managed environment under the offered delivery model.",
        },
        {
          title: "Custom integration",
          text: "Identify a solution and mobilise SOS EXPERT specialists for configuration, integration, training and support.",
        },
      ],
      bridgeLabel: "Connecting research to practice",
      bridgeTitle: "Chosen continuity, never automatic",
      bridgeIntro:
        "AI Model Factory helps design and qualify methods. AI Solutions Marketplace organises distribution for real-world uses. SOS EXPERT mobilises competent people when deployment requires expertise and human intervention.",
      bridgeCards: [
        {
          title: "Science vs. product distinction",
          text: "A scientific component may contribute to a solution without being a full product. A journal publication does not automatically become a commercial offering.",
        },
        {
          title: "Required verifications",
          text: "Turning a method or prototype into an operational application requires verifying quality, security, rights and support conditions.",
        },
        {
          title: "Sovereignty and licensing",
          text: "Depositing a resource in a scientific workspace does not grant a blanket right to sell it: licences, IP ownership and permissions remain explicit.",
        },
      ],
      diffQuote:
        "Our difference: pairing the quality of intelligent resources with the human capacity to adopt and sustain them.",
      contactTitle: "Discuss Marketplace access",
      contactSubtitle:
        "Share your integration needs or your interest in distributing qualified solutions.",
    },
    research: {
      metaTitle: "Scientific Research Platform — Research & Publications | OXTONIA",
      metaDescription:
        "Project structuring, research team building, publications, academic collaborations and industry partnerships.",
      label: "Pillar 4 · Scientific Research Platform",
      title: "Giving knowledge a space to advance",
      intro:
        "This universe supports scientific activity: project structuring, research team building, publications and intellectual outputs, collaborations, academic events and organisational partnerships.",
      imageAlt: "OXTONIA Scientific Research Platform",
      pillarsLabel: "Envisaged capabilities",
      pillarsTitle: "Supporting scientific production while respecting authorship",
      pillarsIntro:
        "It brings researchers, institutions and industry partners together while preserving attribution (CRediT taxonomy), provenance (W3C PROV-O) and distribution terms.",
      pillars: [
        {
          title: "Dedicated research spaces",
          text: "Spaces devoted to research projects, laboratories, teams and outputs.",
        },
        {
          title: "Contribution valorisation",
          text: "Highlighting publications, creations and scientific contributions without conflating authorship with legal ownership.",
        },
        {
          title: "Collaborations and funding",
          text: "Organising collaborations, peer review, calls for projects and relevant funding opportunities.",
        },
      ],
      caveat:
        "Document-assistance tools never replace peer review or the decisions of editorial and scientific leads.",
      heritageLabel: "Illustrated scientific heritage (Annex C)",
      heritageTitle: "Example attributable publications cited in the monograph",
      heritageIntro:
        "These four works associated with Prof. Abdellah Azmani's team illustrate methodological directions studied. Their inclusion does not mean a corresponding implementation is integrated or commercialised on the platform.",
      publications: [
        {
          ref: "[16]",
          title:
            "Specification-Driven Synthetic Tabular Data Generation for System Validation and Management Decision Support",
          authors: "Boukhryss, M. S., Lechhab Ouadrassi, N., Azmani, A., & Jebari Hassani, K.",
          venue: "Journal of System and Management Sciences, 16(1), 37–55 (2026)",
          scope: "Specification- and constraint-driven synthetic tabular data generation (Data Lab).",
        },
        {
          ref: "[35]",
          title:
            "Symbiotic Combination of a Bayesian Network and Fuzzy Logic to Quantify the QoS in a VANET: Application in Logistic 4.0",
          authors: "Khalfaoui, H., Azmani, A., Farchane, A., & Safi, S.",
          venue: "Computers, 12(2), Article 40 (2023)",
          scope: "Explicit combination of Bayesian network and fuzzy logic for QoS under uncertainty.",
        },
        {
          ref: "[36]",
          title:
            "Using a Fuzzy-Bayesian Approach for Predictive Analysis of Delivery Delay Risk",
          authors: "El Bouhadi, O., Azmani, M., Azmani, A., & Atik el ftouh, M.",
          venue: "IJACSA, 13(7) (2022)",
          scope: "Predictive analysis of delivery delay risks and scenario interpretation.",
        },
        {
          ref: "[57]",
          title:
            "The Using Bayesian Networks and Fuzzy Logic to Predict Warehouse Planning Disruption Risks",
          authors: "Kerouich, A., Azmani, A., & Azmani, M.",
          venue: "ITEGAM-JETIA, 11(53), 112–121 (2025)",
          scope: "Linking operational risk factors with fuzzy-Bayesian reasoning.",
        },
      ],
      contactTitle: "Propose a research collaboration",
      contactSubtitle:
        "Write to us to explore a scientific partnership, publication or joint project.",
    },
    education: {
      metaTitle: "AI Education & Training — Knowledge & Skills | OXTONIA",
      metaDescription:
        "Turning knowledge into learning paths and concrete skills: guided tracks, hands-on workshops, mentoring and bridges.",
      label: "Pillar 5 · AI Education & Training",
      title: "Turning knowledge into learning paths and concrete skills",
      intro:
        "Students, educators, professionals and organisations find courses, workshops, resources, guidance and mentoring tailored to their objectives.",
      imageAlt: "OXTONIA AI Education & Training",
      offerLabel: "Envisaged offerings",
      offerTitle: "Where research meets teaching",
      offerItems: [
        {
          title: "Guided paths and practical workshops",
          text: "Guided learning tracks and hands-on workshops drawing on the six Scientific AI Labs where authorised and appropriate.",
        },
        {
          title: "Training and field mentoring",
          text: "Courses and mentoring led by teachers, researchers and experienced field practitioners.",
        },
        {
          title: "Governed assessments and credentials",
          text: "Assessments and certificates issued under rules defined by competent institutions and bodies.",
        },
        {
          title: "Bridges to projects",
          text: "Optional pathways toward real projects, outputs and expert communities, with no single mandatory route.",
        },
      ],
      principlesLabel: "Pedagogical principles (Monograph)",
      principlesTitle: "Understanding assumptions rather than passive automation",
      principles: [
        {
          title: "For students and learners",
          text: "The environment avoids presenting automated algorithm execution as mastery of scientific inquiry: learning requires understanding the question, data, assumptions and limits.",
        },
        {
          title: "For faculty and institutions",
          text: "Resources can support coursework and labs (such as comparing prediction, inference, decision and optimization) without replacing degree curricula or institutional accreditation.",
        },
      ],
      quote:
        "Knowledge does not diminish when shared: when research meets teaching, discovery becomes a resource; when experience meets mentoring, know-how becomes a transmissible legacy.",
      contactTitle: "Connect around AI Education & Training",
      contactSubtitle:
        "Reach out as a student, educator, institution or practitioner.",
    },
    edge: {
      metaTitle: "Green Edge Tiny Engine — Edge & Constrained Computing | OXTONIA",
      metaDescription:
        "Bring intelligence to Edge systems and constrained computing environments: embedded resources, energy limits and local execution.",
      label: "Pillar 6 · Green Edge Tiny Engine",
      title: "Bringing intelligence closer to field needs and hardware constraints",
      intro:
        "Green Edge Tiny Engine focuses on Edge environments and constrained computing devices: embedded resources, power constraints, hardware compatibility and local execution tailored to each use case.",
      imageAlt: "OXTONIA Green Edge Tiny Engine",
      relationLabel: "Link with Lab 6",
      relationTitle: "Complementarity between scientific methods and Edge hardware",
      relationIntro:
        "This pillar complements the Deployment & Frugal AI Lab in AI Model Factory while retaining its own hardware and deployment focus.",
      relationCards: [
        {
          title: "Deployment & Frugal AI Lab (Pillar 1)",
          text: "Develops and evaluates scientific adaptation, compression (pruning, quantisation, distillation) and frugality methods, including non-neural approaches.",
        },
        {
          title: "Green Edge Tiny Engine (Pillar 6)",
          text: "Addresses physical devices, peripheral execution environments and practical deployment needs at the Edge.",
        },
      ],
      rigorLabel: "Measurement discipline (Monograph Ch. II.6)",
      rigorTitle: "Measure rather than label upfront",
      rigorItems: [
        {
          title: "TinyML vs. broader Edge AI",
          text: "TinyML targets severely constrained devices (such as certain microcontrollers), distinct from broader Edge AI which may rely on relatively capable processors and accelerators.",
        },
        {
          title: "Joint target-hardware measurement",
          text: "Evaluation jointly measures accuracy, latency, memory, stability and energy draw on target hardware, comparing before and after adaptation.",
        },
        {
          title: "Exportable artefact vs. qualified component",
          text: "A technically exportable model is not a qualified operational component until validated under load on the target device.",
        },
        {
          title: "Public scope",
          text: "Internal experimental setups, unpublished test results and proprietary hardware design choices are not disclosed in public documentation.",
        },
      ],
      contactTitle: "Discuss Green Edge Tiny Engine",
      contactSubtitle:
        "Share your embedded environment constraints or Edge deployment goals.",
    },
    smartUp: {
      metaTitle: "Smart-UP — Ideas, Projects & Entrepreneurship | OXTONIA",
      metaDescription:
        "Turn intuition into a structured project: clarifying needs, value proposition, skills, business model and mobilising mentors.",
      label: "Pillar 7 · Smart-UP",
      title: "From intuition to a structured venture",
      intro:
        "Smart-UP supports idea holders and teams who want to turn an intuition into a structured project: clarifying the need, formalising the value proposition, organising skills and preparing creation and growth stages.",
      imageAlt: "OXTONIA Smart-UP",
      capabilitiesLabel: "Envisaged capabilities",
      capabilitiesTitle: "Structuring initiatives without imposing a rigid path",
      capabilities: [
        {
          title: "Idea box and calls for contribution",
          text: "Capture ideas, foster collaborative projects and gather constructive community feedback.",
        },
        {
          title: "Assisted business model & hypothesis review",
          text: "Assisted business model and business plan tools distinguishing scientific, usage and economic value while testing assumptions.",
        },
        {
          title: "Expert and mentor mobilisation",
          text: "Identify complementary talent, mentors and partners through SOS EXPERT according to project needs.",
        },
        {
          title: "Funding & partnership orientation",
          text: "Guidance toward relevant funding schemes and collaborations under applicable rules.",
        },
      ],
      networkLabel: "Possible synergies",
      networkTitle: "Innovation in motion across OXTONIA",
      networkText:
        "A project lead can structure an idea with Smart-UP, study scientific feasibility in AI Model Factory, assemble talent via SOS EXPERT and later, once a solution matures, choose distribution via AI Solutions Marketplace.",
      caveat:
        "Using AI Model Factory to examine the scientific feasibility of an idea does not, by itself, establish the commercial viability of a business.",
      contactTitle: "Share your project with Smart-UP",
      contactSubtitle:
        "Tell us about your initiative, support needs or interest in contributing as a mentor.",
    },
    ast: {
      metaTitle: "AST — Tech Survival Agents | OXTONIA",
      metaDescription:
        "Human accompaniment for technology adoption: raising awareness, diagnosing needs, training users and sustaining daily practices.",
      label: "Pillar 8 · AST",
      title: "AST — Tech Survival Agents",
      intro:
        "A technological transformation succeeds when people understand what a tool brings, know how to use it, adapt it to their constraints and remain in control. AST puts human accompaniment at the centre of that transition.",
      imageAlt: "OXTONIA AST — Tech Survival Agents",
      identityNoteTitle: "AST means people",
      identityNoteText:
        "This human accompaniment program must not be confused with software AI agents studied in the NLP & LLM Lab. AI agents can assist AST professionals, without replacing them.",
      activitiesLabel: "Close to real workflows",
      activitiesTitle: "Four field accompaniment missions",
      activities: [
        {
          title: "Raise awareness and explain",
          text: "Explain clearly both the real possibilities and the limits of emerging technologies.",
        },
        {
          title: "Diagnose concrete needs",
          text: "Help small and large organisations identify relevant uses grounded in their actual activities.",
        },
        {
          title: "Support adoption and continuity",
          text: "Guide initial steps, user training and controlled evolution of professional practices.",
        },
        {
          title: "Connect with suitable expertise",
          text: "Direct teams toward SOS EXPERT specialists or complementary solutions when justified.",
        },
      ],
      complementarityLabel: "OXTONIA complementarity",
      complementarityTitle: "Empowering people to act",
      complementarityText:
        "AST, AI Education & Training and SOS EXPERT share one goal at complementary levels: initiation, learning, expertise and field support. Program participation does not automatically guarantee employment or paid assignments.",
      contactTitle: "Connect around AST",
      contactSubtitle:
        "Contact us to learn more about human technology-adoption support or the AST program.",
    },
  },
  cta: {
    label: "Early access",
    title: "Ideas go further when they meet the right people.",
    subtitle:
      "Discover the skills, tools and communities able to grow your projects. Request early access.",
    name: "Name",
    namePh: "Your name",
    email: "Email",
    emailPh: "you@example.com",
    profile: "Profile",
    profilePh: "Select your profile",
    profiles: {
      student: "Student / Doctoral candidate",
      researcher: "Researcher / Faculty",
      engineer: "Engineer / Expert",
      organization: "Enterprise / Organisation",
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
    platformsTitle: "The eight universes",
    legalTitle: "Status and notice",
    legalText:
      "Vision of the mature ecosystem and reference scientific framework (November 2026) — distinct from a verified inventory of production services.",
    rights: "© 2026 OXTONIA",
    status: "Working edition, November 2026",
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
