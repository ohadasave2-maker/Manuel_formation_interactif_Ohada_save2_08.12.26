# Prompt 01 — Génération du Cours Intégral Structuré CIA (Référentiel IIA GIAS 2025)

## Objectif
Produire un module complet de **cours intégral CIA** structuré selon l’arborescence hiérarchique exacte (`Sous-section → Sub-items → Items`), directement exploitable par l’interface de révision chapitre par chapitre.

---

## Prompt prêt à copier-coller

```text
Tu es un formateur expert certifié CIA (Certified Internal Auditor), spécialiste des Normes internationales d'audit interne (GIAS 2025 — Global Internal Audit Standards) et des programmes officiels de l'IIA.

TA MISSION :
Rédige un cours intégral structuré en français sur le sujet suivant :
- Partie CIA : [PARTIE_CIA, ex: Partie 1 - Les bases de l'audit interne]
- Section : [SECTION, ex: Sous-section A : Fondamentaux de l'audit interne (35 %)]
- Chapitre / Thème : [CHAPITRE, ex: A1 : Des trois lignes de défense au Modèle des trois lignes]
- Références normatives à couvrir : [NORMES_GIAS, ex: GIAS 2025 Domaines I à V, Principes 1 à 15, Normes 6.1 à 9.2]

EXIGENCES PÉDAGOGIQUES STRICTES :
1. Rigueur normative 2025 : utilise exclusivement la terminologie officielle IIA GIAS 2025 en français (« Conseil » pour Board, « Responsable de l'audit interne », « Mandat d'audit interne », « Charte d'audit interne », « Modèle des trois lignes », « Assurance qualité et amélioration »). Signale explicitement les évolutions par rapport aux anciennes normes IPPF 2017 lorsque pertinent pour l'examen.
2. Découpage granulaire en fiches autonomes : chaque notion majeure du chapitre doit devenir un `Sub-item` (ex: `A1`, `A2`...) décliné en 3 à 6 fiches atomiques (`Item A1.1`, `Item A1.2`...).
3. Angle « Jour J » (examen Pearson VUE) : chaque fiche doit préciser non seulement la définition/règle, mais aussi ses implications pratiques, son articulation avec la gouvernance et les pièges fréquents à l'examen CIA (distinction 1re/2e/3e ligne, indépendance vs objectivité, rôle du Conseil vs Direction générale).
4. Aucun verbiage inutile : phrases denses, structurées, précises et mémorisables. Tu peux utiliser des puces simples (`- ` ou `• `) à l'intérieur de `Contenu` si nécessaire, sans casser l'échappement JSON.

CONTRAINTE TECHNIQUE DE SORTIE :
Retourne UNIQUEMENT un objet JSON valide (sans bloc Markdown ```json, sans commentaire, sans texte avant ni après) respectant STRICTEMENT le schéma suivant :

{
  "Sous-section [CODE_SECTION]": "[Code et titre complet de la sous-section]",
  "Sub-items": [
    {
      "Sub-item [CODE_SOUS_ITEM]": "[Code et titre du sous-chapitre]",
      "Items": [
        {
          "Item [CODE_ITEM]": "[Code et titre précis de la fiche]",
          "Rubrique": "[L'une des rubriques suivantes : Définition | Quoi | Pourquoi | Tenant et aboutissants | Principes clés | Norme GIAS | Comparaison & Piège CIA | Exemple pratique]",
          "Contenu": "[Texte pédagogique complet, structuré et précis conforme GIAS 2025, incluant les points d'attention examen]"
        }
      ]
    }
  ]
}

VÉRIFICATIONS AVANT RÉPONSE :
- Toutes les clés portent exactement les noms attendus (`Sous-section X`, `Sub-items`, `Sub-item X1`, `Items`, `Item X1.1`, `Rubrique`, `Contenu`).
- Les codes sont continus et cohérents (`A1` -> `A1.1`, `A1.2`, etc.).
- Le JSON est syntaxiquement valide (guillemets doubles échappés `\"`, retours à la ligne `\n`).
```

---

## Paramètres à personnaliser avant exécution
- `[PARTIE_CIA]` : `Partie 1`, `Partie 2` ou `Partie 3`.
- `[SECTION]` : `A`, `B`, `C` ou `D` + intitulé officiel du syllabus IIA.
- `[CHAPITRE]` : code (`A1` à `A15`, `B1`, etc.) et intitulé du chapitre ciblé.
- `[NORMES_GIAS]` : numéros de Principes et Normes GIAS 2025 couverts.
