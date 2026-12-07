# Prompt pour Agent de Code - Skill CIA-SVG-Integration

**Mission** : Créer un agent de code qui utilise le skill `cia-svg-integration`

---

## 📋 Contexte

Tu vas créer un **agent de code** pour le projet qui automatise l'intégration de schémas SVG dans les cours CIA (Certified Internal Auditor).

**Dossier de travail** : `h:\Projet_pdf_excel\Doc Modelisation svg\`

**Structure** :
- `SVG-Pyramide\` - 30 SVG (hiérarchies, niveaux)
- `SVG-Grille\` - 24 SVG (matrices, critères)
- `SVG-Timeline\` - 23 SVG (séquences, phases)
- `SVG-Comparaison\` - 12 SVG (dualités, oppositions)
- `SVG-Cycle\` - 9 SVG (processus circulaires)
- `SVG-Hub\` - 4 SVG (central + satellites)
- `SVG-Venn\` - 3 SVG (intersections)
- `SVG-Flux-Chevrons\` - 3 SVG (flux, transformations)
- `SVG-Arbre\` - 2 SVG (arborescences)
- `SVG-Cartes\` - 1 SVG (documents structurés)
- `SVG-Autre\` - 67 SVG (structures variables)
- `Skill-CIA-SVG-Integration\` - Documentation du skill

---

## 🎯 Mission de l'agent

L'agent doit être capable de :

### 1. ANALYSER une section de cours CIA

**Entrée** : Texte de section CIA (ex: "Les 3 lignes de défense")

**Extraction** :
```json
{
  "concept": "3 lignes de défense",
  "elementCount": 3,
  "structure": "hierarchique",
  "keywords": ["défense", "gouvernance", "contrôle", "management", "audit"]
}
```

**Mapping structure → familles** :
- `hierarchique` → ["pyramide", "arbre", "grille"]
- `sequentielle` → ["timeline", "flux-chevrons"]
- `matricielle` → ["grille", "cartes"]
- `comparative` → ["comparaison", "venn"]
- `cyclique` → ["cycle"]
- `centralisee` → ["hub"]

---

### 2. SÉLECTIONNER le SVG optimal

**Algorithme** :

```python
def select_svg(concept_analysis, catalog):
    structure = concept_analysis['structure']
    element_count = concept_analysis['elementCount']
    
    # 1. Mapper structure → familles prioritaires
    family_priority = STRUCTURE_TO_FAMILIES[structure]
    
    # 2. Filtrer catalogue
    candidates = []
    for family in family_priority:
        svgs = filter(catalog, 
                     family=family,
                     alerts != "texte-converti-tracés",  # Exclure non adaptables
                     realNodes >= element_count - 1,      # Tolérance ±1
                     realNodes <= element_count + 1,
                     textZones.length >= element_count)
        candidates.extend(svgs)
    
    # 3. Scorer chaque candidat
    for svg in candidates:
        score = 1.0
        score -= abs(svg.realNodes - element_count) * 0.1  # Pénalité écart nœuds
        score += 0.05 if svg.scalable else 0                # Bonus scalable
        score -= 0.05 if svg.colors.deviations else 0       # Pénalité écarts couleurs
        score += 0.03 if len(svg.textZones) > element_count + 2 else 0  # Bonus zones
        svg.matchScore = max(0.0, min(1.0, score))
    
    # 4. Retourner le meilleur
    return max(candidates, key=lambda s: s.matchScore)
```

**Critère de succès** : Match score ≥ 0.80

---

### 3. ADAPTER le contenu textuel

**Contraintes STRICTES** :
- ❌ NE JAMAIS modifier : x, y, fontSize, textAnchor, fill, stroke
- ✅ Remplacer UNIQUEMENT le contenu entre `<text>` et `</text>`

**Mapping des zones** :
1. **Titre principal** (`fontSize >= 18`, `textAnchor: middle`) → Concept principal
2. **Libellés d'éléments** (`fontSize 14-16`) → Noms des éléments (1ère ligne, 2e ligne, etc.)
3. **Descriptions** (`fontSize <= 13`, `color: #64748B`) → Explications courtes

**Contrainte de longueur** :
```python
maxChars = estimatedWidth / (fontSize * 0.6)
if len(text) > maxChars:
    text = text[:maxChars-3] + "..."
```

---

### 4. GÉNÉRER le code d'intégration

#### Code Podia (HTML/CSS)

```html
<div class="svg-cia-container" style="max-width: 800px; margin: 2rem auto; padding: 1rem; background: #F9FAFB; border-radius: 8px;">
  <figure>
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" role="img" aria-labelledby="svg-title-{id}">
      <title id="svg-title-{id}">Schéma : {concept}</title>
      <!-- SVG adapté avec textes modifiés -->
    </svg>
    <figcaption style="margin-top: 1rem; font-size: 0.9rem; color: #64748B; text-align: center;">
      Figure : {concept}
    </figcaption>
  </figure>
</div>
```

#### Code Schoolmaker (Markdown + HTML)

```markdown
---

<div class="diagram-wrapper">
  <!-- SVG adapté -->
  
  <p class="diagram-caption">**Figure** : {concept}</p>
</div>

---
```

#### Code Udemy (Image PNG)

```html
<div class="udemy-diagram">
  <img src="https://votre-cdn.com/{id}.png" 
       alt="Schéma : {concept}"
       style="max-width: 100%; height: auto; border-radius: 8px;">
  <p style="margin-top: 1rem; font-size: 14px; color: #666; text-align: center;">
    <strong>Figure</strong> : {concept}
  </p>
</div>

<!-- Note : Conversion SVG → PNG nécessaire (800x450px, optimisé) -->
```

---

### 5. VALIDER l'accessibilité CRIPP

**Vérifications obligatoires** :
- ✅ Balise `<title id="...">` présente
- ✅ Attribut `role="img"` sur `<svg>`
- ✅ Attribut `aria-labelledby` pointant vers le title
- ✅ Contraste couleurs AAA : 
  - `#1E293B` sur `#FFFFFF` : 15.8:1 ✅
  - `#64748B` sur `#FFFFFF` : 5.7:1 ✅
- ✅ Texte éditable (balises `<text>`, pas de tracés)

---

### 6. PRODUIRE la traçabilité

**Fichier JSON** :

```json
{
  "timestamp": "2024-12-06T15:30:00Z",
  "section": {
    "title": "Les 3 lignes de défense",
    "course": "CIA Part 1",
    "chapter": "Domaine C - C2"
  },
  "analysis": {
    "concept": "3 lignes de défense",
    "elementCount": 3,
    "structure": "hierarchique",
    "keywords": ["défense", "management", "audit"]
  },
  "selection": {
    "svgId": "pyramide-3-niveaux-01",
    "family": "pyramide",
    "folder": "SVG-Pyramide",
    "realNodes": 3,
    "matchScore": 1.03,
    "reason": "Famille pyramide compatible hiérarchie, 3 nœuds = 3 éléments"
  },
  "adaptations": [
    {
      "zone": "title",
      "original": "Concept Central",
      "adapted": "3 lignes de défense",
      "position": {"x": 175, "y": 220, "fontSize": 18}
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
    "3-lignes-defense-adapted.svg",
    "3-lignes-defense-podia.html",
    "3-lignes-defense-schoolmaker.md",
    "3-lignes-defense-udemy.html",
    "3-lignes-defense-traceability.json"
  ]
}
```

---

## 📊 Données de référence

### Catalogue SVG

L'agent doit charger : `Skill-CIA-SVG-Integration\SVG-CATALOG-REFERENCE.json`

**Structure d'une entrée** :
```json
{
  "id": "pyramide-3-niveaux-01",
  "path": "SVG-Pyramide/pyramide-3-niveaux-01.svg",
  "folder": "SVG-Pyramide",
  "family": "pyramide",
  "realNodes": 3,
  "textZones": [
    {
      "content": "Concept Central",
      "x": 175,
      "y": 220,
      "fontSize": 18,
      "textAnchor": "middle",
      "estimatedWidth": 400
    }
    // ... autres zones
  ],
  "scalable": false,
  "colors": {
    "used": ["#E0485A", "#F06A7A", "#FDECEF", "#1E293B", "#64748B"],
    "deviations": null
  },
  "alerts": null,
  "hash": "abc123def456"
}
```

### Mapping concepts CIA

L'agent doit lire : `Skill-CIA-SVG-Integration\MAPPING-CIA-SVG.md`

**Exemples** :
- **3 lignes de défense** → `pyramide` (3 nœuds, hiérarchique)
- **COSO 5 composantes** → `pyramide` (5 nœuds, hiérarchique)
- **6 catégories de risques** → `grille` (6 nœuds, matriciel)
- **5 phases de mission** → `timeline` (5 nœuds, séquentiel)
- **Préventif vs Détectif** → `comparaison` (2 nœuds, comparatif)

### Lexique visuel

L'agent doit lire : `Skill-CIA-SVG-Integration\LEXIQUE-VISUEL.md`

**Termes clés** :
- **Famille** : Catégorie de structure graphique (pyramide, grille, etc.)
- **Nœud** : Élément graphique représentant un concept
- **Zone de texte** : Élément `<text>` éditable
- **Scalable** : Peut ajouter/retirer des nœuds sans recalcul géométrique
- **estimatedWidth** : Largeur disponible en pixels pour le texte

---

## 🔧 Implémentation de l'agent

### Structure du code

```python
class CIASVGIntegrationAgent:
    def __init__(self, work_dir):
        self.work_dir = work_dir
        self.catalog = self.load_catalog()
        self.mapping = self.load_mapping()
        self.lexicon = self.load_lexicon()
    
    def process_section(self, section_text):
        # Étape 1 : Analyse sémantique
        analysis = self.analyze_section(section_text)
        
        # Étape 2 : Sélection SVG
        selected_svg = self.select_svg(analysis)
        
        if selected_svg.matchScore < 0.80:
            return self.error("Match score trop faible", selected_svg)
        
        # Étape 3 : Adaptation contenu
        adapted_svg, adaptations = self.adapt_content(selected_svg, analysis)
        
        # Étape 4 : Génération code
        integration_code = self.generate_code(adapted_svg, analysis)
        
        # Étape 5 : Validation CRIPP
        validation = self.validate_cripp(adapted_svg)
        
        # Étape 6 : Traçabilité
        traceability = self.generate_traceability(
            analysis, selected_svg, adaptations, validation
        )
        
        return {
            "svg": adapted_svg,
            "code": integration_code,
            "traceability": traceability,
            "validation": validation
        }
```

---

## ✅ Critères de validation

L'agent a réussi si :
- ✅ Match score ≥ 0.80
- ✅ Toutes les zones de texte adaptées (100%)
- ✅ Code généré valide (HTML bien formé)
- ✅ Conformité CRIPP (100%)
- ✅ JSON de traçabilité complet

---

## 🧪 Tests de validation

### Test 1 : 3 responsabilités (A3.1)

**Input** :
```
Les 3 responsabilités de l'organe de gouvernance

1. Supervision de la stratégie et de la prise de risque
2. Surveillance des systèmes de contrôle interne
3. Évaluation de l'efficacité de l'audit interne
```

**Output attendu** :
- SVG sélectionné : famille `pyramide`, 3 nœuds
- Match score : ≥ 0.90
- 7 zones adaptées
- Code Podia valide

---

### Test 2 : 3 lignes de défense

**Input** :
```
3 lignes de défense

1ère ligne : Management opérationnel
2e ligne : Fonctions de surveillance
3e ligne : Audit interne
```

**Output attendu** :
- SVG sélectionné : famille `pyramide`, 3 nœuds
- Match score : ≥ 0.90
- 7 zones adaptées
- Code Podia valide

---

### Test 3 : 6 catégories de risques

**Input** :
```
6 catégories de risques

1. Risque stratégique
2. Risque opérationnel
3. Risque financier
4. Risque de conformité
5. Risque de réputation
6. Risque technologique
```

**Output attendu** :
- SVG sélectionné : famille `grille`, 5-6 nœuds
- Match score : ≥ 0.85
- 12 zones adaptées
- Code Podia valide

---

## 📋 Résumé de la mission

**Ce que l'agent DOIT faire** :
✅ Lire les fichiers de référence (catalogue, mapping, lexique)
✅ Analyser les sections CIA fournies
✅ Sélectionner le SVG optimal (algorithme de scoring)
✅ Adapter le contenu textuel (contraintes strictes)
✅ Générer le code d'intégration (3 plateformes)
✅ Valider l'accessibilité CRIPP
✅ Produire la traçabilité JSON

**Ce que l'agent NE doit PAS faire** :
❌ Modifier le skill ou l'algorithme
❌ Créer de nouveaux SVG
❌ Changer la palette de couleurs
❌ Modifier les familles visuelles

**Rôle de l'agent** : EXÉCUTANT du skill (pas concepteur)

---

## 🚀 Lancement de l'agent

**Commande** :
```bash
# Dans le projet Kiro
Lancer un agent avec ce prompt et le dossier de travail :
h:\Projet_pdf_excel\Doc Modelisation svg\
```

**Fichiers à charger** :
1. `Skill-CIA-SVG-Integration\SKILL.md`
2. `Skill-CIA-SVG-Integration\MAPPING-CIA-SVG.md`
3. `Skill-CIA-SVG-Integration\LEXIQUE-VISUEL.md`
4. `Skill-CIA-SVG-Integration\SVG-CATALOG-REFERENCE.json`

---

**Version** : 1.0  
**Date** : 6 décembre 2024  
**Dossier de travail** : `h:\Projet_pdf_excel\Doc Modelisation svg\`
