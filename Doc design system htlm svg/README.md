# Doc Design System HTML & SVG — Architecture Figma E-Audit

Ce dossier structure l'ensemble du front-end de la plateforme **E-Audit** en séparant d'abord les formats (**`01-HTML/`** à part et **`02-SVG/`** à part), puis les modules, composants spéciaux, étapes de mission multi-tables par logiciel et vues intégrales pour l'automatisation du motion design par code (**Remotion**, **Three.js**, **Paper.js**).

## 1. Séparation des formats (avant les projets)

- `01-HTML/` — 86 modèles HTML autonomes (structure DOM, palette et styles fidèles).
- `02-SVG/` — 86 calques SVG vectoriels nommés (`<g id="..." data-layer-level="...">`) prêts pour Remotion, `SVGLoader` (Three.js) et `importSVG` (Paper.js).

## 2. Hiérarchie à 4 niveaux par projet (`01-atelier-pratique`, `02-page-hero`, `03-examen-cia`)

1. `01-Les-pages/` — Vues complètes (dont Page Hero à 3 onglets : `Présentation`, `Atelier Live`, `Atelier pratique` + menu `Outils` sans doublon `Plein écran`).
2. `02-Les-composant-principaux/` — Entêtes, carrousels, éditeurs, espaces chat, barres E-learning et visionneuses.
3. `03-Les-sous-composant/` — Blocs atomiques réutilisables (tables, barres audio/REC, choix QCM, terminaux).
4. `04-Les-boutons/` — Planches de boutons et états interactifs avec identifiants SVG dédiés (`id="btn-..."`, `id="tab-..."`).

## 3. Composants Spéciaux (`05-Les-composant-speciaux/`)

- `01-Dossier-menu-contextuel/` — `menu-contextuel-unifie` + 7 fichiers par sous-menu (`édition/sélection`, `lignes CRUD`, `colonnes`, `arithmétique`, `risques/fraude`, `échantillon/papier de travail`, `templates & doc`).
- `02-Dossier-zone-de-saisie/` — `zone-de-saisie` (état compact, état étendu, Démarrer, Gemini Live, Envoyer).
- `03-Dossier-menu-demarrer/` — `menu-demarrer` (cascade multi-niveaux Logiciels → Étapes/Cycles → Paramètres).
- `04-Dossier-login/` — `composant-login` (connexion « Bienvenue sur E-audit » + onboarding 4 étapes).

## 4. Composants Étapes de Mission par Logiciel (`06-Les-composant-etape-de-mission-par-logiciel/`)

Chaque étape regroupe **toutes les tables qui la composent en un seul bloc (de 2 à 9 tables)** :

- `01-E-audit-pro/` — 14 étapes complètes (données réelles jusqu'à 9 tables pour la feuille de couverture et 8 tables pour la réunion de clôture).
- `02-E-cartographie/` — 6 étapes complètes (Cartographie processus → MAJ N+1).
- `03-E-controle/` — 3 étapes (Grille de contrôle permanent, Feuille de test 9 tables, Synthèse).
- `04-E-CIA-EXAM/` — `zone-de-cours` + `zones-de-qcm`.
- `05-E-REVISION/` — 9 étapes (Design CI, Matrice, Règles, Lead balance, Leadsheet, Revue analytique, Variations, AA040 9 tables, DD040 9 tables).
- `06-E-audit-plan/` — 7 étapes (Univers d'audit → Priorisation du plan annuel).

## 5. Composants en Intégralité (`07-Les-composant-en-integralite/`)

- `integrale-01-toutes-les-pages`
- `integrale-02-composants-speciaux-et-sous-composants`
- `integrale-03-etapes-de-mission-par-logiciel`
- `integrale-04-architecture-totale-boutons-et-outils`

Ouvrez `index.html` dans un navigateur pour inspecter l'ensemble des 86 modèles HTML et SVG côte à côte.
