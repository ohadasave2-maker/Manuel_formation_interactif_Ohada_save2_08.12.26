# Doc Motion Design Feature SVG — Copies HTML des Animations Hero & Fonctionnalités

Ce dossier contient la **copie HTML autonome complète** de toutes les animations SVG / CSS mises en œuvre dans la page Hero et dans la modale « Fonctionnalités & Avantages » pour illustrer les **6 logiciels de la suite E-audit** (**50 scènes animées au total**, plus les variantes **Comète / Étoile filante** du logo).

---

## Contenu du dossier

1. **`index.html`** — **Version HTML5 interactive tout-en-un** (sans serveur, sans build, sans CDN externe) :
   - **Vue Théâtre (fidèle à la fenêtre Hero)** : navigation entre les 6 logiciels et les 50 fonctionnalités, panneau exécutif associé, lecture/pause individuelle et raccourcis clavier (`←` / `→` / `Espace`).
   - **Galerie complète (50 scènes + LogoShootingStar)** : affichage simultané filtrable par logiciel.
   - **Sélecteur des 11 thèmes de l’application** (`Normal`, `Bordeaux`, `Clair`, `Claire`, `Gris clair`, `Gris moyen`, `Marron`, `Sombre`, `Gris foncé`, `Noir`, `Noir foncé`) avec adaptation automatique des dégradés, halos, anneaux et contrastes.
   - **Export / Copie 1-clic** : bouton « Copier le snippet HTML + SVG + CSS » sur chaque scène pour l’intégrer immédiatement dans un autre projet.

2. **`toutes_animations_static.html`** — **Version HTML + CSS pur (sans JavaScript requis pour le rendu)** :
   - Toutes les **50 scènes SVG orbitales** ainsi que **`LogoShootingStar`** sont déjà écrites en dur dans le DOM HTML, regroupées par logiciel, prêtes à être inspectées ou copiées bloc par bloc.

---

## Inventaire des 50 animations couvertes

| Logiciel | Nombre de scènes animées | Thèmes illustrés |
|---|---:|---|
| **E-audit Pro** | 6 | Vue exécutive 1 000 contrôles, Méthodologie IIA 3/15, Base multi-cycles, Pipeline FRAP Word/PDF, Pilotage KPI & Recos, Livrable & Atelier 30s |
| **E-Surveillance Permanente (E-Contrôle)** | 6 | Dispositif N1/N2 1 200 contrôles, Architecture 3 lignes, Scoring réseau multi-sites, Questionnaires CI, Boucle fermée Plans d’action, Grilles terrain |
| **E-Cartographie** | 6 | Cartographie en 1 min, Criticité P × I, Base 1 000 risques, Programme de travail automatique, Plan d’action priorisé, Livrable & Démo Live |
| **E-CIA Exam** | 20 | 1 fiche dédiée par fonctionnalité : Vue exécutive, Cours & QCM FR, Modélisations 3D, Audio E-learning, Mode Dynamique n8n, Vidéos Login, Mind Maps A–D, Diagnostic 30 Q, Smart Quiz, ReadySCORE /750, Tuteur IA Newt™, Flashcards SM-2, Carnet d’erreurs 2/2, Study Planner, Examen Blanc 125 Q, Révision pré-soumission, Dashboard analytique, Toolbox & Chrono, Switchs coulissants, Mes Notes |
| **E-Audit Plan (E-Audit Manager)** | 6 | Plan annuel en 1 min, Import Excel, Cotation & Priorisation, Conformité Normes 2010 & 9.4, Risques critiques non couverts, Référentiel & Synthèse |
| **E-Audit Révision** | 6 | 25 cycles & 253 feuilles, Planification DD155, Matrice R=1/2/3, Revue analytique SYSCOHADA / Lead Balance, Programmes AA–DD & Mode Papier de travail, Livrable & CAC |
| **Identité Hero (`LogoShootingStar`)** | 4 tailles | Animation comète orbitale `eaudit-comet-orbit` autour du médaillon E-audit (`sm`, `md`, `lg`, `xl`) |

---

## Anatomie technique d’une scène orbitale SVG

Chaque scène combine **CSS Keyframes** + **SVG vectoriel** :
- **`@keyframes eaudit-comet-orbit`** (`6s linear infinite`) : rotation horaire de l’anneau SVG segmenté (`stroke-dasharray="240 90 120 190"`) muni d’un point traceur lumineux et de l’orbe satellite droite.
- **`@keyframes eaudit-comet-orbit-reverse`** (`11s linear infinite`) : rotation anti-horaire du cercle de précision intermédiaire et de l’orbe satellite gauche.
- **`@keyframes eaudit-float-soft`** (`3.6s ease-in-out infinite`) : lévitation douce (`translateY(-4px) scale(1.03)`) du médaillon central et des deux satellites.
- **Courbe équatoriale SVG (`viewBox="0 0 420 140"`)** : `<ellipse>` avec dégradé horizontal `<linearGradient>` teinté par la couleur `--theme-accent` active.
- **30 icônes vectorielles Lucide** embarquées directement en `<svg>` inline sans aucune dépendance externe.
