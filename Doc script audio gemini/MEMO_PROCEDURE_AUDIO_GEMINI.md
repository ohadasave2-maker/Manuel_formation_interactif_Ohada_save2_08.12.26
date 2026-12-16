# Mémo d'explication — Procédure de génération audio via l'API Gemini TTS

Ce dossier regroupe l'architecture complète, le script CLI et la procédure utilisée pour générer automatiquement des fichiers audio `.wav` haute qualité à partir de l'API Text-to-Speech (TTS) de Gemini.

---

## 1. Contenu du dossier `"Doc script audio gemini"`

| Fichier | Rôle |
|---|---|
| `generate-elearning-audio.ts` | Script CLI TypeScript complet (à placer dans `scripts/generate-elearning-audio.ts`) qui lit un ou plusieurs fichiers JSON, appelle l'API REST Gemini TTS avec rotation de clés et écrit les `.wav`. |
| `schema-elearning-module.json` | Contrat JSON officiel décrivant la structure attendue d'un module de scripts audio (`audio_config` + `slides[]`). |
| `exemple-script-audio.json` | Fichier JSON d'exemple minimal prêt à l'emploi (2 segments) pour tester immédiatement la génération. |
| `useSlideAudioPlayer.ts` | *(Optionnel, côté React/Vite)* Hook de lecture client des fichiers `.wav` générés, avec barre de progression, auto-avance et repli automatique sur `window.speechSynthesis`. |
| `MEMO_PROCEDURE_AUDIO_GEMINI.md` | Le présent mémo d'explication technique et opérationnelle. |
| `PROMPT_AGENT_INTEGRATION_AUDIO_GEMINI.md` | Prompt prêt à copier-coller pour demander à l'agent de code d'un autre projet d'intégrer et d'exécuter cette procédure. |

---

## 2. Vue d'ensemble de la procédure (de bout en bout)

La création d'audio suit un pipeline en **5 étapes reproductibles** :

1. **Rédaction des scripts JSON (texte oral naturel)**
   - Chaque diapositive, fiche ou chapitre est décrit dans un fichier `.json` contenant un `audio_nom_fichier` (ex. `01-introduction.wav`) et un `script_audio` en français oral fluide (sans syntaxe Markdown `#`, `*`, backticks, ni abréviations ambiguës).
   - Le bloc `audio_config` fixe la voix (`Zephyr`), le style vocal (`style`), le modèle prioritaire, les modèles de secours et la qualité audio (`24 000 Hz`, mono, `16 bits`).
2. **Configuration sécurisée d'un pool de clés API Gemini**
   - Les clés sont placées dans `.env.local` (jamais commitées dans Git, et jamais dans le code source).
   - Le script supporte une clé unique (`GEMINI_API_KEY`) ou un pool rotatif (`GEMINI_TTS_API_KEYS=cle1,cle2,...` ou `GEMINI_API_KEY_1` à `GEMINI_API_KEY_20`).
3. **Appel de l'API REST Gemini TTS (`generateContent`)**
   - Endpoint appelé :
     `POST https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={apiKey}`
   - Payload envoyé :
     - `contents: [{ role: 'user', parts: [{ text, ...(speechMetadata: { style } si modèle 3.8) }] }]`
     - `generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName } } } }`
   - L'API renvoie l'audio encodé en Base64 dans `candidates[0].content.parts[].inlineData`.
4. **Normalisation binaire PCM → WAV (`ensureWavBuffer`)**
   - Selon le modèle utilisé, Gemini renvoie soit un fichier WAV complet commençant par `"RIFF"` (cas fréquent sur `gemini-3.8-flash-tts`), soit un flux **PCM brut 24 kHz / 16-bit / mono (`audio/L16`)** (cas fréquent sur `gemini-2.5-flash-preview-tts`).
   - La fonction `ensureWavBuffer()` détecte automatiquement l'absence d'en-tête `"RIFF"` et préfixe un en-tête WAV RIFF canonique de **44 octets** (`RIFF` / `WAVE` / `fmt ` / `data`) afin que tous les navigateurs et lecteurs audio lisent le fichier sans erreur.
5. **Double écriture Archive + Miroir Web & Reprise incrémentale**
   - Chaque `.wav` est écrit à la fois dans `dossier_audio` (archive ressources) et dans `public/<dossier_public_web>` (servi directement par Vite/Express sur `/audio/...`).
   - Avant chaque appel API, `isValidWavFile()` vérifie si le `.wav` cible existe déjà (> 1 Ko et commence par `RIFF`) : les fichiers déjà valides sont **ignorés (`[Skip]`)** pour économiser les appels API, sauf si `--force` est passé.

---

## 3. Gestion intelligente des quotas, erreurs et modèles de repli

Les modèles Gemini TTS ont des limites strictes par minute et par jour (souvent **3 requêtes/minute = 3 RPM** sur le tier gratuit). Le script gère cela automatiquement :

- **Chaîne de modèles par défaut** :
  1. `gemini-3.8-flash-tts` *(supporte `part.speechMetadata.style`)*
  2. `gemini-3.8-flash-lite-tts` *(repli léger)*
  3. `gemini-2.5-flash-preview-tts` *(repli standard large disponibilité)*
- **Rotation Round-Robin + Cooldown par clé et par modèle** :
  - Par défaut `--cooldown=20500` (20,5 s par clé et par modèle), ce qui respecte mathématiquement la limite de 3 RPM (`60s / 3 = 20s`).
  - Avec 3 clés API dans `GEMINI_TTS_API_KEYS`, le script alterne automatiquement les clés toutes les ~7 secondes sans attendre 20 s entre deux fichiers.
- **Traitement automatique des codes HTTP** :
  - `429` (RPM) : mise en quarantaine de la clé pour **25 secondes** sur ce modèle, puis passage immédiat à la clé suivante.
  - `429` (`PerDay` / `per_day`) : mise en quarantaine pour **1 heure** sur ce modèle ; si toutes les clés atteignent le quota journalier, bascule automatique sur le **modèle de repli suivant**.
  - `404` : modèle indisponible -> passage rapide au modèle suivant.
  - `400 / 401 / 403` (`API_KEY_INVALID` / `PERMISSION_DENIED`) : clé marquée invalide pour ne plus bloquer le pool.

---

## 4. Commandes CLI disponibles (`scripts/generate-elearning-audio.ts`)

Dans `package.json`, enregistrer :
```json
"scripts": {
  "tts:generate": "tsx scripts/generate-elearning-audio.ts"
}
```

### Exemples d'exécution

```bash
# 1. Simulation à blanc (aucun appel API, vérifie le JSON et compte les caractères)
npm run tts:generate -- --script=audio-scripts/exemple-script-audio.json --dry-run

# 2. Générer tous les audios manquants d'un script JSON
npm run tts:generate -- --script=audio-scripts/exemple-script-audio.json

# 3. Générer uniquement certains slides par ID, numéro ou titre
npm run tts:generate -- --script=audio-scripts/exemple-script-audio.json --only=intro-module,2

# 4. Filtrer un sous-chapitre (pour les JSON hiérarchiques Sub-items/Items, ex: A1.*)
npm run tts:generate -- --script=chemin/chapitre.json --subitem=A1

# 5. Forcer la régénération complète même si les .wav existent déjà
npm run tts:generate -- --script=audio-scripts/exemple-script-audio.json --force

# 6. Changer la voix ou le modèle à la volée
npm run tts:generate -- --script=audio-scripts/exemple-script-audio.json --voice=Aoede --model=gemini-2.5-flash-preview-tts

# 7. Passer des clés API directement en ligne de commande (sans modifier .env.local)
npm run tts:generate -- --script=audio-scripts/exemple-script-audio.json --keys=AIza...,AIza...

# 8. Ajuster la temporisation entre fichiers et générer un export JSON plat compatible n8n
npm run tts:generate -- --script=audio-scripts/exemple-script-audio.json --delay=1000 --cooldown=20500 --export-n8n
```

---

## 5. Formats JSON supportés en entrée

Le script `normalizeToModuleJson()` accepte **deux structures JSON** :

1. **Format standard `schema-elearning-module.json`** : objet racine avec `dossier_audio`, `dossier_public_web`, `audio_config` et un tableau `slides[]` (`numero`, `id`, `page_titre`, `audio_nom_fichier`, `script_audio`).
2. **Format hiérarchique éditorial (`Sous-section` / `Sub-items` / `Items`)** : converti automatiquement en slides (`Item <code>` → `<code >.wav`, `Contenu` → `script_audio`, durée estimée automatiquement à ~2,4 mots/sec).

---

## 6. Pré-requis npm & variables d'environnement dans le projet cible

- **Packages nécessaires** :
  - `dotenv` *(lecture de `.env.local` et `.env`)*
  - `tsx` *(en devDependency, exécution directe TypeScript sous Node.js ≥ 18 grâce à `fetch` natif)*
- **Variables `.env.example` / `.env.local`** :
  ```env
  GEMINI_API_KEY=
  GEMINI_TTS_API_KEYS=
  ```
- **Règle TypeScript (`tsconfig.json`)** : si le projet cible conserve le dossier de documentation (`Doc script audio gemini`), veiller à l'ajouter dans `"exclude"` de `tsconfig.json` pour éviter toute collision avec les copies réelles placées dans `scripts/` et `src/hooks/`.

---

## 7. Intégration côté lecteur React (optionnel)

Si le projet cible est une interface web (React/Vite) devant **lire** les fichiers `.wav` générés :
1. Servir `public/audio/...` (automatique avec Vite).
2. Adapter `useSlideAudioPlayer.ts` :
   - Retire `useGeminiLive` et `registerSlideAudioElement` si votre autre projet n'a pas de Live API ou d'enregistreur WebAudio.
   - Conserve le cœur du hook : un seul `HTMLAudioElement` réutilisé entre les slides (pour préserver l'autorisation autoplay du navigateur), cache de disponibilité `wavAvailabilityCache`, barre de progression, et **repli automatique sur `window.speechSynthesis`** si un `.wav` n'a pas encore été généré.
