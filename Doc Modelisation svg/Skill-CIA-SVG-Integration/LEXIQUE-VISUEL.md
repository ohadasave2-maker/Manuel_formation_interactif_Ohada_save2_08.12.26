# Lexique Visuel - Skill CIA-SVG-Integration

**Version** : 1.0  
**Date** : 6 décembre 2024

Ce lexique définit la terminologie utilisée dans le skill d'intégration SVG pour la formation CIA.

---

## 🎨 Terminologie SVG

### SVG (Scalable Vector Graphics)
Format de fichier graphique vectoriel basé sur XML, redimensionnable sans perte de qualité. Utilisé pour créer des schémas pédagogiques éditables et accessibles.

**Exemple** :
```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
  <!-- contenu graphique -->
</svg>
```

---

### viewBox
Définit le système de coordonnées et la zone visible du SVG. Format : `x y largeur hauteur`.

**Standard CIA** : `viewBox="0 0 800 450"` (ratio 16:9)

**Exemple** :
```xml
<svg viewBox="0 0 800 450">
  <!-- Les coordonnées vont de (0,0) en haut à gauche à (800,450) en bas à droite -->
</svg>
```

---

### Nœud
Élément graphique principal représentant un concept ou une entité dans le schéma. Peut être un cercle, un rectangle, un segment de diagramme, etc.

**Types de nœuds** :
- **Cercle** : `<circle cx="100" cy="100" r="50">`
- **Rectangle** : `<rect x="100" y="100" width="200" height="100" rx="24">` (rx pour arrondi)
- **Segment** : `<path d="M ... A ... Z">` (arc de cercle, camembert)

**Comptage des nœuds** :
- **Nœuds déclarés** : valeur `data-nodes` (approximation)
- **Nœuds réels** : comptage des éléments graphiques répétés (utilisé dans le catalogue)

**Exemple** :
```xml
<!-- 3 nœuds : 3 rectangles arrondis représentant 3 concepts -->
<rect x="100" y="50" width="200" height="80" rx="24" fill="#E0485A"/>
<rect x="100" y="180" width="200" height="80" rx="24" fill="#E0485A"/>
<rect x="100" y="310" width="200" height="80" rx="24" fill="#E0485A"/>
```

---

### Zone de texte
Élément `<text>` ou `<tspan>` contenant du texte éditable dans le SVG.

**Attributs clés** :
- `x`, `y` : Position en pixels
- `font-size` : Taille de la police (12-20px typiquement)
- `text-anchor` : Alignement (`start`, `middle`, `end`)
- `fill` : Couleur du texte
- `font-weight` : Épaisseur (400 normal, 700 gras)

**Exemple** :
```xml
<text x="400" y="225" text-anchor="middle" font-size="18" font-weight="700" fill="#1E293B">
  Concept principal
</text>
```

---

### Zone de texte estimatedWidth
Largeur disponible en pixels pour le texte dans une zone, calculée selon :
- **Position** : Distance jusqu'au bord du viewBox
- **Ancrage** : `start` (espace à droite), `middle` (moitié du viewBox), `end` (espace à gauche)

**Formule** :
```
start: estimatedWidth = viewBoxWidth - x - marge(20px)
middle: estimatedWidth = viewBoxWidth * 0.5
end: estimatedWidth = x
```

**Contrainte de longueur** :
```
caractères_max = estimatedWidth / (fontSize * 0.6)
```

**Exemple** :
```json
{
  "x": 370,
  "y": 83,
  "fontSize": 15,
  "textAnchor": "start",
  "estimatedWidth": 410,
  "caractères_max": 45
}
```

---

## 🎨 Familles visuelles

### Famille
Catégorie de structure graphique déterminée par l'analyse automatique du SVG. Chaque famille a une logique visuelle spécifique adaptée à certains types de contenus pédagogiques.

---

### hub
**Structure** : Élément central entouré de nœuds satellites reliés par des lignes.

**Caractéristiques** :
- Cercle central avec rayon > 70px
- Lignes pointillées ou pleines vers les satellites
- Adaptée aux contenus **centralisés** (1 concept → plusieurs aspects)

**Exemples CIA** :
- Sources de risques → Risque central
- Responsabilités du comité d'audit → Comité au centre
- Composantes COSO → Environnement de contrôle central

**Scalable** : ✅ Oui (ajout de satellites sans recalcul)

**SVG disponibles** : 4

---

### timeline
**Structure** : Ligne horizontale ou verticale avec points/cercles représentant des étapes séquentielles.

**Caractéristiques** :
- Ligne polyline `<polyline points="...">` ou `<line>`
- Cercles (r=3-6px) régulièrement espacés
- Flèches optionnelles indiquant la direction
- Adaptée aux contenus **séquentiels** (phases, processus, chronologie)

**Exemples CIA** :
- 5 phases de mission d'audit
- Cycle de traitement du risque
- Processus de validation du rapport

**Scalable** : ✅ Oui (ajout d'étapes en respectant l'espacement)

**SVG disponibles** : 23

---

### pyramide
**Structure** : Trapèzes empilés verticalement, du plus large (bas) au plus étroit (haut).

**Caractéristiques** :
- Polygons `<polygon>` ou paths `<path>` formant des niveaux
- Hiérarchie visuelle claire (base → sommet)
- Adaptée aux contenus **hiérarchiques** (niveaux, priorisation)

**Exemples CIA** :
- 5 composantes COSO
- 3 lignes de défense
- IPPF (Cadre de Référence International)
- Niveaux de recommandations (Critique, Majeur, Mineur)

**Scalable** : ❌ Non (géométrie fixe, angles dépendent du nombre de niveaux)

**SVG disponibles** : 30

---

### grille
**Structure** : Rectangles ou cartes alignés en lignes/colonnes.

**Caractéristiques** :
- Rectangles `<rect>` avec espacement régulier
- Disposition matricielle (2×2, 3×2, 4×2, etc.)
- Adaptée aux contenus **matriciels** (catégories, critères, comparaisons multiples)

**Exemples CIA** :
- 4 principes de déontologie IIA
- Matrice impact/probabilité (risques)
- COSO ERM (8 composantes)
- Types de contrôles (3×2)

**Scalable** : ✅ Oui si espacement régulier (détecté automatiquement)

**SVG disponibles** : 24

---

### comparaison
**Structure** : 2 cercles ou rectangles côte à côte avec texte comparatif.

**Caractéristiques** :
- Exactement 2 nœuds principaux
- Connexions optionnelles (courbes, flèches)
- Adaptée aux contenus **comparatifs** (versus, opposition, dualité)

**Exemples CIA** :
- Préventif vs Détectif
- Évaluation qualitative vs quantitative
- Indépendance vs Objectivité
- Manuel vs Automatisé

**Scalable** : ❌ Non (fixé à 2 éléments)

**SVG disponibles** : 12

---

### cycle
**Structure** : Cercle ou anneau segmenté avec flèches indiquant une boucle.

**Caractéristiques** :
- Chemins `<path>` avec arcs `A` formant un cercle
- Flèches de retour au point de départ
- Adaptée aux contenus **cycliques** (amélioration continue, boucles itératives)

**Exemples CIA** :
- Cycle PDCA (Plan-Do-Check-Act)
- ISO 31000 (processus de gestion des risques)
- Cycle de suivi des actions

**Scalable** : ❌ Non (géométrie circulaire fixe)

**SVG disponibles** : 9

---

### venn
**Structure** : Cercles qui se chevauchent avec zones d'intersection.

**Caractéristiques** :
- Cercles `<circle>` avec `opacity` ou `clip-path`
- Zones d'intersection colorées
- Adaptée aux contenus de **recoupement** (intersections, dépendances)

**Exemples CIA** :
- Triangle GRC (Gouvernance, Risque, Conformité)
- Interaction entre 3 lignes de défense
- COSO vs ISO (comparaison de frameworks)

**Scalable** : ❌ Non (géométrie d'intersection complexe)

**SVG disponibles** : 3

---

### flux-chevrons
**Structure** : Flèches ou chevrons reliés en séquence.

**Caractéristiques** :
- Polygons `<polygon>` en forme de flèches
- Polylines `<polyline>` avec `marker-end="arrow"`
- Adaptée aux contenus de **flux** (processus, transformation, enchaînement)

**Exemples CIA** :
- Processus d'identification des risques
- Validation et communication du rapport
- Flux d'information dans l'audit

**Scalable** : ✅ Oui (ajout d'étapes sans recalcul)

**SVG disponibles** : 3

---

### arbre
**Structure** : Hiérarchie avec branches (lignes verticales/horizontales).

**Caractéristiques** :
- Rectangles `<rect>` à plusieurs niveaux verticaux (y différents)
- Lignes `<line>` ou polylines reliant les niveaux
- Adaptée aux contenus **d'arborescence** (organigramme, hiérarchie organisationnelle)

**Exemples CIA** :
- Rattachement hiérarchique de l'audit
- Structure du département d'audit
- Escalade des actions d'audit

**Scalable** : ✅ Oui (ajout de branches modulaire)

**SVG disponibles** : 2

---

### cartes
**Structure** : Rectangles espacés avec ombre portée (effet "carte").

**Caractéristiques** :
- Rectangles `<rect>` avec `filter` et `feDropShadow`
- Espacement généreux entre les cartes
- Adaptée aux contenus **documentaires** (sections, composantes indépendantes)

**Exemples CIA** :
- Sections de la charte d'audit
- GTAG (Guides technologiques)
- Structure du rapport d'audit

**Scalable** : ✅ Oui (ajout de cartes sans contrainte géométrique)

**SVG disponibles** : 1

---

### jauge
**Structure** : Arc de cercle avec indicateur (aiguille ou remplissage progressif).

**Caractéristiques** :
- Path `<path>` formant un arc (angle variable)
- Indicateur visuel de niveau (%, ratio)
- Adaptée aux contenus de **mesure** (progression, maturité)

**Exemples CIA** :
- Niveau de maturité du contrôle interne
- Appétit vs tolérance au risque
- Couverture de l'univers d'audit

**Scalable** : ❌ Non (géométrie angulaire fixe)

**SVG disponibles** : 0 (aucun dans le catalogue actuel)

---

### autre
**Catégorie fourre-tout** pour les SVG ne correspondant à aucune famille spécifique.

**Caractéristiques** : Variables

**Usage** : Examiné manuellement lors de la sélection automatique. Peut convenir pour des concepts CIA uniques sans structure logique claire.

**SVG disponibles** : 67

---

## 🎨 Propriétés techniques

### Scalable
**Définition** : Un SVG est **scalable** s'il permet d'ajouter ou de retirer des nœuds sans recalcul géométrique complexe.

**Scalable ✅** :
- **hub** : ajout de satellites autour du centre
- **timeline** : ajout d'étapes en respectant l'espacement
- **flux-chevrons** : ajout de flèches en séquence
- **grille** (si espacement régulier) : ajout de cellules en ligne/colonne
- **arbre** : ajout de branches
- **cartes** : ajout de cartes indépendantes

**Non scalable ❌** :
- **pyramide** : angles des trapèzes dépendent du nombre de niveaux
- **cycle** : géométrie circulaire fermée
- **venn** : zones d'intersection complexes
- **comparaison** : fixé à 2 éléments
- **jauge** : angle de l'arc fixe

**Utilisation** :
- Si `scalable: true` → Adaptation facilitée pour nombre d'éléments variable
- Si `scalable: false` → Nombre d'éléments doit correspondre exactement (±1 tolérance)

---

### Alerte
**Définition** : Problème détecté lors de l'analyse du SVG.

**Types d'alertes** :

#### `texte-converti-tracés`
⚠️ **Bloquant** : Le texte est converti en chemins `<path>` au lieu de balises `<text>`.

**Impact** :
- ❌ Impossible de modifier le texte programmatiquement
- ❌ Non conforme CRIPP (accessibilité)
- ❌ Poids de fichier augmenté

**Traitement** :
- Exclure de la sélection automatique
- Ou utiliser en l'état si aucun autre choix et texte générique acceptable

---

#### `poids-excessif-XXko`
⚠️ **Modéré** : Fichier > 50 Ko.

**Impact** :
- ⚠️ Chargement lent sur plateformes e-learning
- ⚠️ Risque de non-affichage sur certains navigateurs

**Traitement** :
- Optimiser (supprimer métadonnées, simplifier tracés)
- Ou accepter si qualité visuelle critique

---

#### `police-non-conforme`
⚠️ **Mineur** : Police hors liste standard (Inter, Segoe UI, Arial, sans-serif).

**Impact** :
- ⚠️ Affichage avec police de fallback
- ⚠️ Risque de décalage typographique

**Traitement** :
- Remplacer par `font-family="Inter, Segoe UI, Arial, sans-serif"`

---

### Hash
**Définition** : Empreinte SHA-256 (16 caractères) du contenu SVG (sans espaces).

**Usage** :
- Détection des doublons
- Vérification d'intégrité

**Exemple** : `"hash": "bdc13c06c628ca01"`

---

## 🎨 Palette de couleurs CIA

### Couleurs officielles
```
#E0485A  - Rouge principal (titres, éléments importants)
#F06A7A  - Rouge secondaire (nuances, dégradés)
#FDECEF  - Rose pâle (arrière-plans, surlignages)
#1E293B  - Bleu foncé (texte principal)
#64748B  - Gris moyen (texte secondaire, descriptions)
#F3F4F6  - Gris très clair (arrière-plans neutres)
```

### Usage typique dans les SVG

| Élément | Couleur | Usage |
|---------|---------|-------|
| **Titre principal** | `#1E293B` | Concept central, en-tête |
| **Nœuds / Formes** | `#E0485A`, `#F06A7A` | Rectangles, cercles, segments |
| **Arrière-plans nœuds** | `#FDECEF` | Remplissage doux |
| **Texte secondaire** | `#64748B` | Descriptions, explications |
| **Arrière-plan SVG** | `#FFFFFF` ou `#F3F4F6` | Fond global |

### Dégradés
```xml
<defs>
  <linearGradient id="grad-rouge" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stop-color="#E0485A"/>
    <stop offset="100%" stop-color="#F06A7A"/>
  </linearGradient>
</defs>
<rect fill="url(#grad-rouge)" ... />
```

### Écarts détectés
Le catalogue signale les couleurs hors palette avec leur **distance euclidienne RGB** :

**Exemple** :
```json
{
  "color": "#F78CA0",
  "closestPalette": "#F06A7A",
  "distance": 51
}
```

**Traitement** :
- Distance < 50 : Acceptable (nuance proche)
- Distance ≥ 50 : Remplacer par la couleur palette lors de l'adaptation

---

## 🎨 Polices de caractères

### Standard CIA
```
font-family="Inter, Segoe UI, Arial, sans-serif"
```

**Hiérarchie de fallback** :
1. **Inter** (préféré, moderne, lisible)
2. **Segoe UI** (Windows)
3. **Arial** (universel)
4. **sans-serif** (générique)

### Tailles de police

| Usage | Taille | Font-weight | Couleur |
|-------|--------|-------------|---------|
| **Titre principal** | 18-20px | 700 (bold) | #1E293B |
| **Libellés d'éléments** | 14-16px | 700 (bold) | #1E293B |
| **Descriptions** | 12-13px | 400 (normal) | #64748B |
| **Numérotation** | 14px | 700 (bold) | #E0485A |

---

## 🎨 Accessibilité (CRIPP)

### CRIPP
**Critères de Référence pour l'Insertion Pédagogique et Professionnelle**

Normes d'accessibilité pour les contenus pédagogiques, dérivées de WCAG 2.1.

---

### Balises d'accessibilité SVG

#### `<title>`
**Obligatoire** : Description courte du schéma (max 50 caractères).

```xml
<svg>
  <title id="svg-title-unique">Schéma : 3 lignes de défense</title>
  <!-- ... -->
</svg>
```

---

#### `role="img"`
**Obligatoire** : Indique que le SVG est une image.

```xml
<svg role="img" aria-labelledby="svg-title-unique">
  <!-- ... -->
</svg>
```

---

#### `aria-labelledby`
**Obligatoire** : Lie le SVG à son `<title>`.

```xml
<svg role="img" aria-labelledby="svg-title-3lignes">
  <title id="svg-title-3lignes">Schéma : 3 lignes de défense</title>
  <!-- ... -->
</svg>
```

---

#### `<desc>` (optionnel)
Description longue pour contexte détaillé.

```xml
<svg>
  <title>3 lignes de défense</title>
  <desc>
    Ce schéma illustre les 3 lignes de défense : 
    1ère ligne (Management opérationnel), 
    2e ligne (Fonctions de contrôle : Risque, Conformité), 
    3e ligne (Audit interne).
  </desc>
  <!-- ... -->
</svg>
```

---

### Contraste couleurs

**Norme WCAG** :
- **AA** : ratio ≥ 4.5:1 (texte normal), ≥ 3:1 (texte large 18px+)
- **AAA** : ratio ≥ 7:1 (texte normal), ≥ 4.5:1 (texte large)

**Palette CIA** (conformité) :
- `#1E293B` sur `#FFFFFF` : **15.8:1** ✅ AAA
- `#64748B` sur `#FFFFFF` : **5.7:1** ✅ AA
- `#E0485A` sur `#FFFFFF` : **5.3:1** ✅ AA

---

## 📚 Glossaire CIA

### CIA
**Certified Internal Auditor** - Certification professionnelle d'auditeur interne délivrée par l'IIA.

---

### IIA
**Institute of Internal Auditors** - Organisation professionnelle mondiale des auditeurs internes.

---

### IPPF
**International Professional Practices Framework** - Cadre de référence international des pratiques d'audit interne.

---

### COSO
**Committee of Sponsoring Organizations** - Framework de contrôle interne (5 composantes, 17 principes).

---

### GTAG
**Global Technology Audit Guide** - Guides technologiques de l'IIA pour l'audit des SI.

---

### CRIPP
**Critères de Référence pour l'Insertion Pédagogique et Professionnelle** - Normes d'accessibilité pédagogique (dérivées WCAG).

---

**Version** : 1.0 | **Dernière mise à jour** : 6 décembre 2024 | **Auteur** : Système d'analyse SVG CIA
