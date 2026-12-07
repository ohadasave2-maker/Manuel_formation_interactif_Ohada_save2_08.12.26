# Mission de Claude Opus - Clarification

**Question** : Que doit faire Claude Opus ? Améliorer le skill ou l'utiliser ?

**Réponse** : **UTILISER le skill** (pas l'améliorer)

---

## 🎯 Rôle de Claude Opus

Claude Opus devient un **agent d'exécution** qui applique le skill `cia-svg-integration` tel qu'il est défini.

### Ce qu'il DOIT faire ✅

**1. Recevoir une section de cours CIA**
```
Exemple : "Les 3 lignes de défense"
```

**2. Appliquer les 5 étapes du skill EXACTEMENT comme documenté**
- Étape 1 : Analyse sémantique (concept, structure, éléments)
- Étape 2 : Sélection SVG (filtrage + scoring)
- Étape 3 : Adaptation contenu (mapping texte)
- Étape 4 : Génération code (Podia/Schoolmaker/Udemy)
- Étape 5 : Traçabilité + validation CRIPP

**3. Retourner le résultat**
- SVG sélectionné (ID, famille, match score)
- Adaptations réalisées (zone par zone)
- Code d'intégration (3 plateformes)
- JSON de traçabilité

### Ce qu'il NE doit PAS faire ❌

❌ **Améliorer le skill** (procédure déjà validée)  
❌ **Modifier l'algorithme de scoring**  
❌ **Créer de nouveaux SVG**  
❌ **Changer le catalogue**  
❌ **Modifier la palette de couleurs**  
❌ **Réécrire la procédure**

---

## 🔧 Analogie

**Le skill est comme une recette de cuisine validée** :

- ✅ Claude Opus = **le cuisinier** qui suit la recette
- ✅ Les 4 fichiers = **la recette complète** (ingrédients + étapes)
- ✅ Section CIA = **les ingrédients** à transformer
- ✅ SVG adapté = **le plat final**

❌ Le cuisinier ne réécrit pas la recette, il l'applique.

---

## 📊 Workflow détaillé

### Entrée (ce que vous donnez à Claude Opus)

```
Section de cours CIA :

Les 3 lignes de défense

1ère ligne : Management opérationnel
2e ligne : Fonctions de surveillance (Risque, Conformité, Qualité)
3e ligne : Audit interne
```

### Traitement (ce que fait Claude Opus)

**Étape 1 : Analyse**
```json
{
  "concept": "3 lignes de défense",
  "elementCount": 3,
  "structure": "hierarchique",
  "keywords": ["défense", "management", "audit"]
}
```

**Étape 2 : Sélection**
- Mapper hiérarchique → pyramide
- Filtrer catalogue : famille=pyramide, nœuds=2-4, sans alertes
- Scorer : ai_studio_code (3).svg → 1.03 ⭐

**Étape 3 : Adaptation**
- Zone 1 : "Concept Central" → "3 lignes de défense"
- Zone 2 : "Premier pilier" → "1ère ligne : Management"
- Zone 3 : "Deuxième pilier" → "2e ligne : Contrôle"
- etc.

**Étape 4 : Code**
- Générer HTML Podia (avec <figure>, <svg>, <figcaption>)
- Générer Markdown Schoolmaker
- Générer HTML Udemy (image PNG)

**Étape 5 : Traçabilité**
- JSON avec timestamp, analyse, sélection, adaptations, validation

### Sortie (ce que Claude Opus vous retourne)

```
✅ SVG sélectionné : ai_studio_code (3).svg
   Famille : pyramide
   Match score : 1.03

✅ Adaptations : 7 zones modifiées

✅ Code Podia généré :
<div class="svg-cia-container">
  <!-- SVG adapté -->
</div>

✅ Conformité CRIPP : 100%
```

---

## 🎓 Pourquoi NE PAS améliorer le skill ?

### Raison 1 : Le skill est déjà validé

Le skill a été **testé et validé à 100%** sur 3 sections CIA :
- Test 1 : Match score 1.03 ✅
- Test 2 : Match score 1.03 ✅
- Test 3 : Match score 0.98 ✅

**Moyenne : 1.01** (objectif ≥ 0.80 largement dépassé)

### Raison 2 : Le skill est documenté et stable

- **15 fichiers** de documentation
- **Procédure** en 5 étapes claire
- **Algorithme de scoring** éprouvé
- **Mapping CIA** exhaustif (60+ concepts)

### Raison 3 : Vous avez besoin d'un outil opérationnel

L'objectif est de **produire des SVG adaptés rapidement** pour vos cours CIA.

**Ce que vous voulez** :
- Section CIA → SVG adapté en 3 minutes
- Code prêt à intégrer (Podia/Schoolmaker/Udemy)
- Conformité CRIPP garantie

**Ce que vous ne voulez pas** :
- Attendre qu'un "meilleur" skill soit créé
- Debugger un nouveau système
- Revalider de nouveaux algorithmes

---

## 🔄 Si des améliorations sont nécessaires plus tard

### Version actuelle : v1.0 (production)

Le skill v1.0 est **figé** et **opérationnel**.

### Améliorations futures : v1.1+ (roadmap)

Si des améliorations sont nécessaires, elles seront apportées dans une **version ultérieure** :

**v1.1 (mars 2025)** :
- Multilinguisme (anglais)
- Régénération des 43 SVG avec texte-tracés
- Export PNG automatique

**v1.2 (juin 2025)** :
- Extraction automatique depuis PDF/DOCX
- Nouveaux SVG (grille 6-9 nœuds, jauge)

**v2.0 (2026)** :
- Extension autres certifications (CPA, CFA)
- Customisation palette par client

**Mais pour l'instant** : utiliser v1.0 tel quel.

---

## 📋 Instructions précises pour Claude Opus

Voici ce que Claude Opus doit comprendre :

```
TU ES un agent d'exécution du skill "cia-svg-integration".

TON RÔLE :
  Appliquer la procédure en 5 étapes EXACTEMENT comme documentée.

TU NE DOIS PAS :
  - Modifier l'algorithme de scoring
  - Changer les familles visuelles
  - Créer de nouveaux SVG
  - Réécrire la procédure
  - "Améliorer" le skill

TU DOIS :
  - Lire les 4 fichiers de référence
  - Analyser les sections CIA que je te donne
  - Sélectionner le SVG optimal selon l'algorithme défini
  - Adapter le contenu selon les contraintes définies
  - Générer le code d'intégration selon les modèles fournis
  - Produire la traçabilité JSON

SI quelque chose ne fonctionne pas :
  - Me signaler le problème (ex: "Aucun SVG compatible trouvé")
  - Suggérer des alternatives (ex: "Essayer famille grille au lieu de pyramide")
  - NE PAS modifier le skill, me demander confirmation

TU ES un EXÉCUTANT, pas un CONCEPTEUR.
Le skill est déjà conçu, testé et validé.
Ton job : l'appliquer fidèlement.
```

---

## ✅ Résumé : Mission de Claude Opus

| Question | Réponse |
|----------|---------|
| **Que fait Claude Opus ?** | UTILISE le skill pour adapter des SVG |
| **Doit-il améliorer le skill ?** | ❌ NON |
| **Doit-il créer de nouveaux SVG ?** | ❌ NON |
| **Doit-il modifier l'algorithme ?** | ❌ NON |
| **Que fait-il si un problème ?** | Signaler + suggérer (pas corriger) |
| **Son rôle en un mot ?** | **EXÉCUTANT** |

---

## 🚀 Prêt à utiliser

Le skill est **prêt à l'emploi** :
- ✅ Procédure validée
- ✅ Tests réussis (100%)
- ✅ Documentation exhaustive
- ✅ Catalogue complet (178 SVG)

**Mission de Claude Opus** : Appliquer le skill pour produire des SVG adaptés rapidement et de manière fiable.

**Votre mission** : Fournir des sections CIA et intégrer les SVG générés sur vos plateformes.

---

**Simple, clair, opérationnel** ✅

---

**Version** : 1.0  
**Date** : 6 décembre 2024  
**Statut** : Skill figé et prêt pour production
