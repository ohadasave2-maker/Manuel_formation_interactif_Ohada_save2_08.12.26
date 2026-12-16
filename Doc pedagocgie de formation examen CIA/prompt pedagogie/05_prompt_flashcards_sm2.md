# Prompt 05 — Génération de Flashcards à Répétition Espacée SM-2 (Anki CIA)

## Objectif
Produire des paquets de **Flashcards de révision active** compatibles avec un algorithme de répétition espacée **SM-2 (Anki)**, optimisées pour un rappel mental en moins de 15 secondes par carte.

---

## Prompt prêt à copier-coller

```text
Tu es expert en sciences cognitives appliquées à l'apprentissage et formateur certifié CIA (IIA GIAS 2025).

TA MISSION :
À partir du chapitre ou de la source fournie ci-dessous, génère exactement [NOMBRE_CARTES, ex: 20] flashcards de haute précision pour un système de répétition espacée SM-2 (Anki).

SOURCE / THÈME À TRANSFORMER :
- Partie CIA : [PARTIE_CIA, ex: Partie 1]
- Section : [SECTION, ex: "Section A" | "Section B" | "Section C" | "Section D"]
- Identifiant du paquet (`deckId`) : [DECK_ID, ex: "A5"]
- Titre du paquet (`deckTitle`) : [DECK_TITLE, ex: "A5 · Charte d'audit interne"]
- Contenu source (optionnel si génération sur syllabus) :
[COLLER_EXTRAIT_COURS_OU_LAISSER_SYLLABUS]

RÈGLES DE CONCEPTION COGNITIVE (RÈGLE D'OR DU RAPPEL ACTIF) :
1. Une carte = une idée atomique testable : ne jamais mettre 5 concepts sur une seule carte.
2. Recto (`front`) ultra-court (4 à 18 mots max) : doit formuler une question directe, un principe à restituer, une distinction normative ou un piège (« Quelle est la différence entre mandat et charte selon la Norme 6.1/6.2 ? », « Qui approuve la Charte d'audit interne ? »). Évite les titres génériques vagues qui ne déclenchent pas de rappel précis.
3. Verso (`back`) structuré pour lecture rapide (< 15 secondes) : commence immédiatement par la réponse exacte en 1 à 3 phrases claires, éventuellement suivie d'un point d'attention examen (`Piège CIA : ...`).
4. Rubrique (`rubrique`) : catégorise la carte parmi `"Définition"`, `"Norme GIAS"`, `"Distinction"`, `"Piège examen"`, `"Rôle & Gouvernance"`, `"Calcul / Seuil"`, `"Cas pratique"`.
5. Traçabilité (`entryId`) : si la carte provient d'une fiche de cours identifiée, renseigne son code (ex: `"A5.1"`), sinon `null`.

CONTRAINTE TECHNIQUE DE SORTIE :
Retourne UNIQUEMENT un tableau JSON valide (sans texte ni Markdown autour) conforme STRICTEMENT à l'interface TypeScript `CiaFlashcard[]` :

[
  {
    "id": "fc-[DECK_ID]-01",
    "deckId": "[DECK_ID]",
    "deckTitle": "[DECK_TITLE]",
    "section": "Section A",
    "code": "[CODE_CARTE, ex: A5.1]",
    "front": "[Question précise de rappel actif]",
    "back": "[Réponse claire, concise et normative GIAS 2025]",
    "rubrique": "Norme GIAS",
    "entryId": "A5.1"
  }
]

VÉRIFICATIONS AVANT RÉPONSE :
- Tous les `id` sont uniques (`fc-...`).
- `section` vaut strictement `"Section A"`, `"Section B"`, `"Section C"` ou `"Section D"`.
- Aucune carte ne dépasse 90 mots au verso pour garantir l'efficacité SM-2.
```

---

## Paramètres à personnaliser avant exécution
- `[NOMBRE_CARTES]` : ex. `15`, `20`, `30`.
- `[DECK_ID]` & `[DECK_TITLE]` : identifiant et libellé du chapitre (ex. `"A1"` / `"A1 · Évolution 3 Lignes"` ou `"D-Fraude"` / `"Section D · Triangle & Prévention de la fraude"`).
- `[COLLER_EXTRAIT_COURS_OU_LAISSER_SYLLABUS]` : collez ici un chapitre issu du Prompt 01 pour une fidélité à 100 %.
