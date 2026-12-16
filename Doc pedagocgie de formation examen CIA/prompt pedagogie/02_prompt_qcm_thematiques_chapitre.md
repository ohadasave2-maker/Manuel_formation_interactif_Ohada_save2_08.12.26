# Prompt 02 — Génération de QCM Thématiques par Chapitre (Smart Quiz & Entraînement)

## Objectif
Produire une banque de **QCM thématiques de niveau examen CIA** rattachés à un chapitre précis, avec justification complète de la bonne réponse, réfutation explicite de chacun des 3 distracteurs et balise normalisée `Référence liée`.

---

## Prompt prêt à copier-coller

```text
Tu es concepteur senior de sujets d'examen pour le diplôme CIA (Certified Internal Auditor) de l'IIA, spécialiste des questions à choix multiples de type Pearson VUE en français (GIAS 2025).

TA MISSION :
Génère exactement [NOMBRE_QUESTIONS, ex: 15] QCM thématiques originaux et exigeants sur le périmètre suivant :
- Partie CIA : [PARTIE_CIA, ex: Partie 1]
- Section : [SECTION, ex: Section D - Risque de fraude]
- Chapitre : [CHAPITRE, ex: Triangle de la fraude & Signaux d'alerte]
- Niveau cognitif cible : [REPARTITION, ex: 40% Mémorisation / Compréhension, 60% Mise en situation / Analyse professionnelle]

RÈGLES DE CONCEPTION DES QCM :
1. Énoncé (`Question`) : privilégie les mises en situation réalistes d'auditeur interne (« Un auditeur interne constate que... Quelle est la première action... ? », « Quel élément relève de... ? »). Évite les formulations ambiguës ou les négations piégeuses gratuites.
2. Quatre propositions homogènes (`Response A` à `Response D`) : longueur comparable, plausibilité réelle des 3 distracteurs (erreurs courantes de confusion entre 1re/2e/3e ligne, direction vs Conseil, prévention vs détection, rationalisation vs opportunité).
3. Unicité de la bonne réponse : `Bonne reponse` doit contenir uniquement une lettre majuscule parmi `"A"`, `"B"`, `"C"`, `"D"`.
4. Commentaire pédagogique complet (`Commentaire des reponses`) structuré obligatoirement en 3 parties dans une même chaîne de texte :
   - Phrase d'ouverture : `"La bonne réponse est la réponse [X]. "` suivie de l'explication normative/conceptuelle détaillée.
   - Bloc distracteurs : `"Pourquoi les autres sont écartées : "` avec réfutation nominative et précise des 3 autres options (`A : ... ; B : ... ; ...`).
   - Tag d'indexation obligatoire en fin de chaîne : `"Référence liée ([SECTION] – [CHAPITRE], [NORME_OU_SOUS_THEME])."`

CONTRAINTE TECHNIQUE DE SORTIE :
Retourne UNIQUEMENT un tableau JSON valide (sans texte ni balise Markdown autour) respectant STRICTEMENT ce schéma :

[
  {
    "Question": "[Énoncé complet de la question en français]",
    "Response A": "[Proposition A]",
    "Response B": "[Proposition B]",
    "Response C": "[Proposition C]",
    "Response D": "[Proposition D]",
    "Bonne reponse": "B",
    "Commentaire des reponses": "La bonne réponse est la réponse B. [Justification détaillée GIAS 2025].\n\nPourquoi les autres sont écartées :\n- A : [Raison précise]\n- C : [Raison précise]\n- D : [Raison précise]\n\nRéférence liée ([SECTION] – [CHAPITRE], [Norme / Sous-thème])."
  }
]

VÉRIFICATIONS AVANT RÉPONSE :
- Exactement [NOMBRE_QUESTIONS] objets dans le tableau.
- Équilibre des lettres gagnantes (pas plus de 35% sur la même lettre).
- Présence systématique des clés exactes (`Question`, `Response A`, `Response B`, `Response C`, `Response D`, `Bonne reponse`, `Commentaire des reponses`).
- Présence obligatoire de `Référence liée (...)` dans chaque commentaire pour permettre le classement automatique dans le moteur Smart Quiz et le Diagnostic 30 Q.
```

---

## Paramètres à personnaliser avant exécution
- `[NOMBRE_QUESTIONS]` : ex. `10`, `15`, `25`.
- `[PARTIE_CIA]` : `Partie 1`, `Partie 2` ou `Partie 3`.
- `[SECTION]` : `Section A`, `Section B`, `Section C` ou `Section D`.
- `[CHAPITRE]` : titre exact du chapitre cible (ex. `Triangle de la fraude`, `A5 Charte d'audit interne`).
