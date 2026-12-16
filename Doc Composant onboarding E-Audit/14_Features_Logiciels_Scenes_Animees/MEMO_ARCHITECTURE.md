# Mémo Architecture — 14 · Page Composant Features Logiciels & Scènes Animées

## 1. Rôle fonctionnel dans le projet E-audit
Ce module fournit la **fenêtre modale carrousel plein écran « Fonctionnalités & Avantages »** dédiée aux **6 logiciels de la Suite E-audit** (*E-audit Pro*, *E-Contrôle / E-Surveillance Permanente*, *E-Cartographie*, *E-CIA Exam*, *E-Audit Plan / Manager*, *E-Audit Révision*).

Chaque logiciel dispose d’un parcours coulissant (**6 fonctionnalités** pour les logiciels de mission/contrôle, et **20 fiches dédiées** pour *E-CIA Exam* — sans aucune consolidation, 1 fiche dédiée par fonctionnalité CIA — soit **50 slides au total**) structuré en 2 volets :
- **Panneau gauche — Scène animée multi-icônes (`DynamicFeatureOrbitVisual`)** :
  - Médaillon central lumineux portant une icône sémantique dédiée (`OrbitIconKind`, 30 icônes disponibles), valeur clé et sous-titre ;
  - Deux orbes satellites flottantes portant chacune une icône secondaire (`satelliteIcons: [gauche, droite]`) ;
  - Anneau externe rotatif avec traceur lumineux (`eaudit-comet-orbit`), anneau contre-rotatif (`eaudit-comet-orbit-reverse`) et courbe équatoriale ;
  - **Compatibilité dynamique avec le thème actif (`themeDef.vars`)** : le fond de la scène, les particules, les anneaux orbitaux, la courbe équatoriale SVG, les icônes satellites/centrales, le bouton Lecture/Pause et les cartes nœuds s’adaptent automatiquement aux 11 thèmes clairs et sombres de `ThemeContext` (*Normal*, *Bordeaux*, *Clair*, *Claire*, *Gris clair*, *Gris moyen*, *Marron*, *Sombre*, *Gris foncé*, *Noir*, *Noir foncé*) ;
  - Bouton **Lecture / Pause** (`.eaudit-orbit-paused`) + **3 cartes nœuds** sous l’orbite (cliquables sur le slide #1 pour sauter directement vers les fonctionnalités #2, #3, #4) ;
  - Pour **E-CIA Exam**, chaque fiche dispose d’un bouton d’**accès direct contextuel en 1 clic** vers sa vue dédiée (Cours & QCM FR, Modélisations 3D, Audio E-learning, Mode Dynamique n8n, Vidéos Page Login, Mind Maps A–D, Diagnostic 30 Q, Smart Quiz Builder, ReadySCORE /750, Tuteur IA Newt™, Flashcards SM-2, Carnet d’erreurs, Study Planner, Examen Blanc 125 Q, Révision pré-soumission, Dashboard CIA, Toolbox & Chrono, Paramètres Switchs, Mes Notes).
- **Panneau droit — Vue Exécutive, Visualisations & Guides (`renderExecutiveVisuals`)** :
  - Intègre directement les **métriques KPI + Positionnement dans la suite** (slide #1), les **graphiques Recharts Donut**, **matrices de criticité / suivi**, **pipelines Workflow en 4 étapes** et **aperçus réels de livrables** (avec boutons *Agrandir*, *Ouvrir Dashboard CIA* / *Ouvrir Mes Notes* et *Tester dans l’Atelier*) ;
  - Suivis des sections **Caractéristiques techniques**, **Avantages & gains opérationnels** et **Repères d’utilisation & impact terrain**.
- **Navigation coulissante & Navigation globale intégrées** :
  - Barre de progression segmentée en haut (clic direct sur chaque étape) ;
  - Trois menus dans le header : **`Navigation`** (`PageNavigationTabs`, avec `onNavigate={onClose}` pour accéder à toutes les pages principales de l’application tout en fermant la modale), **`Logiciel : ...`** (basculer entre les 6 logiciels sans fermer la modale) et **`Menu fonctionnalités (X/Y)`** (défilable sur `max-h-[70vh]`) ;
  - Raccourcis clavier (`ArrowLeft`, `ArrowRight`, `Escape`) et boutons **Précédent / Suivant** + **Plein écran / Mode normal**.

---

## 2. Inventaire exact des fichiers du dossier

| Fichier | Origine dans le projet | Rôle |
|---|---|---|
| `SoftwareFeaturesModal.tsx` | `src/components/SoftwareFeaturesModal.tsx` | Modale split-screen complète (`z-[70]`), scène cosmique multi-icônes, menu `Navigation` global (`PageNavigationTabs`), menus coulissants, lanceurs directs CIA, plein écran et panneau Vue Exécutive |
| `softwareFeaturesData.ts` | `src/data/softwareFeaturesData.ts` | Référentiel des **50 slides** (5 logiciels × 6 slides + E-CIA Exam × 20 fiches dédiées sans consolidation), types `OrbitIconKind`, `OrbitThemeTone`, `SoftwareFeatureSlide`, `getSoftwareFeatureShowcase()` |
| `featuresOrbitAnimations.css` | Extrait de `src/index.css` | Keyframes GPU (`eaudit-comet-orbit`, `eaudit-comet-orbit-reverse`, `eaudit-float-soft`), `.eaudit-orbit-paused` et règle `prefers-reduced-motion` |
| `MEMO_ARCHITECTURE.md` | Documentation d’intégration | Guide technique complet pour l’agent de code chargé de l’intégration |

---

## 3. Contrats TypeScript & Props (`SoftwareFeaturesModal.tsx`)

```ts
export interface SoftwareFeaturesModalProps {
  isOpen: boolean;
  onClose: () => void;
  software: SuiteSoftware;              // Issu de SUITE_SOFTWARES (suiteData.ts)
  initialSlideIndex?: number;           // Index initial 0..5 (défaut : 0)
  onSelectSoftware?: (id: SoftwareId) => void; // Active le sélecteur "Logiciel : ..." en header
  onOpenLightbox: (asset: LightboxAsset) => void; // Pour agrandir l'image d'un livrable réel
  onOpenAtelier: () => void;            // Redirige vers l'Atelier Pratique / Chat d'exécution
}
```

### Structure d’un bloc `orbit` dans `softwareFeaturesData.ts`
```ts
orbit?: {
  sectionKicker: string;
  headline: string;
  centerLabel: string;
  centerSub: string;
  ringItems: { code: string; label: string; detail: string }[];
  iconType: OrbitIconKind;                    // Icône blanche centrale (30 valeurs possibles)
  satelliteIcons?: [OrbitIconKind, OrbitIconKind]; // Icônes des 2 orbes satellites gauche/droite
  accentTone?: OrbitThemeTone;                // 'sky' | 'pink' | 'emerald' | 'amber' | 'violet' | 'crimson'
};
```

> **Note importante sur les visualisations :** sur les **50 slides actuels**, `orbit` est toujours renseigné pour piloter la scène animée de gauche, tandis que `kpis`, `donut`, `matrix`, `workflow` ou `deliverable` (selon `visualType`) alimentent automatiquement `renderExecutiveVisuals()` dans le panneau droit. Les **20 fiches dédiées** de **E-CIA Exam** couvrent sans aucune consolidation : Vue d’ensemble, Cours FR & QCM, Triple Modélisation (SVG/3D/Paper), E-learning Audio HD & Scripts, Mode Dynamique API n8n, Espace Vidéos Page Login, Mind Maps A–D, Diagnostic 30 Q, Smart Quiz Builder, Indice ReadySCORE /750, Tuteur IA Newt™, Flashcards SM-2, Carnet d’erreurs (Purge 2/2), Study Planner J-XX, Examen Blanc 125 Q (Flag & Strikeout), Écran de révision pré-soumission, Dashboard CIA & Stats descriptives, Toolbox & Chrono, Paramètres des switchs (YouTube épuré) et Mes Notes.

---

## 4. Guide d’intégration pas à pas pour l’agent de code

### Étape 1 — Dépendances et CSS obligatoires
1. Vérifier la présence des packages npm dans le projet cible :
   - `lucide-react` (icônes vectorielles des scènes animées)
   - `recharts` (`PieChart`, `Pie`, `Cell`, `ResponsiveContainer`, `Tooltip` pour les vues `donut-breakdown`)
2. Copier le contenu de **`featuresOrbitAnimations.css`** dans la feuille CSS globale du projet cible (`src/index.css` ou équivalent). Sans ces keyframes, les anneaux externes et les orbes satellites resteront immobiles.
3. Si le projet utilise un thème clair par surcharge CSS (`.theme-light-overlay`), conserver cette classe sur le conteneur racine de `SoftwareFeaturesModal` (déjà prévue sur `!isDark`).

### Étape 2 — Copier et ajuster les imports relatifs
Placer :
- `SoftwareFeaturesModal.tsx` → `src/components/SoftwareFeaturesModal.tsx`
- `softwareFeaturesData.ts` → `src/data/softwareFeaturesData.ts`

Vérifier les imports internes de `SoftwareFeaturesModal.tsx` selon l’arborescence du projet cible :
```ts
import { useAppNavigation } from '../contexts/AppNavigationContext';
import { useScreenRecorder } from '../contexts/ScreenRecorderContext';
import { useTheme } from '../contexts/ThemeContext';
import { getSoftwareFeatureShowcase, ... } from '../data/softwareFeaturesData';
import { SoftwareId, SUITE_SOFTWARES, SuiteSoftware } from '../data/suiteData';
import { PageNavigationTabs } from './PageNavigationTabs';
import type { LightboxAsset } from './ScreenshotViewerModal';
```

### Étape 3 — Brancher le bouton « Fonctionnalités » dans vos écrans logiciels
Le composant a été conçu pour être déclenché depuis n’importe quelle page ou carte logiciel (*Page Hero*, *Accueil & Sommaire*, *Fiche détaillée logiciel*). Exemple d’intégration minimale :

```tsx
const [featuresSoftwareId, setFeaturesSoftwareId] = useState<SoftwareId | null>(null);
const activeFeatureSoftware = featuresSoftwareId
  ? SUITE_SOFTWARES.find((s) => s.id === featuresSoftwareId) ?? SUITE_SOFTWARES[0]
  : null;

// 1. Bouton déclencheur sur une carte ou page logiciel
<button
  type="button"
  onClick={() => setFeaturesSoftwareId(software.id)}
  className="inline-flex items-center gap-2 rounded-lg bg-[#ec4899] px-4 py-2 text-xs font-bold text-white"
>
  <Layers className="h-3.5 w-3.5" />
  <span>Fonctionnalités</span>
</button>

// 2. Montage de la modale plein écran (z-[70])
{activeFeatureSoftware && (
  <SoftwareFeaturesModal
    isOpen={true}
    onClose={() => setFeaturesSoftwareId(null)}
    software={activeFeatureSoftware}
    onSelectSoftware={(id) => setFeaturesSoftwareId(id)}
    onOpenLightbox={(asset) => openLightbox(asset)}
    onOpenAtelier={() => {
      setFeaturesSoftwareId(null);
      navigateToAtelier();
    }}
  />
)}
```

### Étape 4 — Pièges critiques à éviter lors de l’intégration
1. **Conflit clavier avec un overlay parent** : Si `SoftwareFeaturesModal` est monté à l’intérieur d’une autre modale/overlay (ex. `PageHeroOverlay`), **ajouter impérativement** la garde `if (featuresSoftwareId) return;` dans le `useEffect` `keydown` du parent afin d’éviter que `ArrowLeft`, `ArrowRight` ou `Escape` ne ferment ou ne fassent défiler le parent en arrière-plan.
2. **Plein écran sans débordement horizontal** : Le conteneur racine utilise `h-dvh w-screen max-w-full overflow-hidden` et la grille centrale `lg:grid-cols-[minmax(0,1.06fr)_minmax(0,0.94fr)]`. Ne pas retirer `min-w-0` sur les colonnes Flex/Grid ni placer `SoftwareFeaturesModal` dans un parent ayant un `transform` CSS (qui casserait `fixed inset-0`).
3. **Ne jamais forcer `document.exitFullscreen()` au montage fermé** : Si vous montez `<SoftwareFeaturesModal isOpen={featuresOpen} ... />` de manière persistante avec `isOpen={false}`, ne pas exécuter d’appel `exitFullscreen` tant que `wasOpenRef.current` n’est pas `true` (déjà sécurisé dans cette version).
4. **Exclusion `tsconfig.json`** : Veiller à ce que le dossier `Doc Composant onboarding E-Audit/` reste exclu de la compilation TypeScript du projet principal pour éviter toute duplication de modules.

---

## 5. Adaptation si le projet cible n’utilise pas `ThemeContext` / `ScreenRecorderContext`

Si vous intégrez ce module dans une application sans `ThemeContext` ni `ScreenRecorderContext` :

### Remplacement minimal de `useTheme()`
Remplacer :
```ts
const { polarity } = useTheme();
const isDark = polarity === 'dark';
```
par une prop optionnelle `theme?: 'dark' | 'light'` (défaut `'dark'`) ou la lecture de votre propre store/classe `.dark`.

### Remplacement minimal de `useScreenRecorder()` (Plein écran autonome)
Remplacer la déstructuration `useScreenRecorder()` par un état local + API native `requestFullscreen()` :
```ts
const [isFullscreen, setIsFullscreen] = useState(false);

const toggleFullscreenManual = () => {
  setIsFullscreen((prev) => {
    const next = !prev;
    if (next) {
      (hostRef.current ?? document.documentElement).requestFullscreen?.().catch(() => {});
    } else if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    }
    return next;
  });
};
```
*(Les appels à `applyAutoFullscreenForView()` et `registerFullscreenHost(...)` peuvent alors être supprimés sans impact sur le rendu ni la mise en page.)*

### Remplacement minimal de `PageNavigationTabs` / `useAppNavigation()`
Si le projet cible ne possède pas `AppNavigationContext` / `PageNavigationTabs`, retirer `<PageNavigationTabs ... />`, `useAppNavigation()` et le bouton contextuel `ciaDirectAction` (ou les relier à votre routeur `navigate()`). `PageNavigationTabs` accepte `onNavigate?: () => void` pour fermer proprement la modale lors d’un saut vers une autre page.

---

## 6. Checklist finale de validation post-intégration
- [ ] Les keyframes `eaudit-comet-orbit`, `eaudit-comet-orbit-reverse` et `eaudit-float-soft` sont chargées et l’orbite tourne fluidement sur les **50 slides** (dont les **20 fiches dédiées** de **E-CIA Exam**).
- [ ] Le bouton **Lecture / Pause** sur le bord droit de la scène fige/relance bien toutes les animations CSS de la carte.
- [ ] Le menu **`Navigation`** (`PageNavigationTabs`) s’ouvre dans l’en-tête et ferme automatiquement la modale (`onNavigate={onClose}`) lorsqu’on change de page.
- [ ] Le sélecteur **`Logiciel : ...`** permet de passer d’un logiciel à l’autre (les 6 logiciels) en réinitialisant proprement l’index sur `#1`.
- [ ] Le bouton **`Plein écran / Mode normal`** bascule sans couper les boutons `Précédent` / `Suivant` ni la barre d’en-tête.
- [ ] Sur le slide #1, les **KPIs + Positionnement** s’affichent dans le panneau droit *Vue Exécutive*, et sur les slides suivants les graphiques, matrices, workflows, aperçus livrables et lanceurs directs E-CIA Exam fonctionnent à l’écran.
- [ ] Le bouton **`Agrandir`** ouvre bien la Lightbox et **`Tester dans l’Atelier`** ferme la modale avant de rediriger vers l’Atelier.
- [ ] `tsc --noEmit` et `vite build` passent avec 0 erreur.
