# 🎥 Guide d'Intégration - Vidéos CIA sur Page Login

## 🎯 Objectif de ce Guide

Transformer la page de connexion E-audit en **page de fond immersive pour vos vidéos d'examen CIA** avec rotation automatique des vidéos et expérience plein écran.

---

## ✅ Checklist Rapide (5 Minutes)

```
[ ] 1. Préparer vos vidéos MP4
[ ] 2. Les placer dans public/assets/login-videos/
[ ] 3. Modifier le tableau LOGIN_BACKGROUND_VIDEOS
[ ] 4. Vérifier l'image de fallback personna.jpg
[ ] 5. Tester avec npm run dev
```

---

## 📂 Étape 1 : Préparer vos Vidéos

### Formats Recommandés

| Propriété | Valeur |
|-----------|--------|
| **Format** | MP4 (H.264) |
| **Résolution** | 1920x1080 (Full HD) |
| **Ratio** | 16:9 |
| **Taille** | 10-50 MB par vidéo |
| **FPS** | 24-30 fps |
| **Bitrate** | 3-6 Mbps |
| **Audio** | Facultatif (sera muted) |

### Compression Recommandée (ffmpeg)

Si vos vidéos sont trop volumineuses :

```bash
# Installer ffmpeg (si pas déjà fait)
# Windows: choco install ffmpeg
# Mac: brew install ffmpeg

# Compresser une vidéo
ffmpeg -i cia_original.mp4 \
  -vcodec libx264 \
  -crf 23 \
  -preset medium \
  -vf scale=1920:1080 \
  -acodec aac \
  -b:a 128k \
  cia_compressed.mp4
```

**Paramètres expliqués :**
- `-crf 23` : Qualité (18=excellent, 28=moyen, 23=bon compromis)
- `-preset medium` : Vitesse d'encodage
- `-vf scale=1920:1080` : Redimensionner à Full HD
- `-acodec aac -b:a 128k` : Compression audio

---

## 📁 Étape 2 : Structure des Fichiers

### Arborescence Requise

```
aionui-all_ok_save-09.12.26/
├── public/
│   ├── assets/
│   │   ├── login-videos/           ← Créer ce dossier
│   │   │   ├── cia_intro.mp4       ← Vos vidéos ici
│   │   │   ├── cia_module1.mp4
│   │   │   ├── cia_module2.mp4
│   │   │   ├── cia_module3.mp4
│   │   │   └── ...
│   │   │
│   │   └── personna.jpg            ← Image de fallback
│   │
│   └── logo.png                    ← Logo E-audit
│
└── src/
    └── client/
        └── components/
            └── LoginView.tsx       ← Fichier à modifier
```

### Créer le Dossier

```bash
# PowerShell / CMD
cd aionui-all_ok_save-09.12.26
mkdir public\assets\login-videos

# Copier vos vidéos
copy C:\chemin\vers\vos\videos\*.mp4 public\assets\login-videos\
```

---

## ✏️ Étape 3 : Modifier LoginView.tsx

### Localiser la Configuration Vidéo

Ouvrir `src/client/components/LoginView.tsx`, **ligne ~16** :

```typescript
// CONFIGURATION ACTUELLE (1 vidéo)
const LOGIN_BACKGROUND_VIDEOS = ['/assets/login-videos/login_bg_01.mp4'];
```

### Ajouter Vos Vidéos CIA

**Remplacer par :**

```typescript
// NOUVELLE CONFIGURATION (Vos vidéos CIA)
const LOGIN_BACKGROUND_VIDEOS = [
  '/assets/login-videos/cia_intro.mp4',
  '/assets/login-videos/cia_module1.mp4',
  '/assets/login-videos/cia_module2.mp4',
  '/assets/login-videos/cia_module3.mp4',
  // Ajouter autant de vidéos que nécessaire
];
```

**Conventions de nommage recommandées :**
- `cia_intro.mp4` : Vidéo d'introduction
- `cia_module1.mp4`, `cia_module2.mp4`, ... : Modules thématiques
- `cia_exam_practice.mp4` : Pratiques d'examen
- `cia_tips.mp4` : Conseils et astuces

---

## 🧪 Étape 4 : Tester l'Intégration

### Lancer le Serveur de Développement

```bash
# Dans le terminal
cd aionui-all_ok_save-09.12.26
npm run dev
```

**Résultat attendu :**
```
VITE v6.4.1  ready in 324 ms

➜  Local:   http://localhost:5173/
➜  Network: http://192.168.1.100:5173/
```

### Ouvrir dans le Navigateur

1. Ouvrir http://localhost:5173/
2. ✅ La première vidéo devrait démarrer automatiquement
3. ✅ Le mode plein écran devrait s'activer
4. ✅ La vidéo tourne en boucle (ou passe à la suivante)

### Vérifications

| Test | Comment Vérifier |
|------|------------------|
| **Vidéo joue** | Observer le mouvement à l'écran |
| **Autoplay** | Pas besoin de clic pour démarrer |
| **Fullscreen** | Navigateur en mode plein écran |
| **Rotation** | Attendre la fin de la première vidéo |
| **Fallback** | Désactiver réseau → voir personna.jpg |
| **Formulaire visible** | Card blanche centrée par-dessus |

---

## 🔧 Personnalisations Avancées

### 1. Désactiver la Rotation (Vidéo Unique en Boucle)

Si vous voulez qu'**une seule vidéo** tourne en boucle :

```typescript
const LOGIN_BACKGROUND_VIDEOS = ['/assets/login-videos/cia_full_course.mp4'];
```

Le composant détecte automatiquement et active `loop={true}`.

---

### 2. Changer l'Image de Fallback

Remplacer `public/assets/personna.jpg` par votre image, **ou** modifier LoginView.tsx ligne ~514 :

```tsx
// AVANT
<img src='/assets/personna.jpg' alt='' ... />

// APRÈS
<img src='/assets/cia_poster.jpg' alt='' ... />
```

**Spécifications image :**
- Format : JPG ou PNG
- Résolution : 1920x1080 minimum
- Poids : < 500 KB (optimisée)

---

### 3. Ajuster l'Overlay (Transparence du Dégradé)

Pour rendre la vidéo **plus visible** (formulaire moins opaque), modifier ligne ~517 :

```tsx
// AVANT (Overlay sombre 68%-58%-52%)
<div className='absolute inset-0 bg-gradient-to-br from-[#2A0602]/68 via-[#6B1102]/58 to-[#821807]/52' />

// APRÈS (Overlay plus clair 40%-30%-20%)
<div className='absolute inset-0 bg-gradient-to-br from-[#2A0602]/40 via-[#6B1102]/30 to-[#821807]/20' />
```

**Valeurs d'opacité :**
- `/68` → 68% d'opacité
- `/40` → 40% d'opacité (vidéo plus visible)
- `/80` → 80% d'opacité (vidéo moins visible)

---

### 4. Désactiver le Mode Plein Écran

Si vous préférez que l'application **ne passe pas en fullscreen automatiquement** :

Dans `LoginView.tsx`, **commenter les lignes 127-150** :

```typescript
// useEffect(() => {
//   if (isModal || exitedSite) return;
//
//   const tryEnterFullscreen = () => {
//     if (document.fullscreenElement) return;
//     const rootEl = document.documentElement;
//     if (typeof rootEl.requestFullscreen === 'function') {
//       void rootEl.requestFullscreen().catch(() => {
//         // Browsers may require a user gesture
//       });
//     }
//   };
//
//   tryEnterFullscreen();
//
//   const handleFirstGesture = ...
//   ...
// }, [isModal, exitedSite]);
```

---

### 5. Changer la Vitesse de Transition entre Vidéos

Modifier la classe CSS de transition ligne ~538 :

```tsx
// AVANT (Transition 500ms)
className={`... transition-opacity duration-500 ${videoReady ? 'opacity-100' : 'opacity-0'}`}

// APRÈS (Transition 1000ms = 1 seconde)
className={`... transition-opacity duration-1000 ${videoReady ? 'opacity-100' : 'opacity-0'}`}
```

**Valeurs possibles :**
- `duration-300` → 300ms (rapide)
- `duration-500` → 500ms (normal)
- `duration-1000` → 1 seconde (lent)
- `duration-2000` → 2 secondes (très lent)

---

## 🐛 Dépannage (Troubleshooting)

### ❌ Problème : Les vidéos ne se chargent pas

**Symptômes :**
- Seule l'image `personna.jpg` s'affiche
- Console browser : erreur 404

**Solutions :**

1. **Vérifier le chemin des fichiers**
   ```bash
   ls public/assets/login-videos/
   # Doit afficher vos fichiers .mp4
   ```

2. **Vérifier l'orthographe dans le code**
   ```typescript
   // ⚠️ Sensible à la casse !
   '/assets/login-videos/CIA_intro.mp4'  // ❌ Si fichier = cia_intro.mp4
   '/assets/login-videos/cia_intro.mp4'  // ✅ Correct
   ```

3. **Redémarrer le serveur Vite**
   ```bash
   # Ctrl+C pour arrêter
   npm run dev
   ```

---

### ❌ Problème : Autoplay ne fonctionne pas

**Symptômes :**
- Vidéo figée
- Besoin de cliquer pour démarrer

**Solutions :**

1. **Vérifier que `muted={true}` est présent** (ligne ~492)
   ```tsx
   <video muted autoPlay ... />
   ```
   > Les navigateurs bloquent l'autoplay avec son

2. **Ouvrir dans un navigateur compatible**
   - ✅ Chrome 90+
   - ✅ Firefox 88+
   - ✅ Edge 90+
   - ⚠️ Safari peut bloquer autoplay dans certains cas

3. **Vérifier la console navigateur**
   - F12 → Console
   - Chercher messages d'erreur liés à "autoplay"

---

### ❌ Problème : Vidéos trop lourdes, chargement lent

**Symptômes :**
- Délai avant affichage de la vidéo
- Saccades lors de la lecture

**Solutions :**

1. **Compresser les vidéos avec ffmpeg** (voir Étape 1)

2. **Réduire la résolution**
   ```bash
   ffmpeg -i input.mp4 -vf scale=1280:720 -crf 23 output.mp4
   # De 1920x1080 → 1280x720 (HD Ready)
   ```

3. **Utiliser moins de vidéos**
   ```typescript
   // Limiter à 2-3 vidéos au lieu de 10
   const LOGIN_BACKGROUND_VIDEOS = [
     '/assets/login-videos/cia_intro.mp4',
     '/assets/login-videos/cia_highlights.mp4',
   ];
   ```

---

### ❌ Problème : Fullscreen ne s'active pas

**Symptômes :**
- Application reste en mode fenêtre
- Navigateur ne passe pas en plein écran

**Solutions :**

1. **Autoriser le fullscreen dans le navigateur**
   - Vérifier qu'aucune extension (adblocker) ne bloque
   - Paramètres navigateur → Autorisations → Plein écran

2. **Geste utilisateur requis**
   - Le code tente d'activer sur premier clic/touche
   - Cliquer n'importe où sur la page au chargement

3. **Tester sur un autre navigateur**

---

### ❌ Problème : Erreur TypeScript après modification

**Symptômes :**
```
Error: Type 'string' is not assignable to type '...'
```

**Solutions :**

1. **Vérifier la syntaxe du tableau**
   ```typescript
   // ❌ Virgule manquante
   const LOGIN_BACKGROUND_VIDEOS = [
     '/assets/login-videos/video1.mp4'
     '/assets/login-videos/video2.mp4'
   ];
   
   // ✅ Correct
   const LOGIN_BACKGROUND_VIDEOS = [
     '/assets/login-videos/video1.mp4',
     '/assets/login-videos/video2.mp4',
   ];
   ```

2. **Redémarrer TypeScript dans VSCode**
   - Ctrl+Shift+P → "TypeScript: Restart TS Server"

---

## 📊 Exemple de Configuration Complète

### Scénario : 5 Modules CIA + Intro

```typescript
// LoginView.tsx, ligne ~16
const LOGIN_BACKGROUND_VIDEOS = [
  '/assets/login-videos/cia_welcome.mp4',       // 15s - Intro générale
  '/assets/login-videos/cia_module1_risk.mp4',  // 45s - Gestion des risques
  '/assets/login-videos/cia_module2_control.mp4', // 45s - Contrôle interne
  '/assets/login-videos/cia_module3_govern.mp4', // 45s - Gouvernance
  '/assets/login-videos/cia_module4_tech.mp4',  // 45s - Technologie
  '/assets/login-videos/cia_exam_tips.mp4',     // 30s - Conseils d'examen
];

// Total: ~3min 45s de contenu en rotation
```

**Comportement :**
1. User arrive → `cia_welcome.mp4` joue (15s)
2. Fin vidéo → Transition → `cia_module1_risk.mp4` (45s)
3. Continue jusqu'à `cia_exam_tips.mp4`
4. Après dernière vidéo → Retour à `cia_welcome.mp4`
5. Rotation infinie tant que user est sur la page

---

## 🎓 Bonnes Pratiques

### ✅ DO (À Faire)

- ✅ Compresser les vidéos avant intégration
- ✅ Tester sur connexion lente (DevTools → Throttling)
- ✅ Prévoir une image de fallback attractive
- ✅ Limiter à 5-7 vidéos max pour éviter surcharge
- ✅ Nommer les vidéos de façon cohérente (`cia_module1`, `cia_module2`, ...)
- ✅ Vérifier que les vidéos sont en 16:9

### ❌ DON'T (À Éviter)

- ❌ Vidéos > 100 MB (trop lourdes)
- ❌ Vidéos en 4K (overkill pour background)
- ❌ 20+ vidéos dans le tableau (impact performance)
- ❌ Audio activé (sera muted de toute façon)
- ❌ Formats exotiques (WebM, AVI, MOV → utiliser MP4)

---

## 📱 Compatibilité Mobile

### Limitations iOS/Android

⚠️ **Mode fullscreen limité sur mobile :**
- Safari iOS ne supporte pas `document.requestFullscreen()`
- L'utilisateur doit manuellement passer en plein écran

**Comportement attendu :**
- ✅ Vidéos jouent correctement
- ✅ Formulaire reste utilisable
- ⚠️ Fullscreen nécessite action manuelle utilisateur

### Optimisations Mobile

**Réduire la taille des vidéos pour mobile :**

```bash
# Version mobile optimisée (720p, bitrate réduit)
ffmpeg -i cia_desktop.mp4 \
  -vf scale=1280:720 \
  -b:v 2M \
  -crf 25 \
  cia_mobile.mp4
```

**Détection et chargement conditionnel** (optionnel) :

```typescript
// Dans LoginView.tsx, ligne ~16
const isMobile = /iPhone|iPad|Android/i.test(navigator.userAgent);

const LOGIN_BACKGROUND_VIDEOS = isMobile 
  ? ['/assets/login-videos/cia_intro_mobile.mp4'] // 1 vidéo légère
  : [ // Toutes les vidéos desktop
      '/assets/login-videos/cia_intro.mp4',
      '/assets/login-videos/cia_module1.mp4',
      // ...
    ];
```

---

## 📈 Métriques de Performance

### Objectifs de Performance

| Métrique | Cible | Comment Mesurer |
|----------|-------|----------------|
| **First Video Paint** | < 2s | DevTools → Network → voir chargement première vidéo |
| **Transition Vidéos** | < 500ms | Observer fluidité entre vidéos |
| **Poids Total Vidéos** | < 300 MB | Additionner tailles fichiers MP4 |
| **FPS Vidéo** | 24-30 fps | VLC → Outils → Informations sur les codecs |

### Tester la Performance

```bash
# Chrome DevTools
F12 → Network → Throttling: "Slow 3G"
Recharger la page
Observer le temps de chargement première vidéo
```

**Résultats acceptables :**
- ✅ Slow 3G : Fallback image s'affiche immédiatement
- ✅ Slow 3G : Première vidéo charge en < 10s
- ✅ Fast 3G / 4G : Première vidéo charge en < 3s

---

## 🎉 Validation Finale

### Checklist de Validation

Avant de considérer l'intégration terminée :

```
[ ] Vidéos jouent automatiquement au chargement
[ ] Transition fluide entre vidéos (opacity fade)
[ ] Image de fallback s'affiche si erreur vidéo
[ ] Formulaire de connexion reste lisible par-dessus
[ ] Mode fullscreen s'active (ou instruction utilisateur)
[ ] Testé sur Chrome, Firefox, Edge
[ ] Testé sur mobile (iOS ou Android)
[ ] Testé avec connexion lente (Slow 3G)
[ ] Aucune erreur dans la console navigateur
[ ] Toutes les vidéos ont été visionnées au moins 1x
```

---

## 📞 Support & Ressources

### Documentation Complète

- **[README.md](./README.md)** : Vue d'ensemble et quick start
- **[ARCHITECTURE_LOGIN_COMPONENT.md](./ARCHITECTURE_LOGIN_COMPONENT.md)** : Architecture technique détaillée
- **[DIAGRAMME_ARCHITECTURE.md](./DIAGRAMME_ARCHITECTURE.md)** : Diagrammes et flux de données
- **[GUIDE_INTEGRATION_VIDEOS_CIA.md](./GUIDE_INTEGRATION_VIDEOS_CIA.md)** : Ce guide

### Contact

📱 **WhatsApp** : +225 05 44 13 07 98  
📧 **Email** : (via contact WhatsApp)  
🏷️ **Projet** : E-audit v1.8.25  

---

## 🚀 Prochaines Étapes Recommandées

Après l'intégration réussie des vidéos :

1. **Ajouter des Sous-titres** (optionnel)
   ```html
   <video ...>
     <track kind="subtitles" src="/assets/login-videos/cia_intro_fr.vtt" srclang="fr" label="Français" />
   </video>
   ```

2. **Ajouter un Contrôle de Volume** (si audio activé)
   ```tsx
   const [volume, setVolume] = useState(0.5);
   <video muted={false} volume={volume} ... />
   ```

3. **Analytics sur les Vidéos**
   ```typescript
   onEnded={() => {
     // Envoyer événement analytics
     gtag('event', 'video_complete', {
       video_name: videos[activeVideoIndex]
     });
   }}
   ```

4. **Préchargement de la Vidéo Suivante**
   ```typescript
   useEffect(() => {
     const nextIndex = (activeVideoIndex + 1) % videos.length;
     const nextVideo = new Video();
     nextVideo.src = videos[nextIndex];
     nextVideo.preload = 'auto';
   }, [activeVideoIndex]);
   ```

---

**🎊 Félicitations ! Votre page login avec vidéos CIA est prête ! 🎊**
