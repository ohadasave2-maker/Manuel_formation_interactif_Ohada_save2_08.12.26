# Documentation Pédagogique & Prompts — Formation Examen CIA (GIAS 2025)

Ce dossier regroupe les **prompts de génération pédagogique** et les **exemples JSON prêts à l’emploi** pour toutes les fonctionnalités de préparation à l’examen CIA reposant sur des **données textuelles structurées**, afin de pouvoir les reproduire et les intégrer facilement dans un autre projet.

---

## Arborescence

```text
Doc pedagocgie de formation examen CIA/
├── README.md
├── prompt pedagogie/
│   ├── 01_prompt_cours_integral_cia.md
│   ├── 02_prompt_qcm_thematiques_chapitre.md
│   ├── 03_prompt_examen_blanc_125_questions.md
│   ├── 04_prompt_mind_maps_sections.md
│   ├── 05_prompt_flashcards_sm2.md
│   ├── 06_prompt_tuteur_ia_explication.md
│   └── 07_prompt_scripts_audio_elearning_cia.md
└── json exemple/
    ├── 01_exemple_cours_integral_cia.json
    ├── 02_exemple_qcm_thematiques_chapitre.json
    ├── 03_exemple_examen_blanc_125_questions.json
    ├── 04_exemple_mind_maps_sections.json
    ├── 05_exemple_flashcards_sm2.json
    ├── 06_exemple_tuteur_ia_explication.json
    └── 07_exemple_scripts_audio_elearning_cia.json
```

---

## Matrice d’éligibilité des fonctionnalités CIA

### 1. Fonctionnalités éligibles (Données textuelles pédagogiques)

Chacune de ces 7 fonctionnalités possède **un prompt d’élaboration dédié** (`prompt pedagogie/`) et **un exemple JSON exécutable** (`json exemple/`) calqué sur les schémas exacts utilisés dans l’application :

| # | Fonctionnalité CIA | Format de données | Prompt associé | Exemple JSON associé |
|---|---|---|---|---|
| 01 | **Cours intégral structuré (GIAS 2025)** | Arbre `Sous-section → Sub-items → Items` | `01_prompt_cours_integral_cia.md` | `01_exemple_cours_integral_cia.json` |
| 02 | **Banque de QCM thématiques par chapitre (Smart Quiz / Entraînement)** | Tableau d’objets QCM + réfutation de chaque distracteur + référence liée | `02_prompt_qcm_thematiques_chapitre.md` | `02_exemple_qcm_thematiques_chapitre.json` |
| 03 | **Examen Blanc calibré Pearson VUE (125 Q pondérées A/B/C/D)** | Tableau d’objets QCM pondérés (35% A, 20% B, 30% C, 15% D) + balisage `Référence liée (Section X – ...)` | `03_prompt_examen_blanc_125_questions.md` | `03_exemple_examen_blanc_125_questions.json` |
| 04 | **Mind Maps interactives par Section (A · B · C · D)** | `CiaSectionMindMap` (`branches` + `leaves` + `normRef` + `examTrap` + `entryId`) | `04_prompt_mind_maps_sections.md` | `04_exemple_mind_maps_sections.json` |
| 05 | **Flashcards à répétition espacée SM-2 (Anki)** | `CiaFlashcard[]` (`id`, `deckId`, `section`, `code`, `front`, `back`, `rubrique`, `entryId`) | `05_prompt_flashcards_sm2.md` | `05_exemple_flashcards_sm2.json` |
| 06 | **Tuteur IA contextuel « Explique-moi cette question » (façon Newt™)** | Prompt système/utilisateur + réponse structurée en 4 blocs pédagogiques + relances rapides | `06_prompt_tuteur_ia_explication.md` | `06_exemple_tuteur_ia_explication.json` |
| 07 | **Scripts audio E-learning CIA (voix formateur oral naturel)** | Arbre `Sous-section → Sub-items → Items` rédigé à l’oral pur sans Markdown pour Gemini TTS | `07_prompt_scripts_audio_elearning_cia.md` | `07_exemple_scripts_audio_elearning_cia.json` |

---

### 2. Fonctionnalités non éligibles (Logique applicative, UI, calcul ou assets visuels)

Ces fonctionnalités ne nécessitent **pas** de prompt de génération de données texte dédiées (elles exploitent soit les données #01 à #07 ci-dessus, soit du code pur / des états locaux utilisateur) :

- **Diagnostic rapide (30 Q)** : algorithme d’échantillonnage stratifié (`A: 11, B: 6, C: 9, D: 4`) piochant dynamiquement dans les banques #02 et #03.
- **Algorithme SM-2 (Répétition espacée)** : formule mathématique de calcul de l’intervalle suivant (`Again / Hard / Good / Easy`), appliquée aux flashcards #05.
- **ReadySCORE (/750)** : calcul pondéré côté client (Sections A/B/C/D + taux d’erreur + couverture des chapitres), seuil cible `600/750`.
- **Planificateur de révision (Study Planner)** : calcul de charge quotidienne selon date cible d’examen et quotas hebdomadaires.
- **Carnet d’erreurs & Purge 2/2** : suivi d’état utilisateur des questions ratées et comptage des 2 validations consécutives.
- **Chronomètre, Flag, Strikeout, Révision pré-soumission & Mode Examen réel / Entraînement** : mécanique d’interface Pearson VUE.
- **Toolbox CIA (Switchs menus coulissants), Dashboard analytique & Mes Notes** : préférences locales, graphiques et prise de notes libre utilisateur.
- **Modélisations vectorielles (SVG / scènes animées)** : actifs visuels SVG/React (voir le dossier `Doc Modelisation svg/` et `Doc Composant onboarding E-Audit/`).
- **Génération audio binaire (WAV/MP3)** : pipeline technique Gemini TTS documenté séparément dans `Doc script audio gemini/`.

---

## Mode d’emploi rapide pour un autre projet

1. **Générer le contenu** : Copiez un prompt de `prompt pedagogie/`, remplacez les variables entre crochets (`[PARTIE_CIA]`, `[SECTION]`, `[CHAPITRE]`, `[NOMBRE]`, etc.) et exécutez-le avec Gemini / Claude / GPT en demandant une sortie JSON stricte.
2. **Valider le schéma** : Comparez la structure générée avec le fichier correspondant dans `json exemple/` (mêmes clés exactes, guillemets doubles valides, pas de texte parasite autour du JSON).
3. **Brancher dans votre projet** :
   - **Cours / Audio** : importez directement les fichiers #01 et #07 (compatibles avec le pipeline Gemini TTS de `Doc script audio gemini/`).
   - **QCM / Examen Blanc / Diagnostic / Smart Quiz** : importez #02 et #03 ; la chaîne `Référence liée (Section X – Chapitre)` permet l’auto-classement par domaine IIA.
   - **Mind Maps & Flashcards** : importez #04 et #05 directement dans vos composants React/TypeScript.
   - **Tuteur IA** : utilisez #06 côté serveur comme prompt système/utilisateur ou pré-générez un cache JSON hors-ligne.
