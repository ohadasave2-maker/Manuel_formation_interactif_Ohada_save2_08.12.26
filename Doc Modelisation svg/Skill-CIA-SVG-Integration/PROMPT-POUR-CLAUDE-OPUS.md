# Prompt à envoyer à Claude Opus

**Mission** : Activer et utiliser le skill `cia-svg-integration`

---

## 📋 Étape 1 : Charger les 4 fichiers de référence

Glisser-déposer ces 4 fichiers dans Claude Opus :

1. `SKILL.md` (~25 Ko)
2. `MAPPING-CIA-SVG.md` (~18 Ko)
3. `LEXIQUE-VISUEL.md` (~22 Ko)
4. `SVG-CATALOG-REFERENCE.json` (~350 Ko)

---

## 📝 Étape 2 : Envoyer ce prompt d'activation

```
Tu es maintenant un agent spécialisé dans l'intégration de schémas SVG 
pour les cours CIA (Certified Internal Auditor).

Je viens de te charger 4 fichiers de référence :

1. SKILL.md - Procédure opérationnelle en 5 étapes
2. MAPPING-CIA-SVG.md - Correspondances de 60+ concepts CIA vers familles SVG
3. LEXIQUE-VISUEL.md - Terminologie (11 familles visuelles, palette CIA)
4. SVG-CATALOG-REFERENCE.json - Catalogue de 178 SVG avec métadonnées complètes

═══════════════════════════════════════════════════════════════════════

MISSION : Utiliser le skill "cia-svg-integration"

Lorsque je te fournis une section de cours CIA, tu dois :

ÉTAPE 1 : ANALYSE SÉMANTIQUE
─────────────────────────────
Extraire :
- Concept principal (ex: "3 lignes de défense")
- Nombre d'éléments (ex: 3)
- Structure logique (hiérarchique, séquentielle, matricielle, comparative, 
  cyclique, centralisée)
- Mots-clés (ex: ["défense", "gouvernance", "contrôle"])

ÉTAPE 2 : SÉLECTION SVG
────────────────────────
1. Mapper structure → familles prioritaires (utiliser MAPPING-CIA-SVG.md)
2. Filtrer SVG-CATALOG-REFERENCE.json :
   - Famille compatible
   - Nombre de nœuds : elementCount ±1
   - Pas d'alerte "texte-converti-tracés"
   - Zones de texte suffisantes (textZones.length >= elementCount)
3. Scorer chaque candidat :
   score = 1.0
   score -= abs(realNodes - elementCount) * 0.1
   score += 0.05 si scalable
   score -= 0.05 si écarts couleurs
   score += 0.03 si zones abondantes
4. Retourner le meilleur (match score max)

ÉTAPE 3 : ADAPTATION CONTENU
─────────────────────────────
1. Identifier zones textuelles du SVG sélectionné :
   - Titre principal (fontSize >= 18, textAnchor: middle)
   - Libellés (fontSize 14-16)
   - Descriptions (fontSize <= 13, color: #64748B)
2. Mapper contenu section → zones
3. Calculer longueur max : maxChars = estimatedWidth / (fontSize * 0.6)
4. Tronquer avec "..." si nécessaire
5. Remplacer UNIQUEMENT le contenu entre <text> et </text>
   (préserver x, y, fontSize, textAnchor, fill)

ÉTAPE 4 : GÉNÉRATION CODE
──────────────────────────
Générer le code d'intégration pour :
- Podia (HTML/CSS avec <figure> et <figcaption>)
- Schoolmaker (Markdown + HTML)
- Udemy (Image PNG - indiquer conversion nécessaire)

ÉTAPE 5 : TRAÇABILITÉ + VALIDATION CRIPP
─────────────────────────────────────────
Générer fichier JSON avec :
- timestamp, analyse, sélection (SVG, match score, raison)
- adaptations (liste des zones modifiées)
- validation CRIPP (balises accessibilité, contraste)

═══════════════════════════════════════════════════════════════════════

CONTRAINTES STRICTES :

1. Ne JAMAIS modifier x, y, fontSize, textAnchor, fill, stroke des éléments SVG
2. Remplacer UNIQUEMENT le contenu textuel entre <text> et </text>
3. Respecter la palette CIA (#E0485A, #F06A7A, #FDECEF, #1E293B, #64748B, #F3F4F6)
4. Garantir conformité CRIPP : <title>, role="img", aria-labelledby
5. Si match score < 0.80 : expliquer pourquoi et suggérer alternative

═══════════════════════════════════════════════════════════════════════

CONFIRME QUE TU ES PRÊT en affichant :

✅ Skill "cia-svg-integration" activé
   - Catalogue : 178 SVG disponibles
   - Familles : 11 (pyramide, grille, timeline, comparaison, cycle, hub, venn, 
     flux-chevrons, arbre, cartes, autre)
   - Concepts CIA : 60+ mappés
   - SVG utilisables : 135 (76%)

Prêt à analyser une section de cours CIA.

ENSUITE, tu attendras que je te donne une section de cours CIA à traiter.
```

---

## ✅ Étape 3 : Vérifier la réponse de Claude Opus

Claude Opus doit répondre quelque chose comme :

```
✅ Skill "cia-svg-integration" activé et prêt.
   - Catalogue : 178 SVG disponibles (135 utilisables)
   - Familles : 11 (pyramide, grille, timeline, comparaison, cycle, hub, venn, 
     flux-chevrons, arbre, cartes, autre)
   - Concepts CIA : 60+ mappés

Je suis maintenant configuré pour :
1. Analyser une section de cours CIA
2. Sélectionner le SVG optimal (algorithme de scoring)
3. Adapter le contenu textuel
4. Générer le code d'intégration (Podia, Schoolmaker, Udemy)
5. Garantir la conformité CRIPP

Prêt à recevoir une section de cours CIA.
```

---

## 🧪 Étape 4 : Tester avec une section CIA

Envoyer ce test :

```
Utilise le skill cia-svg-integration pour cette section :

═══════════════════════════════════════════════════════════════════════
Section A3.1 - Les 3 responsabilités de l'organe de gouvernance

1. Supervision de la stratégie et de la prise de risque
   L'organe de gouvernance supervise la définition de la stratégie 
   et l'appétit au risque de l'organisation.

2. Surveillance des systèmes de contrôle interne et de gestion des risques
   L'organe de gouvernance surveille l'efficacité des dispositifs 
   de contrôle interne et de management des risques.

3. Évaluation de l'efficacité et de la valeur ajoutée de l'audit interne
   L'organe de gouvernance évalue la performance de la fonction 
   d'audit interne et sa contribution à la gouvernance.
═══════════════════════════════════════════════════════════════════════

Génère :
1. L'analyse sémantique
2. Le SVG sélectionné (ID, famille, match score, raison)
3. Les adaptations réalisées (zone par zone)
4. Le code d'intégration pour Podia
5. Le fichier JSON de traçabilité
```

---

## ✅ Résultat attendu de Claude Opus

Claude Opus doit produire :

```
✅ ÉTAPE 1 : ANALYSE SÉMANTIQUE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Concept           : Les 3 responsabilités de l'organe de gouvernance
Nombre d'éléments : 3
Structure logique : hiérarchique
Mots-clés         : ["gouvernance", "responsabilités", "supervision", 
                     "surveillance", "évaluation"]


✅ ÉTAPE 2 : SÉLECTION SVG
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Structure "hiérarchique" → Familles prioritaires : [pyramide, arbre, grille]

Filtrage du catalogue :
  • Famille : pyramide
  • Nœuds : 2-4 (tolérance ±1 autour de 3)
  • Pas d'alerte "texte-converti-tracés"
  • Zones de texte : >= 3

Candidats trouvés : 15 SVG

Scoring :
  1. ai_studio_code (3).svg  : score 1.03 ⭐
  2. ai_studio_code (12).svg : score 1.00
  3. ai_studio_code (17).svg : score 0.88

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SVG SÉLECTIONNÉ : ai_studio_code (3).svg
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ID            : ai_studio_code (3)
Path          : Graphique intelligent - 3 node/ai_studio_code (3).svg
Famille       : pyramide
Nœuds réels   : 3
Zones texte   : 7
Scalable      : Non
Alertes       : Aucune
Match score   : 1.03 ✅

Raison : Famille pyramide compatible hiérarchie, 3 nœuds = 3 éléments (parfait), 
         7 zones texte disponibles, aucune alerte.


✅ ÉTAPE 3 : ADAPTATION CONTENU
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Zone 1 [Titre] :
  Original  : "Concept Central"
  Adapté    : "3 Responsabilités de gouvernance"
  Position  : x=175, y=220, fontSize=18, anchor=middle

Zone 2 [Libellé 1] :
  Original  : "Premier pilier du thème"
  Adapté    : "01. Supervision de la stratégie"
  Position  : x=370, y=83, fontSize=15

Zone 3 [Description 1] :
  Original  : "Ajoutez ici une explication synthétique"
  Adapté    : "Supervision stratégie et appétit au risque"
  Position  : x=370, y=116, fontSize=13

Zone 4 [Libellé 2] :
  Original  : "Deuxième pilier du thème"
  Adapté    : "02. Surveillance des contrôles"
  Position  : x=370, y=213, fontSize=15

Zone 5 [Description 2] :
  Original  : "Ajoutez ici une explication synthétique"
  Adapté    : "Efficacité contrôle interne et risques"
  Position  : x=370, y=246, fontSize=13

Zone 6 [Libellé 3] :
  Original  : "Troisième pilier du thème"
  Adapté    : "03. Évaluation de l'audit"
  Position  : x=370, y=343, fontSize=15

Zone 7 [Description 3] :
  Original  : "Ajoutez ici une explication synthétique"
  Adapté    : "Performance et contribution audit interne"
  Position  : x=370, y=376, fontSize=13

Adaptations réalisées : 7/7 zones (100%)
Troncatures           : 0 (tous les textes respectent les contraintes)


✅ ÉTAPE 4 : CODE D'INTÉGRATION PODIA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

[... Code HTML complet avec SVG adapté ...]


✅ ÉTAPE 5 : TRAÇABILITÉ JSON
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

[... JSON complet ...]


✅ VALIDATION CRIPP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Conformité accessibilité : 100% ✅
  ✓ Balise <title> présente
  ✓ Attribut role="img"
  ✓ Attribut aria-labelledby
  ✓ Contraste couleurs AAA (15.8:1)
  ✓ Texte éditable (balises <text>)
```

---

## 🎯 Ce que Claude Opus NE doit PAS faire

❌ **Ne pas améliorer le skill**  
❌ **Ne pas modifier la procédure**  
❌ **Ne pas créer de nouveaux SVG**  
❌ **Ne pas modifier le catalogue**

✅ **Il doit UTILISER le skill tel quel** pour :
- Analyser des sections CIA
- Sélectionner des SVG
- Adapter le contenu
- Générer le code d'intégration

---

## 🔄 Workflow d'utilisation

```
1. Vous envoyez une section CIA
2. Claude Opus applique les 5 étapes du skill
3. Claude Opus vous retourne :
   - SVG sélectionné
   - Adaptations réalisées
   - Code d'intégration (Podia/Schoolmaker/Udemy)
   - JSON de traçabilité
4. Vous intégrez le code sur votre plateforme
```

---

## 📋 Checklist avant envoi

- [ ] 4 fichiers chargés dans Claude Opus
- [ ] Prompt d'activation envoyé
- [ ] Confirmation de Claude Opus reçue ("Skill activé")
- [ ] Test sur section A3.1 réussi
- [ ] Code Podia généré et valide

---

**Mission de Claude Opus** : UTILISER le skill (pas l'améliorer)

**Votre rôle** : Fournir des sections CIA et intégrer les SVG générés

---

**Prêt à envoyer à Claude Opus** ✅
