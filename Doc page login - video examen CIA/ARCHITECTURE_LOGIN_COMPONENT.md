# Architecture du Composant Vidéos CIA (`LoginView`) - E-audit

## 📋 Vue d'Ensemble

Le composant `LoginView` (implémenté dans l'application principale sous `CiaLoginView.tsx`) a évolué en un **portail vidéo dédié à la formation Examen CIA** sans formulaire de connexion. Il associe :
- un **fond d'écran vidéo animé plein écran** (`fond-ecran`),
- un **panneau principal large** affichant la **vidéo de formation** sur toute la largeur horizontale de la bande sombre (`video-formation`),
- un **second panneau latéral étroit au style identique** affichant le **sommaire interactif du cours intégral de la section CIA** (`A1`–`A15` + `Sec. D`, alimenté par `EXAMEN_CIA_DATA`).

---

## 🎯 Structure Visuelle & Évolution Récente

### Interface à Deux Panneaux (Sans Authentification)
- **Alignement et gabarit** :
  - Conteneur agrandi (largeur portée à `max-w-[1440px]`), décalé vers la gauche (`lg:items-start` avec marges maîtrisées) et rehaussé de **50 %** (`lg:h-[540px]`).
- **En-tête et pied de page compacts (-50 %)** :
  - Hauteur réduite de moitié sur les deux panneaux.
  - Titre compact sur **une seule ligne** : `E-audit · Automatisez vos activités d'audit, risques et contrôles` accompagné du logo animé `LogoShootingStar`.
- **Panneau 1 (Gauche — Lecteur Vidéo Pleine Largeur)** :
  - La vidéo de formation occupe intégralement toute la bande horizontale sombre (`object-cover w-full h-full`, sans bordures internes ni formulaire).
  - Contrôles superposés en pied de lecteur : Play/Pause, barre de progression cliquable (`time / duration`), Son (`muted`/`unmuted`), bouton Plein écran, et bouton `Suivante` (affiché automatiquement dès que plusieurs vidéos de formation sont configurées).
- **Panneau 2 (Droite — Sommaire des Vidéos & Cours CIA)** :
  - Panneau étroit (`lg:w-[340px] xl:w-[365px]`) reprenant exactement le même habillage visuel (header et footer compacts bordeaux `#6B1102`, corps sombre `#111113`).
  - Champ de recherche filtrant en temps réel les chapitres et fiches CIA.
  - Accordéon interactif du cours intégral `EXAMEN_CIA_DATA` (`80 fiches`, `25 QCM`, `16 thèmes`), permettant de cliquer un chapitre ou une fiche pour positionner la lecture vidéo et afficher la fiche sélectionnée.

---

## 🏗️ Structure du Dossier Exporté

```text
Doc page login - video examen CIA/
├── LoginView.tsx                       # Composant principal mis à jour (configuration 1 vidéo fond + 1 vidéo formation)
├── LogoShootingStar.tsx                # Logo animé avec orbite .eaudit-comet-orbit
├── api.ts                              # Client d'authentification conservé pour compatibilité
├── types.ts                            # Types ClientUser conservés pour compatibilité des props optionnelles
├── ARCHITECTURE_LOGIN_COMPONENT.md     # Ce mémo d'architecture
└── assets/
    └── login-videos/
        ├── fond-ecran/
        │   └── businessman-with-laptop-smiling-at-camera-in-offic-2022-08-04-13-11-20-utc.mp4
        └── video-formation/
            └── logiciel_preparation_examen_cia_normes_iia.mp4
```

> **Note sur les vidéos incluses dans ce dossier** : Conformément au format léger d'export/intégration, ce dossier embarque **1 vidéo de fond d'écran** (`assets/login-videos/fond-ecran/`) et **1 vidéo de formation** (`assets/login-videos/video-formation/`). Les tableaux `FOND_ECRAN_VIDEOS` et `TRAINING_FORMATION_VIDEOS` de `LoginView.tsx` sont pré-configurés sur ces 2 fichiers uniques avec lecture en boucle (`loop`).

---

## 🎥 Configuration Vidéo dans `LoginView.tsx`

### 1. Vidéo de Fond d'Écran (`FOND_ECRAN_VIDEOS`)

```typescript
const FOND_ECRAN_VIDEOS = [
  '/assets/login-videos/fond-ecran/businessman-with-laptop-smiling-at-camera-in-offic-2022-08-04-13-11-20-utc.mp4',
];
```

- Lecture automatique silencieuse (`autoPlay`, `muted`, `playsInline`, `loop={shuffledBgVideos.length === 1}`).
- Déclenchement explicite de `play()` sur `onLoadedData` et `onCanPlay` avec encodage H.264 720p `+faststart` pour démarrage immédiat sans image statique de masque.
- Si plusieurs vidéos sont ajoutées dans le tableau, un mélange aléatoire (`shufflePlaylist`) les enchaîne via `onEnded`.

### 2. Vidéo de Formation (`TRAINING_FORMATION_VIDEOS`)

```typescript
const TRAINING_FORMATION_VIDEOS: TrainingVideoItem[] = [
  {
    id: 'preparation-cia-iia',
    title: 'Logiciel de préparation à l’examen CIA — Normes IIA',
    shortLabel: 'Cours intégral CIA',
    durationLabel: '03:32',
    durationSec: 212,
    src: '/assets/login-videos/video-formation/logiciel_preparation_examen_cia_normes_iia.mp4',
  },
];
```

- Lorsque le tableau ne contient qu'une seule vidéo, `loop={TRAINING_FORMATION_VIDEOS.length === 1}` maintient la lecture en boucle continue et le bouton `Suivante` est automatiquement masqué.
- Pour ajouter d'autres vidéos dans le projet cible, copiez les `.mp4` dans `public/assets/login-videos/fond-ecran/` et `public/assets/login-videos/video-formation/` puis ajoutez leurs chemins dans les deux tableaux.

---

## 🔌 Props & Intégration dans l'Application

### Signature TypeScript (`LoginViewProps`)

```typescript
export interface LoginViewProps {
  onAuthenticated?: (user: ClientUser, goToAdmin?: boolean) => void;
  isModal?: boolean;
  currentUser?: ClientUser | null;
  onCloseModal?: () => void;
}
```

Toutes les props liées à l'authentification sont désormais **optionnelles** pour préserver la compatibilité ascendante avec les appels existants tout en permettant l'ouverture directe sans connexion :

```tsx
import LoginView from './components/LoginView';

function ExamenCiaVideoSection({ isModal, onClose }: { isModal?: boolean; onClose?: () => void }) {
  return <LoginView isModal={isModal} onCloseModal={onClose} />;
}
```

### Dépendances & Ressources Requises dans le Projet Cible
- **Composants & Données internes** :
  - `EXAMEN_CIA_DATA`, `getExamenCiaRubriqueLabel` (`src/data/examenCiaData.ts`)
  - `PageNavigationTabs` (`src/components/PageNavigationTabs.tsx`)
  - `ToolsMenuButton` (`src/components/ToolsMenuButton.tsx`)
  - `LogoShootingStar` (`./LogoShootingStar`)
- **Packages NPM** : `react` (`^19.1.0`), `lucide-react` (`^0.577.0`)
- **Assets publics** : copier le contenu de `assets/login-videos/` vers `public/assets/login-videos/` (plus `/logo.png` pour `LogoShootingStar`).
- **CSS** : utiliser des surfaces sombres explicites (`#111113`, `#141417`, `#18181C`) et du texte clair (`#FAFAFA`) pour éviter toute inversion de contraste sous `.theme-dark` / `.theme-light-overlay`, et conserver `@keyframes eaudit-comet-orbit` dans `index.css`.

---

**Fin du Mémo Architecture**
