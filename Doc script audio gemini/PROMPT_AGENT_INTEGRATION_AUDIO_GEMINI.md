# Prompt prêt à envoyer à l'agent de code de l'autre projet

Copie-colle le bloc ci-dessous (ou joins les fichiers du dossier `Doc script audio gemini`) dans la conversation avec l'agent de code de ton autre projet :

---

```text
Je souhaite intégrer dans ce projet la génération automatisée de fichiers audio (.wav) via l'API Gemini Text-to-Speech (TTS), sur le modèle du dossier de référence "Doc script audio gemini" joint / disponible dans mon espace.

Voici les fichiers de référence à ta disposition :
- `generate-elearning-audio.ts` : script CLI complet (rotation de clés API, cooldown 3 RPM/clé, fallback de modèles gemini-3.8-flash-tts -> gemini-3.8-flash-lite-tts -> gemini-2.5-flash-preview-tts, conversion automatique PCM 24kHz 16-bit mono -> WAV RIFF 44 octets, reprise incrémentale).
- `schema-elearning-module.json` et `exemple-script-audio.json` : format JSON des scripts audio.
- `MEMO_PROCEDURE_AUDIO_GEMINI.md` : documentation technique de toute la procédure.
- `useSlideAudioPlayer.ts` : hook React optionnel de lecture des .wav générés (avec repli speechSynthesis).

Réalise l'intégration proprement dans ce projet en suivant exactement ces étapes :

1. Dépendances & commande npm :
   - Vérifie si `dotenv` et `tsx` sont installés dans `package.json` ; installe les manquants.
   - Ajoute le script `"tts:generate": "tsx scripts/generate-elearning-audio.ts"` dans `package.json`.

2. Script de génération & configuration :
   - Crée `scripts/generate-elearning-audio.ts` à partir du fichier de référence fourni, en adaptant `DEFAULT_SCRIPT_PATHS` aux chemins réels de ce projet.
   - Ajoute `GEMINI_API_KEY=` et `GEMINI_TTS_API_KEYS=` dans `.env.example` (sans jamais écrire de vraie clé en dur dans le code ou dans Git).
   - Crée un dossier de scripts JSON (ex: `audio-scripts/`) avec `schema-elearning-module.json` et un premier fichier JSON prêt à l'emploi adapté au contenu de ce projet (avec des `script_audio` en langage oral naturel, sans syntaxe markdown).

3. [À adapter selon le projet] Lecteur audio côté interface (si ce projet est une app web React/Vite qui doit lire les .wav) :
   - Adapte `useSlideAudioPlayer.ts` dans `src/hooks/useSlideAudioPlayer.ts` en supprimant toute dépendance spécifique absente de ce projet (ex: `useGeminiLive`, `audioTap`) tout en conservant le lecteur `.wav` unique (`HTMLAudioElement`), le cache de disponibilité et le fallback `window.speechSynthesis`.
   - Assure-toi que les fichiers générés dans `dossier_public_web` pointent vers `public/audio/...` et correspondent exactement aux URLs demandées par le lecteur.

4. Sécurité TypeScript & Vérifications :
   - Si tu conserves un dossier de documentation `Doc script audio gemini/` dans ce dépôt, exclus-le dans `tsconfig.json` pour éviter les conflits de compilation.
   - Teste le script en mode simulation à blanc (`npm run tts:generate -- --script=<ton_fichier_json> --dry-run`) pour vérifier qu'il lit bien le JSON et liste tous les segments audio sans erreur.
   - Lance `npm run lint` (`tsc --noEmit`) et `npm run build` pour confirmer que le projet compile sans aucune erreur.

À la fin, indique-moi simplement :
1) La commande exacte à lancer une fois que j'aurai mis ma/mes clé(s) API dans `.env.local` (`GEMINI_TTS_API_KEYS` ou `GEMINI_API_KEY`).
2) Où seront générés les fichiers `.wav`.
```
