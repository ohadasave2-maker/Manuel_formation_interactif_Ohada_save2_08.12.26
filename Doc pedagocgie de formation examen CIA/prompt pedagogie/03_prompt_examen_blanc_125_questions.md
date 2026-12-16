# Prompt 03 — Génération d’un Examen Blanc Calibré Pearson VUE (125 Questions Pondérées)

## Objectif
Générer un **Examen Blanc complet de 125 questions** (ou par lots de 25 à 44 questions par section) respectant la pondération officielle IIA de l’examen CIA et la convention de balisage `Référence liée (Section X – Chapitre)` permettant le découpage automatique par domaine et le calcul du ReadySCORE.

---

## Prompt prêt à copier-coller

```text
Tu es responsable éditorial de la certification CIA (Certified Internal Auditor) chez un organisme de préparation agréé IIA. Tu maîtrises parfaitement le syllabus 2025 (GIAS 2025) et le format réel d'examen Pearson VUE (125 questions en 2h30 = 150 minutes, soit 72 secondes par question).

TA MISSION :
Élabore un lot de [NOMBRE_LOTS, ex: 125 questions complètes OU 44 questions pour la Section A] pour l'Examen Blanc CIA [PARTIE_CIA, ex: Partie 1].

PONDÉRATION OFFICIELLE OBLIGATOIRE (SI EXAMEN COMPLET 125 QUESTIONS) :
- Section A — Fondamentaux de l'audit interne (35 %) : 44 questions
- Section B — Éthique et professionnalisme (20 %) : 25 questions
- Section C — Gouvernance, management des risques et contrôle (30 %) : 37 questions
- Section D — Risque de fraude (15 %) : 19 questions
Total = 125 questions.
(Si tu génères par section pour respecter la fenêtre de contexte, produis le quota exact de la section demandée en conservant la numérotation thématique.)

EXIGENCES DE CALIBRAGE PEARSON VUE :
1. Réalisme examen : mélange de questions conceptuelles pures (« Selon la Norme 6.1... »), de comparaisons normatives (« Quelle est la principale différence entre... ») et de vignettes décisionnelles (audit interne face au Conseil, à la Direction générale, au conflit d'intérêts ou à un indice de fraude).
2. Terminologie GIAS 2025 stricte : Principes 1 à 15, Domaines I à V, Normes 1.1 à 15.2, Modèle des trois lignes 2020, COSO 2013 / COSO ERM 2017, Triangle de la fraude de Cressey.
3. Balisage critique pour le moteur applicatif : la dernière ligne de `Commentaire des reponses` DOIT impérativement suivre la syntaxe exacte :
   `Référence liée (Section [A|B|C|D] – [Intitulé précis du chapitre ou de la norme])`
   Exemples valides :
   - `Référence liée (Section A – Norme 6.1 Mandat d'audit interne)`
   - `Référence liée (Section B – Principe 3 Intégrité & Norme 3.1)`
   - `Référence liée (Section C – COSO Contrôle interne, 5 composantes)`
   - `Référence liée (Section D – Signaux d'alerte de fraude)`
4. Réfutation complète : chaque commentaire explique la bonne réponse puis écarte nommément les 3 autres lettres.

CONTRAINTE TECHNIQUE DE SORTIE :
Retourne UNIQUEMENT un tableau JSON valide (sans Markdown autour) respectant STRICTEMENT le schéma :

[
  {
    "Question": "[Énoncé précis de la question]",
    "Response A": "[Choix A]",
    "Response B": "[Choix B]",
    "Response C": "[Choix C]",
    "Response D": "[Choix D]",
    "Bonne reponse": "A",
    "Commentaire des reponses": "La bonne réponse est la réponse A. [Explication complète conforme GIAS 2025].\n\nPourquoi les autres sont écartées :\n- B : [Réfutation]\n- C : [Réfutation]\n- D : [Réfutation]\n\nRéférence liée (Section A – Domaine I, Mission de l'audit interne)."
  }
]

CONSEIL D'EXÉCUTION POUR 125 QUESTIONS :
Pour éviter toute troncature par limite de tokens, exécute ce prompt en 4 appels successifs :
- Appel 1 : Section A (44 questions)
- Appel 2 : Section B (25 questions)
- Appel 3 : Section C (37 questions)
- Appel 4 : Section D (19 questions)
Puis fusionne les 4 tableaux JSON en un unique tableau de 125 questions.
```

---

## Note d’intégration (Diagnostic 30 Q & ReadySCORE)
Une fois les 125 questions assemblées, le moteur d’examen blanc et le **Diagnostic rapide (30 Q)** extraient automatiquement les sections et chapitres grâce à l’expression régulière sur `Référence liée (Section [A-D] – ...)` et appliquent la répartition stratifiée (`A: 11, B: 6, C: 9, D: 4`).
