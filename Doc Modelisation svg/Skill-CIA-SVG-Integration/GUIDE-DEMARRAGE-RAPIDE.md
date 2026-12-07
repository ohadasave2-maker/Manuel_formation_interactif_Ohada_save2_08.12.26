# Guide de démarrage rapide - Skill CIA-SVG-Integration

**Version** : 1.0  
**Durée estimée** : 10 minutes

---

## 🚀 Démarrage en 3 étapes

### Étape 1 : Charger les fichiers de référence (2 min)

Ouvrez Claude Opus et chargez les **4 fichiers suivants** :

```
📄 SKILL.md                      (~25 Ko)
📄 MAPPING-CIA-SVG.md            (~18 Ko)
📄 LEXIQUE-VISUEL.md             (~22 Ko)
📄 SVG-CATALOG-REFERENCE.json    (~350 Ko)
```

**Comment charger** :
- **Claude Desktop** : Glisser-déposer les 4 fichiers dans la conversation
- **Claude API** : Inclure les fichiers dans le contexte système

---

### Étape 2 : Activer le skill (1 min)

Envoyez le prompt d'activation suivant :

```
Je souhaite utiliser le skill "cia-svg-integration" pour intégrer des schémas SVG 
dans mes cours CIA.

Les 4 fichiers de référence ont été chargés :
- SKILL.md (procédure opérationnelle)
- MAPPING-CIA-SVG.md (correspondances concepts)
- LEXIQUE-VISUEL.md (terminologie)
- SVG-CATALOG-REFERENCE.json (catalogue 178 SVG)

Confirme que le skill est prêt à l'emploi.
```

**Réponse attendue de Claude** :
```
✅ Skill "cia-svg-integration" activé et prêt.
   - Catalogue : 178 SVG disponibles (135 utilisables)
   - Familles : 11 (pyramide, grille, timeline, comparaison, cycle, hub, venn, flux-chevrons, arbre, cartes, autre)
   - Concepts CIA : 60+ mappés

Prêt à analyser une section de cours CIA.
```

---

### Étape 3 : Tester sur une section CIA (5 min)

Envoyez une section de cours CIA à adapter :

```
Utilise le skill cia-svg-integration pour cette section :

Section : A3.1 - Les 3 responsabilités de l'organe de gouvernance

1. Supervision de la stratégie et de la prise de risque de l'organisation
2. Surveillance des systèmes de contrôle interne et de gestion des risques
3. Évaluation de l'efficacité et de la valeur ajoutée de l'audit interne

Génère :
- Le SVG adapté
- Le code d'intégration pour Podia
- Le fichier de traçabilité JSON
```

**Résultat attendu** :
```
✅ Analyse sémantique terminée
   Concept : 3 responsabilités de gouvernance
   Structure : hiérarchique
   Éléments : 3

✅ SVG sélectionné : ai_studio_code (3).svg
   Famille : pyramide
   Nœuds : 3
   Match score : 1.03

✅ Adaptations réalisées : 7 zones
   - Titre : "3 Responsabilités de gouvernance"
   - Libellés : 3 adaptés
   - Descriptions : 3 adaptées

✅ Code Podia généré
✅ Conformité CRIPP : 100%

[Suit le code HTML complet]
```

---

## 🎯 Exemples rapides

### Exemple 1 : 3 lignes de défense

**Input** :
```
Adapte cette section avec le skill :

3 lignes de défense

1ère ligne : Management opérationnel
2e ligne : Fonctions de surveillance (Risque, Conformité, Qualité)
3e ligne : Audit interne
```

**Output** :
- SVG sélectionné : `ai_studio_code (3).svg` (pyramide, 3 nœuds)
- Match score : 1.03
- Code généré : Podia, Schoolmaker, Udemy

---

### Exemple 2 : 6 catégories de risques

**Input** :
```
Adapte cette section avec le skill :

6 catégories de risques

1. Risque stratégique
2. Risque opérationnel
3. Risque financier
4. Risque de conformité
5. Risque de réputation
6. Risque technologique
```

**Output** :
- SVG sélectionné : `ai_studio_code (23).svg` (grille, 5 nœuds, scalable)
- Match score : 0.98
- Code généré : Podia, Schoolmaker, Udemy

---

### Exemple 3 : 5 composantes COSO

**Input** :
```
Adapte cette section avec le skill :

5 composantes du framework COSO

1. Environnement de contrôle
2. Évaluation des risques
3. Activités de contrôle
4. Information et communication
5. Pilotage
```

**Output** :
- SVG sélectionné : `ai_studio_code (20).svg` (pyramide, 5 nœuds)
- Match score : 1.00
- Code généré : Podia, Schoolmaker, Udemy

---

## 🛠️ Commandes utiles

### Lister les SVG disponibles pour une structure

```
Montre-moi les 5 meilleurs SVG pour :
- Structure : hiérarchique
- Éléments : 4
- Famille prioritaire : pyramide
```

### Adapter un SVG spécifique

```
Adapte le SVG "ai_studio_code (3).svg" avec ce contenu :

Titre : Mon concept
Élément 1 : Premier point
Élément 2 : Deuxième point
Élément 3 : Troisième point
```

### Générer seulement le code pour une plateforme

```
Génère uniquement le code Podia pour ce SVG adapté.
```

### Vérifier la conformité CRIPP

```
Vérifie la conformité CRIPP du SVG adapté (accessibilité).
```

---

## ⚠️ Résolution de problèmes

### Problème 1 : "Aucun SVG compatible trouvé"

**Cause** : Nombre d'éléments ou structure non couvert par le catalogue.

**Solution** :
1. Vérifier le nombre d'éléments (1-7 idéal)
2. Essayer une structure alternative (ex: matricielle → hiérarchique)
3. Utiliser la famille "autre" (67 SVG disponibles)

**Exemple** :
```
Aucun SVG trouvé pour 9 éléments en grille.
→ Essayer : timeline (séquentiel) ou hub (centralisé)
```

---

### Problème 2 : "Texte tronqué dans la zone X"

**Cause** : Texte trop long pour la largeur disponible (`estimatedWidth`).

**Solution** :
1. Résumer le texte (ex: "Responsabilités de l'organe de gouvernance" → "Responsabilités du conseil")
2. Utiliser des abréviations (ex: "Comité d'audit" → "CA")
3. Accepter la troncature automatique avec "..."

**Exemple** :
```
Description originale : "Évaluation de l'efficacité et de la valeur ajoutée de l'audit interne"
Adaptée : "Évaluation efficacité audit interne" (tronquée à 52 caractères)
```

---

### Problème 3 : "Match score < 0.80"

**Cause** : SVG peu adapté (écart de nœuds, famille non optimale).

**Solution** :
1. Vérifier le nombre d'éléments (±1 tolérance)
2. Changer la structure (ex: hiérarchique → matricielle)
3. Accepter un SVG scalable (ajout/retrait de nœuds)

**Exemple** :
```
Match score 0.75 pour 6 éléments avec SVG 4 nœuds.
→ Chercher : grille 6 nœuds ou timeline 6 étapes
```

---

## 📋 Checklist avant utilisation

- [ ] 4 fichiers de référence chargés (SKILL, MAPPING, LEXIQUE, CATALOG)
- [ ] Skill activé (réponse de confirmation de Claude)
- [ ] Section CIA préparée (concept clair, éléments comptés)
- [ ] Plateforme d'intégration identifiée (Podia/Schoolmaker/Udemy)

---

## 🎓 Bonnes pratiques

### 1. Préparer la section avant adaptation

✅ **Bon** :
```
Section : 3 lignes de défense

1ère ligne : Management opérationnel (propriétaire des risques)
2e ligne : Fonctions de surveillance (Risque, Conformité)
3e ligne : Audit interne (assurance indépendante)
```

❌ **À éviter** :
```
Adapte cette section : "Le modèle des 3 lignes de défense comprend le management 
qui gère les risques au quotidien, les fonctions de surveillance comme le risque 
et la conformité, et l'audit interne qui fournit une assurance..."
```

**Raison** : Structure claire facilite l'analyse sémantique.

---

### 2. Vérifier le nombre d'éléments

✅ **Bon** : 2-7 éléments (couverture optimale du catalogue)

⚠️ **Acceptable** : 8-9 éléments (SVG disponibles mais limités)

❌ **Problématique** : 10+ éléments (peu de SVG disponibles, préférer regrouper)

**Exemple** :
```
17 principes COSO → Regrouper en 5 composantes → Meilleure adaptation
```

---

### 3. Choisir la bonne structure

| Si le concept est... | Structure | Famille prioritaire |
|---------------------|-----------|---------------------|
| **Hiérarchie, niveaux** | hiérarchique | pyramide, arbre |
| **Étapes, phases** | séquentielle | timeline, flux-chevrons |
| **Comparaison, opposition** | comparative | comparaison, venn |
| **Catégories, critères** | matricielle | grille, cartes |
| **Cycle, boucle** | cyclique | cycle |
| **Central + satellites** | centralisée | hub |

---

### 4. Vérifier le code généré

Avant d'intégrer sur la plateforme :

- [ ] SVG s'affiche correctement (balises bien formées)
- [ ] Texte lisible (pas de dépassement)
- [ ] Couleurs conformes (palette CIA)
- [ ] Accessibilité vérifiée (`<title>`, `role="img"`, contraste)

---

## 🚀 Workflow complet (10 minutes)

```
1. Préparer section CIA (2 min)
   → Identifier concept, compter éléments, structurer

2. Lancer le skill (1 min)
   → "Adapte cette section avec le skill : [coller texte]"

3. Vérifier résultat (2 min)
   → Match score ≥ 0.80 ? Adaptations complètes ?

4. Copier code d'intégration (1 min)
   → Podia : HTML
   → Schoolmaker : Markdown
   → Udemy : Image PNG (conversion SVG→PNG nécessaire)

5. Intégrer sur plateforme (3 min)
   → Coller code, prévisualiser, publier

6. Archiver traçabilité (1 min)
   → Enregistrer JSON (timestamp, SVG utilisé, adaptations)
```

**Temps total** : ~10 minutes par schéma  
**vs manuel** : ~20-30 minutes

**Gain** : 50-70% de temps économisé

---

## 📞 Support

### Documentation de référence

- **SKILL.md** : Procédure détaillée (5 étapes)
- **MAPPING-CIA-SVG.md** : Correspondances concepts ↔ familles
- **LEXIQUE-VISUEL.md** : Terminologie et familles
- **TEST-RESULTS.md** : Exemples de tests réussis

### Questions fréquentes (FAQ)

**Q : Le skill fonctionne-t-il en anglais ?**  
R : Non actuellement (v1.0 français uniquement). Extension anglaise prévue en v1.1 (mars 2025).

**Q : Puis-je modifier le SVG après adaptation ?**  
R : Oui, le SVG généré est éditable (texte en balises `<text>`, pas de tracés).

**Q : Comment ajouter un nouveau SVG au catalogue ?**  
R : Placer le fichier .svg dans le bon dossier et exécuter `svg-catalog-analyzer.mjs`.

**Q : Que faire si le match score est < 0.80 ?**  
R : Changer la structure (hiérarchique → matricielle) ou chercher un SVG scalable.

---

## ✨ Prêt à démarrer !

Vous êtes maintenant prêt à utiliser le skill **cia-svg-integration** pour vos cours CIA.

**Premier test recommandé** : Section A3.1 - 3 responsabilités de gouvernance (voir Exemple 1)

**Bon déploiement** ! 🚀

---

**Version** : 1.0  
**Date** : 6 décembre 2024  
**Durée de lecture** : 5 minutes  
**Durée de pratique** : 10 minutes
