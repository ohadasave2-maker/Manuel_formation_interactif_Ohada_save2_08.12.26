# 📊 Diagramme d'Architecture - Composant Login

## 🏗️ Vue Structurelle Complète

```
┌──────────────────────────────────────────────────────────────────────┐
│                      COMPOSANT LOGINVIEW.TSX                         │
│                         (520 lignes)                                 │
└──────────────────────────────────────────────────────────────────────┘
                                  │
                    ┌─────────────┴─────────────┐
                    │                           │
         ┌──────────▼─────────┐      ┌─────────▼──────────┐
         │  PROPS EXTERNES    │      │   STATE INTERNE    │
         └────────────────────┘      └────────────────────┘
         │                           │
         │ • onAuthenticated         │ • step (flow state)
         │ • isModal                 │ • username, password
         │ • currentUser             │ • loading, error
         │ • onCloseModal            │ • showPassword
         │                           │ • remember
         │                           │ • activeVideoIndex
         │                           │ • videoReady
         └───────────────────────────┘
```

---

## 🔄 Flux de Données (Data Flow)

```
┌────────────────┐
│  User Action   │  (Click button, Submit form)
└────────┬───────┘
         │
         ▼
┌────────────────┐
│  Event Handler │  (handleEmailSubmit, openGoogleFlowWithAccount)
└────────┬───────┘
         │
         ▼
┌────────────────┐
│   authApi.*    │  (login, register, adminAccess)
└────────┬───────┘
         │
         ▼
┌────────────────┐
│  HTTP Request  │  (POST /api/auth/login)
└────────┬───────┘
         │
         ▼
┌────────────────┐
│  Backend API   │  (Express server.ts)
└────────┬───────┘
         │
         ▼
┌────────────────┐
│   Response     │  ({ success, token, user })
└────────┬───────┘
         │
         ▼
┌────────────────┐
│ setStoredToken │  (localStorage)
└────────┬───────┘
         │
         ▼
┌────────────────┐
│completeAuth()  │  (saveAccountHint + onAuthenticated)
└────────┬───────┘
         │
         ▼
┌────────────────┐
│  Parent App    │  (App.tsx receives authenticated user)
└────────────────┘
```

---

## 🎬 Machine à États (State Machine)

```
                        ┌──────────────┐
                        │   CHOOSER    │  (Page d'accueil)
                        └──────┬───────┘
                               │
         ┌─────────────────────┼─────────────────────┐
         │                     │                     │
         ▼                     ▼                     ▼
  ┌─────────────┐      ┌─────────────┐      ┌─────────────┐
  │EMAIL-LOGIN  │      │GOOGLE-ACCT  │      │   ADMIN     │
  └──────┬──────┘      └──────┬──────┘      └──────┬──────┘
         │                    │                     │
         │                    ▼                     │
         │             ┌─────────────┐              │
         │             │GOOGLE-PASS  │              │
         │             └──────┬──────┘              │
         │                    │                     │
         └────────────────────┴─────────────────────┘
                              │
                              ▼
                     ┌────────────────┐
                     │ AUTHENTICATED  │
                     └────────────────┘
```

**Transitions :**
- Bouton "Retour" → Revient à `chooser`
- Bouton "Créer un compte" → Va à `email-register`
- Submit form → Appel API → `onAuthenticated` si succès

---

## 📦 Dépendances Entre Fichiers

```
┌───────────────────────────────────────────────────────┐
│                   LoginView.tsx                       │
│                   (Composant UI)                      │
└───────────────────┬───────────────────────────────────┘
                    │
         ┌──────────┼──────────┐
         │          │          │
         ▼          ▼          ▼
    ┌────────┐ ┌────────┐ ┌──────────────┐
    │ api.ts │ │types.ts│ │LogoShooting  │
    └────┬───┘ └────────┘ │  Star.tsx    │
         │                └──────────────┘
         │
         ▼
┌──────────────────┐
│  localStorage    │  (eaudit_token, eaudit_recent_account_v1)
└──────────────────┘
         │
         ▼
┌──────────────────┐
│  Backend API     │  (server.ts → /api/auth/*)
└──────────────────┘
```

**Imports dans LoginView.tsx :**
```typescript
import { authApi } from '../api';              // → api.ts
import type { ClientUser } from '../types';    // → types.ts
import LogoShootingStar from './LogoShootingStar'; // → LogoShootingStar.tsx
import { ArrowLeft, Eye, ... } from 'lucide-react'; // → npm package
```

---

## 🎥 Architecture Vidéo Background

```
┌─────────────────────────────────────────────────────┐
│          LAYER 1: Fallback Image (Always Visible)   │
│          <img src="/assets/personna.jpg" />         │
└─────────────────────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────┐
│   LAYER 2: Video Element (Conditional Opacity)      │
│   <video src={videos[activeVideoIndex]} />          │
│   className={videoReady ? 'opacity-100' : 'opacity-0'}
└─────────────────────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────┐
│   LAYER 3: Gradient Overlay (Semi-transparent)      │
│   <div className="bg-gradient-to-br from-[...]" />  │
└─────────────────────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────┐
│   LAYER 4: Login Card (z-10, White background)      │
│   <div className="bg-white rounded-[28px]" />       │
└─────────────────────────────────────────────────────┘
```

**Événements Vidéo :**
```
Video Load → onCanPlay → setVideoReady(true) → opacity-100
Video End  → onEnded   → setActiveVideoIndex(next) → rotate
Video Error→ onError   → setVideoErrorCount++ → try next video
```

---

## 🧩 Composants UI Internes

```
LoginView
├── Background Layer
│   ├── <img> Fallback Image
│   ├── <video> Rotating Videos
│   └── <div> Gradient Overlay
│
├── Card Content (Central)
│   ├── Header (Burgundy Bar)
│   │   ├── LogoShootingStar Component
│   │   ├── <h1> Dynamic Title
│   │   └── <p> Subtitle
│   │
│   ├── Body (White Section)
│   │   ├── Error Alert (Conditional)
│   │   ├── Step: chooser
│   │   │   ├── Saved Account Button
│   │   │   ├── Google Button
│   │   │   ├── Email Button
│   │   │   └── Exit Site Button
│   │   │
│   │   ├── Step: email-login
│   │   │   ├── <input> Username
│   │   │   ├── <input> Password (with Eye toggle)
│   │   │   ├── <checkbox> Remember Me
│   │   │   └── <button> Submit
│   │   │
│   │   ├── Step: email-register
│   │   │   ├── <input> Nom / Prénom
│   │   │   ├── <input> Username
│   │   │   ├── <input> Email (optional)
│   │   │   ├── <input> Password
│   │   │   └── <button> Create Account
│   │   │
│   │   ├── Step: google-account
│   │   │   ├── Saved Google Account Button
│   │   │   ├── <input> Other Google Email
│   │   │   └── <button> Next
│   │   │
│   │   ├── Step: google-password
│   │   │   ├── Google Account Badge
│   │   │   ├── <input> Password
│   │   │   └── <button> Submit
│   │   │
│   │   └── Step: admin
│   │       ├── <input> Admin Passcode
│   │       └── <button> Access Admin
│   │
│   └── Footer (Burgundy Bar)
│       ├── <button> Back (if not chooser)
│       └── <button> Exit / Close
│
├── Bottom Links (Outside Card)
│   ├── Contact Link
│   ├── Terms Link
│   └── Privacy Link
│
└── Info Note Toast (Conditional)
    └── <div> Slide-in notification
```

---

## 🔐 Flux d'Authentification Détaillé

### 1. Login Standard (Email/Identifiant)

```
User fills form
     │
     ▼
handleEmailSubmit(e)
     │
     ▼
authApi.login({ username, password, remember })
     │
     ▼
POST /api/auth/login
     │
     ▼
Backend verifies credentials
     │
     ├─ ✅ Success
     │  │
     │  ▼
     │  Response: { success: true, token: "jwt...", user: {...} }
     │  │
     │  ▼
     │  setStoredToken(token)
     │  │
     │  ▼
     │  completeAuth(user)
     │  │
     │  ▼
     │  saveAccountHint(user) → localStorage
     │  │
     │  ▼
     │  onAuthenticated(user) → Parent App
     │
     └─ ❌ Error
        │
        ▼
        setError(err.message) → Display red alert
```

### 2. Registration Flow

```
User fills registration form
     │
     ▼
handleEmailSubmit(e)
     │
     ▼
authApi.register({ username, password, nom, prenom, email })
     │
     ▼
POST /api/auth/register
     │
     ▼
Backend creates new user
     │
     ├─ ✅ Success
     │  │
     │  ▼
     │  Response: { success: true, token: "jwt...", user: {...} }
     │  │
     │  ▼
     │  setStoredToken(token)
     │  │
     │  ▼
     │  completeAuth(user)
     │
     └─ ❌ Error (username exists, etc.)
        │
        ▼
        setError(err.message)
```

### 3. Admin Access Flow

```
User clicks "Admin / Éditeur"
     │
     ▼
setStep('admin')
     │
     ▼
User enters admin passcode
     │
     ▼
handleEmailSubmit(e)
     │
     ▼
authApi.adminAccess(adminPasscode)
     │
     ▼
POST /api/auth/admin-access
     │
     ▼
Backend verifies passcode
     │
     ├─ ✅ Success
     │  │
     │  ▼
     │  Response: { 
     │    success: true, 
     │    token: "jwt...", 
     │    adminToken: "admin_jwt...", 
     │    user: { role: 'admin', ... } 
     │  }
     │  │
     │  ▼
     │  setStoredToken(token)
     │  setStoredAdminToken(adminToken)
     │  │
     │  ▼
     │  completeAuth(user, goToAdmin=true)
     │  │
     │  ▼
     │  onAuthenticated(user, true) → Parent loads AdminPortal
     │
     └─ ❌ Error
        │
        ▼
        setError("Code d'accès incorrect")
```

---

## 🎨 Hierarchy CSS / Z-Index

```
z-index: auto     → Fallback image <img>
z-index: auto     → Video <video>
z-index: auto     → Gradient overlay <div>
z-index: 10       → Login card container
z-index: 20       → Info note toast (bottom-right)
z-index: 50       → Modal backdrop (if isModal=true)
```

---

## 🌐 API Endpoints Utilisés

| Endpoint | Méthode | Body | Response |
|----------|---------|------|----------|
| `/api/auth/user` | GET | - | `{ success, user }` |
| `/api/auth/login` | POST | `{ username, password, remember }` | `{ success, token, user }` |
| `/api/auth/register` | POST | `{ username, password, nom, prenom, email }` | `{ success, token, user }` |
| `/api/auth/logout` | POST | - | `{ success }` |
| `/api/auth/admin-access` | POST | `{ password }` | `{ success, token, adminToken, user }` |

**Headers Envoyés :**
```
Content-Type: application/json
Authorization: Bearer <token>  (si présent dans localStorage)
x-admin-token: <adminToken>    (si rôle admin)
```

---

## 🔄 Cycle de Vie du Composant

```
Mount (Initial Render)
     │
     ▼
useEffect: Check if isModal or exitedSite
     │
     ├─ No → Try enter fullscreen
     │   │
     │   ▼
     │   Request fullscreen on first user gesture
     │
     └─ Yes (isModal) → Skip fullscreen logic
     
     │
     ▼
useEffect: Setup video autoplay
     │
     ▼
bgVideoRef.current?.play()
     │
     ▼
Video Events (onCanPlay, onEnded, onError)
     │
     ▼
State Updates (setVideoReady, setActiveVideoIndex)
     │
     ▼
Re-render with new video or opacity change
```

---

## 🧠 Logique Conditionnelle Clés

### 1. Affichage du Saved Account Hint

```typescript
const activeHint = currentUser 
  ? { 
      displayName: currentUser.nom + " " + currentUser.prenom,
      identifier: currentUser.email || currentUser.username,
      initials: ...
    }
  : loadSavedAccountHint(); // from localStorage

// Affiche seulement si activeHint existe
{activeHint && (
  <button onClick={() => continueWithAccount(activeHint)}>
    {activeHint.displayName}
  </button>
)}
```

### 2. Choix du Mode d'Affichage

```typescript
if (isModal) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45">
      {cardContent}
    </div>
  );
}

if (exitedSite) {
  return <ExitConfirmationScreen />;
}

// Default: fullscreen page with video
return (
  <div className="fixed inset-0 ...">
    <img src="/assets/personna.jpg" />
    <video ... />
    <div className="gradient-overlay" />
    {cardContent}
  </div>
);
```

### 3. Rotation des Vidéos

```typescript
const handleVideoEnd = () => {
  if (LOGIN_BACKGROUND_VIDEOS.length === 1) {
    // Single video: loop automatically via loop={true}
    return;
  }
  
  // Multiple videos: rotate to next
  setVideoReady(false); // Fade out
  setActiveVideoIndex((prev) => (prev + 1) % videos.length);
};
```

---

## 🛡️ Gestion d'Erreurs

```
API Error
    │
    ▼
catch (err)
    │
    ▼
setError(err.message)
    │
    ▼
{error && (
  <div className="bg-red-50 border border-red-200 text-red-700">
    {error}
  </div>
)}
```

**Cas d'Erreurs Gérés :**
- ❌ Credentials incorrects → "Identifiant ou mot de passe incorrect"
- ❌ Username exists → "Ce nom d'utilisateur existe déjà"
- ❌ Network error → "Erreur de connexion au serveur"
- ❌ Invalid admin code → "Code d'accès administrateur invalide"

---

## 📱 Responsive Breakpoints

```
Mobile (< 640px):
  - Card width: max-w-[440px] with padding
  - Font sizes reduced (text-[14px] → text-[13px])
  - Single column form

Tablet (640px - 1024px):
  - Same as mobile but more spacing

Desktop (> 1024px):
  - Full card width with max-w-[440px]
  - Larger fonts and spacing
  - Better video visibility
```

---

## 🎯 Points de Customisation Rapides

### Changer la Couleur Principale

**Rechercher et remplacer dans LoginView.tsx :**
```
#6B1102  →  NOUVELLE_COULEUR_PRIMAIRE
#8B2412  →  NOUVELLE_COULEUR_BORDURE
```

### Ajouter un Champ au Formulaire

**Dans la section `email-register` :**
```tsx
<div>
  <label>Téléphone</label>
  <input 
    type="tel" 
    value={telephone} 
    onChange={(e) => setTelephone(e.target.value)} 
    placeholder="+225..."
  />
</div>
```

### Changer la Durée de Session

**Dans api.ts :**
```typescript
// Actuellement: 30 jours (géré par backend)
// Pour modifier: ajuster JWT expiry dans server.ts
```

---

**Fin du Diagramme d'Architecture**
