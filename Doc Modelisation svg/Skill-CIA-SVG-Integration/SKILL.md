# Skill : cia-svg-integration

**Version** : 1.0  
**Auteur** : Système d'analyse SVG CIA  
**Date** : 6 décembre 2024

---

## 🎯 Objectif

À partir d'une **section de cours CIA** (Certified Internal Auditor), sélectionner automatiquement un SVG du catalogue (178 modèles), adapter son contenu textuel au contexte pédagogique, et générer le code d'intégration pour les plateformes e-learning (Podia, Schoolmaker, Udemy).

---

## 📚 Prérequis

Avant d'utiliser ce skill, charger :

1. **SVG-CATALOG-REFERENCE.json** - Catalogue des 178 SVG (métadonnées, zones de texte, famille)
2. **MAPPING-CIA-SVG.md** - Correspondances concepts CIA ↔ familles visuelles
3. **LEXIQUE-VISUEL.md** - Terminologie et conventions visuelles

---

## 🔄 Workflow en 5 étapes

### Étape 1 : Analyse sémantique de la section

**Entrée** : Texte de la section de cours CIA

**Actions** :
1. Identifier le **concept principal** (ex: "3 lignes de défense", "COSO", "Rôle de l'organe de gouvernance")
2. Extraire le **nombre d'éléments structurants** (2, 3, 4, 5, 6+)
3. Détecter la **structure logique** :
   - **Séquentielle** (étapes, phases, processus temporel) → `timeline`, `flux-chevrons`
   - **Hiérarchique** (niveaux, priorisation) → `pyramide`, `arbre`
   - **Comparative** (opposition, dualité) → `comparaison`, `venn`
   - **Matricielle** (dimensions croisées) → `grille`
   - **Cyclique** (amélioration continue, boucle) → `cycle`
   - **Centralisée** (élément central + satellites) → `hub`

**Sortie** : 
```json
{
  "concept": "3 lignes de défense",
  "elementCount": 3,
  "structure": "hierarchique",
  "keywords": ["défense", "gouvernance", "contrôle", "management"]
}
```

---

### Étape 2 : Sélection du SVG

**Critères de sélection (par ordre de priorité)** :

1. **Famille compatible** avec la structure (voir MAPPING-CIA-SVG.md)
2. **Nombre de nœuds réels** proche du nombre d'éléments (±1 acceptable)
3. **Adaptabilité** : 
   - ✅ Priorité aux SVG **sans alertes** (`alerts: null`)
   - ⚠️ Éviter les SVG avec `texte-converti-tracés` (non adaptables)
   - ✅ Préférer les SVG **scalables** (`scalable: true`) si ajout/retrait de nœuds nécessaire
4. **Zones de texte suffisantes** : `textZones.length >= elementCount`

**Algorithme de décision** :

```
POUR chaque famille_compatible DANS ordre_priorité:
    svgs_candidats = FILTRER(catalogue, famille == famille_compatible, alerts == null)
    
    POUR chaque svg DANS svgs_candidats TRIÉ PAR |realNodes - elementCount|:
        SI svg.textZones.length >= elementCount:
            RETOURNER svg
    
    # Fallback : accepter avec alertes mineures
    svgs_fallback = FILTRER(catalogue, famille == famille_compatible, alerts != "texte-converti-tracés")
    SI svgs_fallback NON VIDE:
        RETOURNER premier(svgs_fallback)

# Aucun match : choisir "autre" le plus proche
RETOURNER svg_générique(elementCount)
```

**Sortie** :
```json
{
  "selectedSVG": {
    "id": "ai_studio_code (17)",
    "path": "Graphique intelligent - 3 node/ai_studio_code (17).svg",
    "family": "pyramide",
    "realNodes": 5,
    "textZones": 9,
    "scalable": false,
    "alerts": null
  },
  "matchScore": 0.95,
  "reason": "Famille pyramide compatible hiérarchie, 5 nœuds pour 3 lignes, zones texte suffisantes"
}
```

---

### Étape 3 : Adaptation du contenu

**Mapping texte** :

1. **Identifier les zones textuelles** du SVG sélectionné :
   - **Titre principal** : `fontSize >= 18`, `textAnchor: "middle"` → Concept principal
   - **Libellés d'éléments** : `fontSize 14-16`, positions séquentielles → Noms des éléments (1ère ligne, 2e ligne, 3e ligne)
   - **Descriptions** : `fontSize <= 13`, `color: #64748B` → Explications courtes

2. **Extraire le contenu de la section** :
   - Titres h2/h3 → Titre principal
   - Listes à puces / items numérotés → Libellés
   - Paragraphes courts → Descriptions

3. **Contraintes de longueur** :
   - Utiliser `estimatedWidth` de chaque zone
   - Règle : **caractères_max = estimatedWidth / (fontSize * 0.6)**
   - Si texte trop long : **tronquer avec "..."** ou **résumer**

4. **Préservation de la structure** :
   - Ne jamais modifier `x`, `y`, `fontSize`, `textAnchor`
   - Remplacer uniquement le contenu entre `<text>` et `</text>`

**Sortie** :
```json
{
  "adaptedTexts": [
    {
      "original": "Concept Central",
      "adapted": "3 lignes de défense",
      "zone": { "x": 175, "y": 220, "fontSize": 18 }
    },
    {
      "original": "Premier pilier du thème",
      "adapted": "1ère ligne : Management opérationnel",
      "zone": { "x": 370, "y": 83, "fontSize": 15 }
    },
    {
      "original": "Ajoutez ici une explication synthétique",
      "adapted": "Gestion des risques au quotidien, contrôles intégrés",
      "zone": { "x": 370, "y": 116, "fontSize": 13 }
    }
    // ... autres zones
  ]
}
```

---

### Étape 4 : Génération du code d'intégration

**4.1 - Code SVG adapté**

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" font-family="Inter, Segoe UI, Arial, sans-serif">
  <!-- Préserver TOUS les éléments graphiques (paths, circles, rects, filters) -->
  
  <!-- Remplacer uniquement le contenu des balises <text> -->
  <text x="175" y="220" text-anchor="middle" font-size="18" font-weight="700" fill="#1E293B">
    3 lignes de défense
  </text>
  
  <text x="370" y="83" font-size="15" font-weight="700" fill="#1E293B">
    1ère ligne : Management opérationnel
  </text>
  
  <text x="370" y="116" font-size="13" fill="#64748B">
    Gestion des risques au quotidien, contrôles intégrés
  </text>
  
  <!-- ... autres textes adaptés ... -->
</svg>
```

**4.2 - Code Podia (HTML/CSS)**

```html
<div class="svg-cia-container" style="max-width: 800px; margin: 2rem auto; padding: 1rem; background: #F9FAFB; border-radius: 8px;">
  <figure>
    <!-- SVG inline complet -->
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" role="img" aria-labelledby="svg-title-3lignes">
      <title id="svg-title-3lignes">Schéma : 3 lignes de défense</title>
      <!-- contenu SVG adapté -->
    </svg>
    <figcaption style="margin-top: 1rem; font-size: 0.9rem; color: #64748B; text-align: center;">
      Figure : Les 3 lignes de défense dans la gouvernance d'entreprise
    </figcaption>
  </figure>
</div>
```

**4.3 - Code Schoolmaker (Markdown + HTML)**

```markdown
---

<div class="diagram-wrapper">
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="100%" height="auto">
    <!-- SVG adapté -->
  </svg>
  
  <p class="diagram-caption">**Figure** : Les 3 lignes de défense dans la gouvernance d'entreprise</p>
</div>

---
```

**4.4 - Code Udemy (HTML restreint)**

```html
<!-- Udemy n'accepte que l'iframe ou image. Uploader le SVG comme image PNG optimisée -->
<div class="udemy-diagram">
  <img src="https://votre-cdn.com/cia-3-lignes-defense.png" 
       alt="Schéma des 3 lignes de défense : 1ère ligne (Management opérationnel), 2e ligne (Fonctions de contrôle), 3e ligne (Audit interne)"
       style="max-width: 100%; height: auto; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
  <p style="margin-top: 1rem; font-size: 14px; color: #666; text-align: center;">
    <strong>Figure</strong> : Les 3 lignes de défense dans la gouvernance d'entreprise
  </p>
</div>

<!-- Alternative : héberger SVG et utiliser <object> -->
<object data="https://votre-cdn.com/cia-3-lignes-defense.svg" 
        type="image/svg+xml" 
        aria-label="Schéma des 3 lignes de défense"
        style="width: 100%; max-width: 800px;">
  <img src="https://votre-cdn.com/cia-3-lignes-defense.png" alt="Schéma des 3 lignes de défense">
</object>
```

**Sortie** :
```json
{
  "svgAdapted": "<svg>...</svg>",
  "integrationCode": {
    "podia": "<div class=\"svg-cia-container\">...</div>",
    "schoolmaker": "---\n<div class=\"diagram-wrapper\">...</div>\n---",
    "udemy": "<div class=\"udemy-diagram\"><img src=\"...\"></div>"
  },
  "exportFiles": {
    "svg": "3-lignes-defense.svg",
    "png": "3-lignes-defense.png (800x450, optimisé pour Udemy)"
  }
}
```

---

### Étape 5 : Traçabilité et documentation

**Générer un fichier JSON de traçabilité** :

```json
{
  "timestamp": "2024-12-06T14:45:00Z",
  "section": {
    "title": "Les 3 lignes de défense",
    "course": "CIA Part 1 - Domaine A : Gouvernance",
    "chapter": "A3 - Rôle de l'organe de gouvernance"
  },
  "analysis": {
    "concept": "3 lignes de défense",
    "elementCount": 3,
    "structure": "hierarchique",
    "keywords": ["défense", "gouvernance", "contrôle", "management"]
  },
  "selection": {
    "svgId": "ai_studio_code (17)",
    "family": "pyramide",
    "matchScore": 0.95,
    "reason": "Famille pyramide compatible hiérarchie, 5 nœuds pour 3 lignes, zones texte suffisantes"
  },
  "adaptations": [
    {
      "zone": "title",
      "original": "Concept Central",
      "adapted": "3 lignes de défense",
      "length": 20
    }
    // ... autres adaptations
  ],
  "validation": {
    "crippCompliant": true,
    "altTextProvided": true,
    "colorContrast": "AAA",
    "textEditable": true
  },
  "exportedFiles": [
    "3-lignes-defense.svg",
    "3-lignes-defense.png",
    "3-lignes-defense-podia.html",
    "3-lignes-defense-traceability.json"
  ]
}
```

---

## 🎨 Règles d'adaptation avancées

### Remplacement de texte intelligent

1. **Numérotation automatique** :
   - Si le SVG contient `01`, `02`, `03` → les préserver si la section utilise une numérotation
   - Sinon : remplacer par des puces ou supprimer

2. **Gestion des acronymes CIA** :
   - **IIA** → Internal Institute of Auditors
   - **COSO** → Committee of Sponsoring Organizations
   - **GTAG** → Global Technology Audit Guide
   - **IPPF** → International Professional Practices Framework
   - Toujours afficher l'acronyme + définition complète la première fois

3. **Adaptation du registre** :
   - **Formel** (documents officiels) : "L'organe de gouvernance", "Le comité d'audit"
   - **Pédagogique** (cours) : "Le conseil d'administration", "Le comité qui supervise"
   - Préférer le registre pédagogique sauf indication contraire

4. **Multilinguisme** :
   - Détecter la langue de la section (français par défaut)
   - Adapter les libellés génériques du SVG :
     - `Concept Central` → `Concept central` (FR), `Central Concept` (EN)
     - `Premier pilier` → `1er pilier` (FR), `1st pillar` (EN)

### Préservation graphique stricte

**NE JAMAIS modifier** :
- Positions (`x`, `y`)
- Tailles (`fontSize`, `width`, `height`)
- Couleurs (`fill`, `stroke`)
- Formes (`<path>`, `<circle>`, `<rect>`, `<polygon>`)
- Filtres (`<filter>`, `<defs>`)
- Identifiants (`id`, `class`)

**UNIQUEMENT modifier** :
- Contenu textuel entre `<text>` et `</text>`
- Attribut `aria-labelledby` et `<title>` pour accessibilité

---

## 📋 Cas particuliers

### Cas 1 : Nombre d'éléments différent du nombre de nœuds

**Situation** : Section avec 4 éléments, SVG sélectionné a 3 nœuds

**Solutions** :
1. **Si SVG scalable** (`scalable: true`) :
   - Dupliquer un nœud graphique existant
   - Ajuster les positions en conservant l'espacement
2. **Si SVG non scalable** :
   - **Option A** : Regrouper 2 éléments sous 1 nœud ("Éléments 2 et 3")
   - **Option B** : Chercher un autre SVG avec 4 nœuds
   - **Option C** : Utiliser un SVG de la famille "grille" (flexible)

### Cas 2 : Texte trop long pour la zone

**Contraintes** :
- `estimatedWidth` dépasse la largeur disponible

**Solutions** :
1. **Résumer** : "Responsabilités de l'organe de gouvernance" → "Responsabilités du conseil"
2. **Abréviations** : "Comité d'audit" → "CA", "Audit interne" → "AI"
3. **Multiligne** : Insérer `<tspan>` avec décalages `dy`
   ```xml
   <text x="370" y="83">
     <tspan x="370" dy="0">Management</tspan>
     <tspan x="370" dy="18">opérationnel</tspan>
   </text>
   ```
4. **Ajuster fontSize** (dernier recours, -2px max)

### Cas 3 : SVG avec alerte "texte-converti-tracés"

**Problème** : 43 SVG du catalogue ont du texte en `<path>` non éditable

**Solutions** :
1. **Exclure systématiquement** de la sélection automatique
2. **Utiliser en l'état** uniquement si :
   - Aucun autre SVG disponible
   - Le texte générique convient parfaitement
3. **Marquer** dans la traçabilité : `"textEditable": false, "usedAsIs": true`

### Cas 4 : Concepts CIA spécifiques sans correspondance visuelle

**Exemples** : IPPF (framework), CRIPP (accessibilité), Charte d'audit

**Solution** : Utiliser des SVG génériques :
- **IPPF** → `pyramide` (hiérarchie des normes)
- **CRIPP** → `grille` (critères multiples)
- **Charte d'audit** → `cartes` (document structuré)

---

## ✅ Validation CRIPP (Accessibilité)

Chaque SVG intégré doit respecter :

1. **Balise `<title>`** : Description courte du schéma
   ```xml
   <title id="svg-title-unique">Schéma : 3 lignes de défense</title>
   ```

2. **Attribut `role="img"`** sur `<svg>`

3. **Attribut `aria-labelledby`** pointant vers le `<title>`
   ```xml
   <svg role="img" aria-labelledby="svg-title-3lignes">
   ```

4. **Texte alternatif complet** dans `<figcaption>` ou `alt` (pour image PNG)

5. **Contraste couleurs** :
   - Texte principal (#1E293B sur #FFFFFF) : ratio 15.8:1 ✅ (AAA)
   - Texte secondaire (#64748B sur #FFFFFF) : ratio 5.7:1 ✅ (AA)

6. **Pas de dépendance uniquement visuelle** : toujours accompagner d'une description textuelle

---

## 🔧 Outils et ressources

### Catalogue
- **Fichier** : `SVG-CATALOG-REFERENCE.json`
- **Nombre total** : 178 SVG
- **SVG utilisables** : 135 (sans alerte bloquante)
- **Familles** : 11 (autre, pyramide, grille, timeline, comparaison, cycle, hub, venn, flux-chevrons, arbre, cartes)

### Mapping CIA
- **Fichier** : `MAPPING-CIA-SVG.md`
- **Contenus** :
  - Domaine A (Gouvernance) → pyramide, hub, arbre
  - Domaine B (Risques) → cycle, flux-chevrons, timeline
  - Domaine C (Contrôle interne) → grille, comparaison
  - Domaine D (Audit) → timeline, cartes

### Lexique visuel
- **Fichier** : `LEXIQUE-VISUEL.md`
- **Terminologie** : nœud, zone de texte, famille, scalable, viewBox

---

## 📊 Métriques de succès

Un bon usage du skill génère :
- ✅ **Match score ≥ 0.80** (compatibilité famille + nœuds)
- ✅ **Adaptation complète** (toutes les zones textuelles remplies)
- ✅ **Conformité CRIPP** (accessibilité validée)
- ✅ **Traçabilité** (JSON généré)
- ✅ **Multi-plateforme** (3 codes d'intégration fournis)

---

## 🚀 Exemple d'utilisation

**Input** :
```
Section : "A3.1 - Les 3 responsabilités de l'organe de gouvernance
1. Supervision de la stratégie et de la prise de risque
2. Surveillance des systèmes de contrôle interne
3. Évaluation de l'efficacité de l'audit interne"
```

**Commande** :
```bash
claude --skill cia-svg-integration --input "section-A3.1.txt" --output "output/" --platform "podia"
```

**Output** :
```
✅ SVG sélectionné : ai_studio_code (1) [hub, 4 nœuds]
✅ Texte adapté : 7 zones modifiées
✅ Code généré : podia.html, schoolmaker.md, udemy.html
✅ Traçabilité : section-A3.1-traceability.json
```

---

**Version** : 1.0 | **Licence** : Usage interne CIA Formation | **Support** : Catalogue SVG v2024-12-06
