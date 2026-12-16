# Prompt 04 — Génération des Mind Maps Interactives par Section (A · B · C · D)

## Objectif
Produire la structure arborescente JSON d’une **Mind Map interactive par Section** (`CiaSectionMindMap`), reliant chaque branche conceptuelle aux normes GIAS 2025, aux pièges classiques d’examen CIA et à l’identifiant de fiche de cours (`entryId`) pour la navigation directe.

---

## Prompt prêt à copier-coller

```text
Tu es architecte pédagogique certifié CIA, spécialisé en mémorisation visuelle et en synthèse structurée des Normes GIAS 2025 de l'IIA.

TA MISSION :
Construis la Mind Map structurée de la section suivante pour l'interface interactive d'apprentissage CIA :
- Section cible : [SECTION, ex: "Section A" | "Section B" | "Section C" | "Section D"]
- Pondération officielle à l'examen : [POIDS_POURCENT, ex: 35]
- Titre de la section : [TITRE_SECTION, ex: "Fondamentaux de l'audit interne"]
- Sous-chapitres à cartographier : [LISTE_CHAPITRES, ex: "A1 Évolution 3 lignes, A2 Architecture GIAS 2025, A5 Charte, A6 Indépendance, A9 Objectivité..."]

RÈGLES DE CONCEPTION DE LA MIND MAP :
1. Nœud central : définis un `centralIdea` percutant (1 phrase courte résumant le cœur de la section) et un `subtitle` précisant le fil directeur normatif.
2. Branches (`branches`) : regroupe la section en 4 à 8 branches logiques (`code`, `title`, `summary`). Utilise `groupId` pour permettre le filtrage ou le regroupement par chapitre/bloc de cours (ex: `"A1"`, `"A2"`, `"D-Fraude"`).
3. Feuilles (`leaves`) : chaque branche contient 3 à 5 feuilles ultra-synthétiques (`label`, `detail`).
   - `label` : titre court de 3 à 7 mots, scannable en 2 secondes.
   - `detail` : explication dense en 1 à 2 phrases maximum (pas de paragraphe fleuve).
   - `normRef` (optionnel mais recommandé) : référence GIAS/COSO/IIA exacte (ex: `"GIAS Norme 6.2"`, `"Principe 4"`, `"COSO Composante 3"`).
   - `examTrap` (optionnel, présent sur au moins 50% des feuilles) : piège classique posé le jour de l'examen Pearson VUE (ex: `"L'audit interne ne gère jamais les risques à la place du management."`).
   - `entryId` (optionnel) : identifiant de la fiche de cours liée si existante (ex: `"A1.2"`, `"A5.1"`), pour ouvrir directement la fiche depuis la Mind Map.

CONTRAINTE TECHNIQUE DE SORTIE :
Retourne UNIQUEMENT un objet JSON valide (sans bloc Markdown autour) conforme STRICTEMENT à l'interface TypeScript `CiaSectionMindMap` :

{
  "section": "Section A",
  "weightPercent": 35,
  "title": "Fondamentaux de l'audit interne",
  "centralIdea": "[Phrase centrale synthétique]",
  "subtitle": "[Sous-titre normatif GIAS 2025]",
  "branches": [
    {
      "id": "branch-a1",
      "code": "A1",
      "title": "[Titre court de la branche]",
      "summary": "[Résumé en 1 phrase de la branche]",
      "groupId": "A1",
      "leaves": [
        {
          "id": "leaf-a1-1",
          "label": "[Concept clé court]",
          "detail": "[Explication précise et concise]",
          "normRef": "GIAS 2025 · Domaine I",
          "examTrap": "[Piège fréquent à éviter le jour J]",
          "entryId": "A1.1"
        }
      ]
    }
  ]
}

VÉRIFICATIONS AVANT RÉPONSE :
- `section` vaut strictement l'une des 4 valeurs : `"Section A"`, `"Section B"`, `"Section C"`, `"Section D"`.
- `weightPercent` est un entier (`35`, `20`, `30` ou `15` pour la Partie 1).
- Tous les `id` de branches et de feuilles sont uniques.
- Chaque feuille reste concise et directement mémorisable.
```

---

## Paramètres à personnaliser avant exécution
- `[SECTION]` : `"Section A"`, `"Section B"`, `"Section C"` ou `"Section D"`.
- `[POIDS_POURCENT]` : `35`, `20`, `30` ou `15` (adapter si Partie 2 ou Partie 3).
- `[LISTE_CHAPITRES]` : codes et intitulés des chapitres composant la section.
