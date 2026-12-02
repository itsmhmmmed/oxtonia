# Plan de refactorisation OXTONIA AI Model Factory

## Contexte

Le projet actuel est une page unique de 15 sections qui doit être transformée en 8 pages séparées avec plus d'images et d'animations, selon le feedback: "C'est intéressant mais ça manque d'image et d'animation. Plus, chacun des 8 axes doit donner lieu à sa propre page."

## Architecture cible

```
src/routes/
├── index.tsx              # Page d'accueil (Hero, Problem, Concept, Modes, Video, Traceability, Audience, Contact)
├── ai-model-factory.tsx   # Laboratoire IA (Labs, Science, Ethics, Sovereignty, Ecosystem)
├── sos-expert.tsx         # SOS EXPERT (Badge, Portals, Engines)
├── marketplace.tsx        # AI Solutions Marketplace
├── research.tsx           # Scientific Research Platform
├── education.tsx          # AI Education & Training
├── edge.tsx              # Green Edge Tiny Engine
├── smart-up.tsx           # Smart-UP
└── ast.tsx               # AST - Agents de Survie Technologique
```

## Phase 1 : Infrastructure des images

### 1.1 Structure des fichiers
Créer le dossier `public/images/` et ajouter :
- `hero-illustration.svg` - Illustration principale (source: undraw.co)
- `ai-model-factory.png` - Photo des Labs
- `sos-expert.png` - Interface SOS EXPERT
- `marketplace.png` - Marketplace
- `research.png` - Plateforme recherche
- `education.png` - Education
- `edge-tiny.png` - Edge/TinyML
- `smart-up.png` - Smart-UP
- `ast.png` - AST

### 1.2 Sources d'images
- **Undraw.co** : Illustrations SVG personnalisables
- **Picsum.photos** : Photos placeholder pour le prototype

## Phase 2 : Page d'accueil améliorée (/)

### 2.1 Nouveaux éléments visuels
- **Fond d'écran animé** avec gradient sombre
- **Hero amélioré** avec image d'arrière-plan et animation améliorée
- **Sections avec images** pour Problem, Concept, Modes
- **Cartes cliquables** vers les 8 plateformes

### 2.2 Contenu réorganisé
Conserver: Hero, Problem, Concept, Modes, Video, Traceability, Audience, Contact, MaturityNote
Déplacer: Labs → `/ai-model-factory`, Science → `/ai-model-factory`, Ethics → `/sos-expert`, Sovereignty → `/sos-expert`, Ecosystem → `/ai-model-factory`, SosExpert → `/sos-expert`

## Phase 3 : Création des 8 pages dédiées

### 3.1 Page 2 : AI Model Factory (`/ai-model-factory`)
- Title: "Laboratoire IA - Six Labs spécialisés"
- Contenu: Labs détaillés, Science, Ecosystem (section spécifique)
- Image: Photo des Labs

### 3.2 Page 3 : SOS EXPERT (`/sos-expert`)
- Title: "SOS EXPERT - Reconnaissance des compétences"
- Contenu: SosExpert + Ethics + Sovereignty
- Image: Interface SOS EXPERT

### 3.3 Page 4 : Marketplace (`/marketplace`)
- Title: "AI Solutions Marketplace"
- Contenu: Catalogue de solutions, intégration SOS EXPERT
- Image: Interface Marketplace

### 3.4 Page 5 : Research (`/research`)
- Title: "Scientific Research Platform"
- Contenu: Gestion de projets, publications, collaborations
- Image: Plateforme recherche

### 3.5 Page 6 : Education (`/education`)
- Title: "AI Education & Training"
- Contenu: Formations, ateliers, mentors
- Image: Sessions de formation

### 3.6 Page 7 : Edge (`/edge`)
- Title: "Green Edge Tiny Engine"
- Contenu: TinyML, exécution Edge, optimisation
- Image: Équipements Edge

### 3.7 Page 8 : Smart-UP (`/smart-up`)
- Title: "Smart-UP"
- Contenu: Accompagnement projets entrepreneurs
- Image: Présentation projet

### 3.8 Page 9 : AST (`/ast`)
- Title: "AST - Agents de Survie Technologique"
- Contenu: Accompagnement adoption tech
- Image: Formation technologique

## Phase 4 : Mise à jour de la navigation

### 4.1 Navbar mis à jour
- Ajouter navigation vers les 8 pages
- Maintenir anciennes ancres pour sections existantes
- Animation au survol

### 4.2 Footer mis à jour
- Liens vers les 8 plateformes
- Mentions légales

## Phase 5 : Animations et micro-interactions

### 5.1 Animations CSS (Tailwind)
```css
@layer utilities {
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .animate-fade-in-up {
    animation: fadeInUp 0.4s ease-out;
  }
}
```

### 5.2 Micro-interactions
- Hover sur les cartes des plateformes
- Animation des badges SOS EXPERT
- Transitions pour les onglets Modes

## Fichiers critiques à modifier

- `src/routes/index.tsx` - Page d'accueil principale
- `src/routes/ai-model-factory.tsx` - Nouveau fichier
- `src/routes/sos-expert.tsx` - Nouveau fichier
- `src/routes/marketplace.tsx` - Nouveau fichier
- `src/routes/research.tsx` - Nouveau fichier
- `src/routes/education.tsx` - Nouveau fichier
- `src/routes/edge.tsx` - Nouveau fichier
- `src/routes/smart-up.tsx` - Nouveau fichier
- `src/routes/ast.tsx` - Nouveau fichier
- `src/components/landing/Navbar.tsx` - Mise à jour navigation
- `src/components/landing/Sections.tsx` - Section aperçu ecosystem
- `src/lib/i18n.ts` - Ajout textes nouvelles pages

## Vérification

- [ ] Toutes les pages s'affichent correctement
- [ ] Navigation entre les pages
- [ ] Animations fonctionnent (mobile/desktop)
- [ ] Images chargées
- [ ] Responsive mobile
- [ ] Accessibilité (ARIA labels)