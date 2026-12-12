# 🎥 Documentation Page Login - Vidéo Examen CIA

## 📁 Contenu du Dossier

Ce dossier contient tous les fichiers nécessaires pour comprendre et utiliser le composant de connexion E-audit comme **page de fond pour vos vidéos d'examen CIA**.

```
📂 Doc page login - video examen CIA/
├── 📄 LoginView.tsx                      # Composant React principal (520 lignes)
├── 📄 LogoShootingStar.tsx               # Logo animé avec effet orbital
├── 📄 api.ts                             # Module API d'authentification
├── 📄 types.ts                           # Définitions TypeScript
├── 📘 ARCHITECTURE_LOGIN_COMPONENT.md    # Documentation technique complète
└── 📋 README.md                          # Ce fichier
```

---

## 🎯 Objectif

Utiliser le composant `LoginView` comme **page d'accueil immersive** avec :

✅ **Vidéo de fond en plein écran** automatique  
✅ **Rotation de plusieurs vidéos** (configurables)  
✅ **Formulaire de connexion** élégant par-dessus  
✅ **Fallback image** si les vidéos échouent  
✅ **Mode fullscreen** activé automatiquement  

---

## 🚀 Quick Start - Ajouter vos Vidéos CIA

### Étape 1 : Placer les Vidéos

Copier vos vidéos MP4 dans le dossier projet :

```
public/
  assets/
    login-videos/
      cia_intro.mp4          ← Votre vidéo d'intro
      cia_module1.mp4        ← Module 1
      cia_module2.mp4        ← Module 2
      ...
```

### Étape 2 : Modifier le Code

Dans `LoginView.tsx`, ligne ~16, remplacer :

```typescript
// AVANT
const LOGIN_BACKGROUND_VIDEOS = ['/assets/login-videos/login_bg_01.mp4'];

// APRÈS
const LOGIN_BACKGROUND_VIDEOS = [
  '/assets/login-videos/cia_intro.mp4',
  '/assets/login-videos/cia_module1.mp4',
  '/assets/login-videos/cia_module2.mp4',
];
```

### Étape 3 : Tester

```bash
npm run dev
```

Ouvrir http://localhost:5173 → Les vidéos jouent automatiquement en boucle ! 🎬

---

## 📖 Documentation Détaillée

Consultez **[ARCHITECTURE_LOGIN_COMPONENT.md](./ARCHITECTURE_LOGIN_COMPONENT.md)** pour :

- 🏗️ Structure complète du composant
- 🔧 Toutes les fonctionnalités (authentification multi-méthodes)
- 🎨 Design system et personnalisation
- 🎥 Configuration avancée des vidéos
- 📡 Intégration avec l'API backend
- 🧪 Tests et validation
- 🎓 Bonnes pratiques

---

## 🎨 Aperçu Visuel

```
┌──────────────────────────────────────────────┐
│  🎥 VIDÉO DE FOND (PLEIN ÉCRAN)              │
│                                              │
│       ┌────────────────────────┐             │
│       │  🌟 Logo E-audit       │             │
│       │  ───────────────────   │             │
│       │  Connexion par email   │             │
│       │                        │             │
│       │  📧 Email              │             │
│       │  🔒 Mot de passe       │             │
│       │                        │             │
│       │  [ Suivant ]           │             │
│       └────────────────────────┘             │
│                                              │
│  Nous contacter | Conditions | Confidentialité
└──────────────────────────────────────────────┘
```

---

## 🔑 Fonctionnalités Principales

### 1. Authentification Multi-Méthodes

| Méthode | Description |
|---------|-------------|
| **Email/Identifiant** | Connexion classique |
| **Google** | Connexion via compte Google |
| **Création compte** | Inscription nouveaux utilisateurs |
| **Admin** | Accès spécial éditeur/administrateur |

### 2. Gestion de Session

- ✅ Mémorisation du dernier compte utilisé
- ✅ Bouton "Continuer" pour connexion rapide
- ✅ Option "Rester connecté (30 jours)"

### 3. Mode Plein Écran Automatique

- ✅ Activation automatique au chargement
- ✅ Sortie propre avec bouton "Sortir du site"
- ✅ Écran de confirmation de sortie

### 4. Rotation de Vidéos

- ✅ Lecture automatique en boucle
- ✅ Transition fluide entre vidéos
- ✅ Fallback image si erreur

---

## 📦 Dépendances

```json
{
  "react": "^19.1.0",
  "lucide-react": "^0.577.0"
}
```

---

## 🛠️ Personnalisation Rapide

### Changer les Couleurs

Dans `LoginView.tsx`, chercher et remplacer :

```tsx
// Couleur principale burgundy
bg-[#6B1102] → bg-[VOTRE_COULEUR]

// Couleur texte
text-[#1B1A19] → text-[VOTRE_COULEUR]
```

### Désactiver le Fullscreen

Commenter les lignes 127-150 dans `LoginView.tsx` :

```typescript
// useEffect(() => {
//   tryEnterFullscreen();
// }, []);
```

### Changer le Logo

Remplacer `public/logo.png` par votre logo.

---

## 🎥 Spécifications Vidéos Recommandées

| Propriété | Valeur Recommandée |
|-----------|-------------------|
| **Format** | MP4 (H.264) |
| **Résolution** | 1920x1080 minimum |
| **Ratio** | 16:9 |
| **Taille** | < 50 MB par vidéo |
| **Compression** | CRF 23 (ffmpeg) |
| **Audio** | Optionnel (sera muted) |

### Commande de Compression (ffmpeg)

```bash
ffmpeg -i input.mp4 -vcodec libx264 -crf 23 -preset medium -acodec aac -b:a 128k output.mp4
```

---

## 🧪 Tests Recommandés

- ✅ Chargement avec connexion lente (DevTools → Network → Fast 3G)
- ✅ Fallback image (désactiver les vidéos temporairement)
- ✅ Responsive (Mobile, Tablet, Desktop)
- ✅ Navigateurs (Chrome, Firefox, Safari, Edge)
- ✅ Accessibilité (Navigation clavier, lecteur d'écran)

---

## 📱 Compatibilité

| Navigateur | Support |
|-----------|---------|
| Chrome 90+ | ✅ Full |
| Firefox 88+ | ✅ Full |
| Safari 14+ | ✅ Full |
| Edge 90+ | ✅ Full |
| Mobile (iOS/Android) | ⚠️ Fullscreen limité |

---

## 🚨 Points d'Attention

1. **Autoplay Vidéo** : Nécessite `muted={true}` (politique navigateurs)
2. **Fullscreen Mobile** : Peut nécessiter geste utilisateur manuel
3. **Taille Vidéos** : Optimiser pour éviter temps de chargement long
4. **HTTPS Requis** : Certaines APIs (fullscreen) requièrent HTTPS

---

## 🔗 Intégration dans App.tsx

```tsx
import LoginView from './components/LoginView';
import type { ClientUser } from './types';

function App() {
  const [user, setUser] = useState<ClientUser | null>(null);

  if (!user) {
    return (
      <LoginView 
        onAuthenticated={(authenticatedUser) => {
          setUser(authenticatedUser);
        }}
      />
    );
  }

  return <MainApplication user={user} />;
}
```

---

## 📧 Support

**Contact Développement :**  
📱 WhatsApp : +225 05 44 13 07 98

**Projet :**  
🏷️ E-audit v1.8.25  
📅 Décembre 2026

---

## 📚 Ressources Externes

- [React 19 Documentation](https://react.dev/)
- [Lucide Icons Gallery](https://lucide.dev/icons/)
- [Tailwind CSS](https://tailwindcss.com/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

## ✅ Checklist d'Implémentation

- [ ] Copier les 4 fichiers .tsx/.ts dans votre projet
- [ ] Placer vos vidéos MP4 dans `public/assets/login-videos/`
- [ ] Modifier le tableau `LOGIN_BACKGROUND_VIDEOS`
- [ ] Placer `logo.png` et `personna.jpg` dans `public/assets/`
- [ ] Installer les dépendances : `npm install lucide-react`
- [ ] Tester avec `npm run dev`
- [ ] Vérifier le fallback image en cas d'erreur vidéo
- [ ] Tester sur mobile et différents navigateurs

---

**🎉 Prêt à Utiliser !**

Votre page de connexion avec vidéos CIA est maintenant documentée et prête à l'emploi.
