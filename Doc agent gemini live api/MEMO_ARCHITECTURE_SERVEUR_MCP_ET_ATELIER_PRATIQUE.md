# Mémo Technique d'Architecture — Serveur Agent Gemini Live (MCP, Prompt, RAG, n8n) & Atelier Pratique

> **Objectif** : Document de référence complet pour tout agent de code ou développeur chargé de maintenir, déboguer ou faire évoluer le **serveur de l'agent Gemini Live**, le **serveur MCP (27 outils)**, le **routage n8n / RAG**, ainsi que **l'architecture complète de l'Atelier Pratique** (Vue Chapitre 07 & Vue Hero).  
> **Complément** : Complète et actualise `MEMO_AGENT_GEMINI_LIVE_API.md` (qui détaillait le pipeline audio/vidéo WebSocket initial). Toutes les informations ci-dessous proviennent directement des fichiers sources du projet.

---

## 1. Vue d'Ensemble et Principes Structurants

L'application repose sur un **serveur unifié Node.js / Express sur le port `3000`** (`server.ts`) qui sert :
1. Le frontend React/Vite (`vite.middlewares` en dev, `dist/` en production).
2. Le **proxy WebSocket temps réel** `/api/gemini-live` vers Google Gemini Live API (`@google/genai`, `apiVersion: 'v1beta'`).
3. Le **serveur MCP (Model Context Protocol — JSON-RPC 2.0)** sur `/api/mcp` et `/api/mcp/tools`, dont les **27 outils** sont directement exposés comme `FunctionDeclaration` (`Behavior.NON_BLOCKING`) à la session Gemini Live.
4. Le **routeur RAG hybride** `/api/rag/query` (webhook n8n/Pinecone avec protection SSRF + repli indexé local).
5. L'**API REST Atelier** (`/api/atelier/*`) et le **routeur d'exécution n8n** (`/api/n8n/execute`, Cases 1 à 51).

Côté frontend, **l'Atelier Pratique existe sous deux formes complémentaires** qui partagent le même bus d'événements MCP (`eaudit:mcp-ui-dispatch`) et le même gestionnaire de menu contextuel (`public/scripts/menu.js`) :
- **Atelier Chapitre 07 (Mode Exécution Réelle & Constructeur)** : `src/components/AtelierView.tsx` + `src/components/execution/CommandExecutionView.tsx` + `DemarrerMenu.tsx`. Les tableaux sont rendus en Markdown/HTML (`MarkdownMessage.tsx`) dans le DOM et pilotés par l'adaptateur DOM `src/utils/atelierDomMcpAdapter.ts`.
- **Atelier Page Hero (Workspace Interactif React)** : `src/components/PageHeroOverlay.tsx` + `src/components/atelier/HeroAtelierWorkspace.tsx` + `src/contexts/AtelierContext.tsx`. Les tableaux sont stockés dans un état React/serveur structuré (`AtelierState`) à 4 écrans métier (`programme`, `couverture`, `frap`, `free`).

---

## 2. Architecture du Serveur de l'Agent Gemini (`server.ts` & `server/*`)

### 2.1 Diagramme des Flux Temps Réel & MCP

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ NAVIGATEUR (React SPA — Port 3000)                                           │
│                                                                              │
│  <ScreenRecorderProvider>  (capture vidéo studio, fullscreenHost, meta)      │
│   └─ <AtelierProvider>     (état React Hero, cursor, contextMenu)            │
│       └─ <GeminiLiveProvider> (WS /api/gemini-live, PCM 16k/24k, Vision DOM) │
│           ├─ Envoie audio 16kHz + captures JPEG DOM (<= 1 FPS, max 960px)    │
│           ├─ Reçoit `mcpToolCall` ──► dispatche :                            │
│           │    • `recorder_control`    ─► ScreenRecorderContext              │
│           │    • `hero_control` / `elearning_control` ─► PageHeroOverlay     │
│           │    • `atelier_download_export` ─► triggerFileDownload()          │
│           │    • Autres outils UI/CRUD ─► `eaudit:mcp-ui-dispatch`           │
│           │         ├─ Si CommandExecutionView visible -> atelierDomMcpAdapter│
│           │         │    + `eaudit:demarrer-mcp-ui` (DemarrerMenu)           │
│           │         └─ Si HeroAtelierWorkspace actif -> AtelierContext       │
│           └─ Retourne `mcpToolResult` (avec `promises` résolues)            │
└───────────────────────────────────────▲──────────────────────────────────────┘
                                        │ WS /api/gemini-live
                                        │ HTTP /api/mcp, /api/atelier/*,
                                        │      /api/rag/query, /api/n8n/execute
┌───────────────────────────────────────▼──────────────────────────────────────┐
│ SERVEUR UNIFIÉ NODE / EXPRESS (`server.ts` — 0.0.0.0:3000)                   │
│                                                                              │
│  • `server/promptContext.ts`                                                 │
│     └─ Lit & assainit `Ressources logiciel /Contexte logiciel/Context logiciel.txt`
│  • `buildSystemInstruction(context)`                                         │
│     └─ [1. Prompt de base + 6 produits + CRIPP] + [2. Écran] + [3. MCP]      │
│  • Pool `liveAiClients` (`GEMINI_LIVE_API_KEYS` + `GEMINI_API_KEY`)          │
│     └─ Round-robin (`liveClientCursor`) + retry auto sur quota/429/1011      │
│  • `server/mcpServer.ts` (27 outils MCP + état `atelierState`)               │
│     └─ Exécute l'outil serveur + appelle `dispatchToClientUi` (timeout 5s)   │
│  • `server/n8nExecutionService.ts` (routage Cases 1-51 vers n8n Cloud)       │
└───────────────────────────────────────▲──────────────────────────────────────┘
                                        │ @google/genai live.connect (v1beta)
┌───────────────────────────────────────▼──────────────────────────────────────┐
│ GOOGLE GEMINI LIVE API + N8N CLOUD / PINECONE RAG                            │
└──────────────────────────────────────────────────────────────────────────────┘
```

### 2.2 Routes HTTP & WebSocket Exposées (`server.ts`)

| Endpoint | Méthode | Rôle exact |
|---|---|---|
| `/api/gemini-live` | `WS Upgrade` | Session Live bidirectionnelle (audio PCM16, frames JPEG, texte, `contextUpdate`, pont `mcpToolCall` ↔ `mcpToolResult`, `atelierStateSync`). |
| `/api/health` | `GET` | Diagnostic complet : `hasApiKey`, `liveKeyCount`, `mcpToolsCount` (27), `ragWebhookConfigured`, `basePromptLoaded`, `basePromptChars`, `models[]`. |
| `/api/gemini-live/prompt-info` | `GET` | Inspecte le prompt système généré : `basePromptLoaded`, `basePromptChars`, `totalSystemInstructionChars`, `previewHead`, `previewTasksSection`. |
| `/api/mcp/tools` | `GET` | Liste les 27 définitions MCP (protocole `2025-03-26`, serveur `eaudit-atelier-mcp-server`). |
| `/api/mcp` | `POST` | Point d'entrée JSON-RPC 2.0 MCP (`initialize`, `ping`, `tools/list`, `tools/call`, `resources/list`, `resources/read`). Diffuse `atelierStateSync` aux WS actifs. |
| `/api/rag/query` | `POST` | Interroge `ragQueryKnowledge(query, topK)` (webhook Pinecone via n8n si configuré, sinon indexation locale). |
| `/api/atelier/state` | `GET` / `PUT` | Lit ou remplace `atelierState` côté serveur et synchronise les clients WS. |
| `/api/atelier/screen` | `POST` | Bascule l'écran Hero (`programme`, `couverture`, `frap`, `free`) via `atelier_set_screen`. |
| `/api/atelier/demarrer` | `POST` | Déclenche `demarrer_select` via REST. |
| `/api/atelier/commands` | `POST` | Exécute `atelier_send_command` dans l'état Atelier serveur. |
| `/api/atelier/tables/:tableId` | `GET` | Lit une table (`table_get`). |
| `/api/atelier/tables/:tableId/cells` | `PATCH` | Met à jour une cellule (`table_update_cell`). |
| `/api/atelier/tables/:tableId/rows` | `POST` / `PUT` | Insère (`POST`) ou duplique (`PUT`) une ligne. |
| `/api/atelier/tables/:tableId/rows/:rowIndex` | `DELETE` | Supprime une ligne. |
| `/api/atelier/tables/:tableId/action` | `POST` | Exécute une action audit (`table_execute_action`). |
| `/api/n8n/execute` | `POST` | Exécute une commande E-audit complète via `server/n8nExecutionService.ts` (retourne `content` + `metadata: { endpoint, caseName, routeKey }`). |

### 2.3 Variables d'Environnement (`.env.example`)

| Variable | Rôle |
|---|---|
| `GEMINI_API_KEY` | Clé API Gemini principale (Settings > Secrets). Jamais exposée au client (`VITE_` interdit). |
| `GEMINI_LIVE_API_KEYS` | Liste optionnelle de clés séparées par des virgules (combinée avec `GEMINI_API_KEY` et dédupliquée). |
| `GEMINI_TTS_API_KEYS` | Utilisée uniquement par le script batch `scripts/generate-elearning-audio.ts`. |
| `N8N_BASE_URL` | Base URL n8n (défaut : `https://2dl3ntnj.rpcld.co`). |
| `N8N_MULTI_WORKFLOW_ENDPOINT` | Endpoint n8n multi-workflow optionnel pour `n8nExecutionService.ts`. |
| `N8N_RAG_WEBHOOK_URL` | Webhook RAG n8n/Pinecone appelé par `ragQueryKnowledge` (timeout `7000 ms`, filtre anti-SSRF bloquant IP privées/metadata). |
| `N8N_RAG_AUTH_TOKEN` | Token Bearer optionnel envoyé à `N8N_RAG_WEBHOOK_URL`. |
| `PORT` | Port HTTP/WS unique obligatoire pour AI Studio (défaut `3000`). |

### 2.4 Prompt Système & Base de Connaissances (`server/promptContext.ts` + `server.ts`)

`buildSystemInstruction(context)` dans `server.ts` assemble **trois blocs dans un ordre strict** :

1. **`=== 1. PROMPT DE BASE, EXPERTISE MÉTIER & CONNAISSANCE PRODUITS E-AUDIT ===`** :
   - Chargé à la volée et mis en cache en mémoire par `getBaseExpertisePrompt()` dans `server/promptContext.ts` depuis :
     `/Ressources logiciel /Contexte logiciel/Context logiciel.txt`
   - **Traitement automatique (`sanitizeBasePrompt`)** :
     - Coupe avant `- [Structure Logicielle bouton demarrer]` (le dump JSON géant de l'arbre Démarrer est économisé car le MCP `demarrer_list_options` le fournit dynamiquement à la demande).
     - Conserve **une fois en entier** le référentiel `[Norme X]` (CRIPP 1.1 à 15.2) et déduplique les 2 copies redondantes du fichier source.
     - Supprime les artefacts de saisie isolés (`Jjj`, `- H`, `- j`, puces vides).
     - Préserve intégralement les rôles (`Role audit`, `Role CAC`, `Expertise comptable SYSCOHADA`, `Expertise metier`, `Role product marketing`), les **6 fiches logiciels** (*E-audit pro*, *E-controle / E-surveillance permanente*, *E-cartographie*, *E-CIA EXAM*, *E-audit plan / Manager*, *E-AUDIT REVISION*), `[Complement]`, `[Rubrique audit]`, `[Linkedin style]`, `[Cible]`, `[Objectif produit]`, et `[Presentation generale interface E-audit suite]`.
     - Volume résultant : ~**59 000 caractères** pour le prompt de base (~**61 750 caractères** au total). En cas d'absence du fichier, un repli synthétique est utilisé (`loadedFromDisk: false`).

2. **`=== 2. CONTEXTE ÉCRAN ACTUEL DE L’UTILISATEUR ===`** :
   - Injecte `context.section`, `context.linkedName` et optionnellement `context.details` (tronqué à 1200 car.), mis à jour à chaud via `session.sendContextUpdate(...)`.

3. **`=== 3. TÂCHES ET OUTILS MCP EN DIRECT (PILOTAGE VISUEL & CRUD) ===`** :
   - Instruit l'agent sur l'utilisation coordonnée des 27 outils MCP (navigation Hero, menu Démarrer visuel, injection de rubriques, sélection ligne/colonne/cellule, menus contextuels, CRUD, enregistreur vidéo YouTube, RAG).

### 2.5 Profils Modèles & Résilience Connexion Live (`server.ts`)

- **Modèles exposés** (`GeminiLiveModelProfile`) :
  - `'gemini-4-live'` (défaut) → `model: 'gemini-4-live'`
  - `'gemini-3.8-live'` → `model: 'gemini-4-live'` + `thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL }`
  - `'gemini-3.8-live-thinking'` → `model: 'gemini-4-live'` + `thinkingConfig: { thinkingLevel: ThinkingLevel.HIGH }`
- **Client SDK** : `new GoogleGenAI({ apiKey, apiVersion: 'v1beta', httpOptions: { headers: { 'User-Agent': 'aistudio-build' } } })`.
- **Rotation & Retry** : `connectLiveSession()` avance `liveClientCursor` à chaque tentative et boucle sur tout `liveAiClients` en cas d'erreur retryable (`Quota exceeded`, `RESOURCE_EXHAUSTED`, `429`, `1011`, `API key not valid`, `API_KEY_INVALID`). `formatGeminiError()` traduit les erreurs techniques en messages français actionnables.

---

## 3. Serveur MCP (`server/mcpServer.ts`) — Catalogue des 27 Outils & Pont RPC

### 3.1 Mécanisme de Synchronisation Bidirectionnelle

1. Gemini Live appelle un outil via `message.toolCall.functionCalls`.
2. `server.ts` notifie l'UI (`{ type: 'toolActivity', name, args }`) puis exécute `executeMcpTool(toolName, toolArgs, dispatchToClientUi)`.
3. Quand l'outil concerne l'UI ou préfère le DOM (`requiresClientSync`, `clientSideOnly`, ou `preferDom: true`) :
   - Le serveur envoie `{ type: 'mcpToolCall', id, name, args }` sur le WebSocket et attend au maximum **`5000 ms`** un `{ type: 'mcpToolResult', id, result }`.
   - Côté client, `GeminiLiveContext.tsx` dispatche `window.dispatchEvent(new CustomEvent('eaudit:mcp-ui-dispatch', { detail: dispatchContext }))`.
   - **Pattern critique (Async Promises)** : `dispatchContext` contient `{ name, args, handled, result, promises: Promise<void>[] }`. Tout handler client asynchrone (comme l'animation visuelle du menu Démarrer ou l'exécution n8n) **DOIT** passer `detail.handled = true` et pousser sa `Promise` dans `detail.promises` avant de rendre la main ; `GeminiLiveContext` attend `await Promise.all(dispatchContext.promises)` avant d'envoyer `mcpToolResult`.
4. **`preferDom: true`** : Dans `CommandExecutionView` (Slide 2), les tableaux viennent de réponses Markdown/HTML n8n et ne vivent pas dans `AtelierContext`. Les handlers MCP côté serveur envoient donc d'abord l'action au client avec `preferDom: true`. Si `CommandExecutionView` est visible (`offsetParent !== null`), il exécute la mutation directement sur le DOM via `atelierDomMcpAdapter.ts` et renvoie `handled: true` avec le résultat réel. Sinon (`handled: false`), `mcpServer.ts` exécute la logique sur son `atelierState` interne pour la Vue Hero.

### 3.2 Référentiel Complet des 27 Outils MCP

| Catégorie | Outil MCP | Rôle & Paramètres principaux | Mode |
|---|---|---|---|
| **Navigation & État** | `atelier_get_state` | Lit l'état complet (écran, sélection Démarrer, zone de saisie, tables, curseur, menu contextuel). | DOM / Serveur |
| | `atelier_set_screen` | Bascule l'écran Hero (`programme`, `couverture`, `frap`, `free`). | Serveur → UI |
| | `hero_control` | Pilote la Page Hero (`navigate_slide`, `open_explorer`, `close_explorer`, `open_atelier`, `close_atelier`, `toggle_fullscreen`). | Client (`clientSideOnly`) |
| | `elearning_control` | Pilote la barre E-learning (`enable`, `disable`, `play`, `pause`, `restart`, `toggle_auto_advance`). | Client (`clientSideOnly`) |
| | `recorder_control` | Pilote l'enregistreur vidéo autonome (`start_studio`, `pause`, `resume`, `stop_and_save`, `open_library`). | Client (`clientSideOnly`) |
| **Menu Démarrer & Commandes** | `demarrer_list_options` | Liste les 11 logiciels, phases/cycles, étapes/tests et modes disponibles dans `DEMARRER_TREE`. | Serveur |
| | `demarrer_open` | Clique visuellement sur le bouton **Démarrer** à l'écran et déplie un logiciel/phase/étape (`softwareId`, `phaseId`, `stepId`, `close`). | UI (`eaudit:demarrer-mcp-ui`) |
| | `demarrer_select` | Ouvre visuellement Démarrer, clique sur l'étape/test et le **Mode**, injecte optionnellement `addRubriques` (`rubriqueTarget`: `Modele`/`Modele de test`/`Extension`) et `customVariables`, insère la commande et exécute si `executeNow: true`. | UI + Serveur |
| | `atelier_add_command_rubriques` | Enrichit la commande déjà présente dans la zone de saisie avec `addRubriques` et/ou `customVariables` (et exécute si `executeNow`). | UI + Serveur |
| | `atelier_set_command_input` | Écrit ou remplace le texte dans la zone de saisie (`commandText`). | UI + Serveur |
| | `atelier_send_command` | Envoie la commande dans le chat (n8n réel sur Slide 2, générateur `atelierFixtures` sur Hero) et génère le livrable. | UI + Serveur |
| **Sélection Visuelle** | `table_highlight_cell` | Déplace le curseur virtuel Gemini Live sur `[row, col]` avec bulle `note`. | DOM / UI |
| | `table_select_row` | Surligne **toute une ligne** (`row`), synchronise `menu.js`, retourne `rowValues`, ouvre le menu contextuel si `openContextMenu: true`. | DOM / UI |
| | `table_select_column` | Surligne **toute une colonne** (`col` ou `columnName` par recherche floue sur les en-têtes), synchronise `menu.js`, retourne `columnValues`. | DOM / UI |
| **CRUD & Calculs Table** | `table_get` | Lit les en-têtes, lignes et totalisation d'une table (`tableId` optionnel). | DOM / Serveur |
| | `table_update_cell` | Modifie la valeur d'une cellule `[row, col]` (`PATCH/PUT`). | DOM / UI |
| | `table_insert_row` | Insère une ligne après `afterRow` (repli sur le curseur actif), avec `values` séparées par `\|`. | DOM / UI |
| | `table_duplicate_row` | Duplique la ligne `row` (ou ligne active du curseur). | DOM / UI |
| | `table_delete_row` | Supprime la ligne `row` (ou ligne active du curseur). | DOM / UI |
| | `table_insert_column` | Ajoute une colonne `columnName` après `afterCol` (ou curseur). | DOM / UI |
| | `table_delete_column` | Supprime la colonne `col` (ou curseur). | DOM / UI |
| | `table_execute_action` | Exécute les actions métier avancées (19 actions : `add_ctr_columns`, `add_pointage_columns`, `arithmetic_*`, `evaluate_risks`, `apply_risk_colors`, `sample_*`, `fraud_*`, `workpaper_*`, `clear_rows`). | DOM / UI |
| | `table_export_data` | Exporte en `markdown`, `csv`, `json` ou `word_doc` (+ téléchargement navigateur si `triggerDownload: true`). | DOM / UI |
| **Menus Contextuels** | `context_menu_open` | Ouvre visuellement Menu 1 (`base` via `menu.js`) ou Menu 2 (`templates` via `AtelierTemplateContextMenu`) sur `[row, col]`. | UI (`DOM/Hero`) |
| | `context_menu_switch` | Bascule visuellement entre Menu 1 Base ↔ Menu 2 Templates. | UI (`DOM/Hero`) |
| | `context_menu_close` | Ferme les deux menus contextuels ouverts. | UI (`DOM/Hero`) |
| **RAG** | `rag_query_knowledge` | Interroge Pinecone via `N8N_RAG_WEBHOOK_URL` ou l'index local (`COMMAND_VARIABLES`, `AUDIT_RUBRIQUES_GROUPS`, `NATURES_DE_TEST`, `SUITE_SOFTWARES`, `DEMARRER_TREE`, `FAQ_MANUAL_DATA`). | Serveur |

> Note : Le serveur expose aussi les ressources MCP `eaudit://atelier/state` et `eaudit://demarrer/tree`.

---

## 4. Architecture et Fonctionnement de l'Atelier Pratique

### 4.1 Atelier Chapitre 07 (`AtelierView.tsx` & `CommandExecutionView.tsx`)

Situé dans **Chapitre 07 : Atelier Pratique**, cet espace est organisé en fenêtre modale à **2 slides maintenues montées (`keepMounted: true`)** :

1. **Slide 1 — Constructeur de Commandes & Traduction en clair** (`src/components/AtelierView.tsx`) :
   - Charge **11 cas pratiques préconfigurés** (`PRESETS`, couvrant Cartographie, Programme, Feuille de couverture Demo/Revue, FRAP, Révision DD040/DD155/CC145).
   - Permet de régler `[Command]`, `[Processus]`, colonnes `[Modele]` / `[Modele de test]`, `[Nature de test]`, `[CTR X]`, `[Nb de lignes]`, `[Router]` (`Standard`/`Document`/`Database`), variables avancées, `[Directive]` et drapeaux (`Demo`, `Revue`, `Methodo`).
   - Génère la commande formatée + une **traduction ligne par ligne en clair** et alimente la colonne gauche de la Slide 2 (`executionCommands`).

2. **Slide 2 — Page intégrale Chat** (`src/components/execution/CommandExecutionView.tsx`) :
   - **Partie 1 (Colonne gauche ~1/4)** : Liste des commandes à copier ou coller directement dans le chat.
   - **Partie 2 (Zone saisie basse)** : `<textarea>` relié au bouton **`<DemarrerMenu />`** (11 logiciels, phases, cycles comptables, ~903 modes combinés) et au bouton *Rédiger avec Gemini Live* (`askGeminiDraftCommand`).
   - **Partie 3 (Fil de discussion & Tables)** :
     - Affiche `<ScreenSelector />` (`wide` / `middle` / `normal` via `screenManager.ts` qui ajuste `data-widescreen-target` sur les bulles de chat).
     - Envoie les commandes vers `POST /api/n8n/execute` (`server/n8nExecutionService.ts`), qui détecte automatiquement la route (`Case 1` à `Case 51`) selon les mots-clés de la commande (`[Command]`, `CIA`, `Methodo`, `Lead_balance`, `Etat fin`, `Editeur`, etc.).
     - Rend les réponses via `MarkdownMessage.tsx` (Markdown GFM + HTML multi-niveaux `[Modélisation design]` assaini contre XSS) et des accordéons spécialisés (`CiaAccordionRenderer`, `CiaMethodoAccordionRenderer`, `CiaQcmAccordionRenderer`).
     - Persiste les messages de session dans `window.sessionStorage` (`eaudit_atelier_execution_chat_v1`).

3. **Pilotage visuel du Bouton Démarrer (`DemarrerMenu.tsx`)** :
   - Écoute l'événement `eaudit:demarrer-mcp-ui` (`action: 'open' | 'select' | 'close'`).
   - Fait défiler jusqu'au bouton (`[data-demarrer-trigger="true"]`), ouvre le menu (`z-[15000]`), effectue une recherche normalisée sans accents sur logiciel, phase, cycle, étape ou référence de test (`[data-demarrer-step-id]`), ouvre le sous-menu des modes (`SubMenuPortal`, `zIndex: 15500`), surligne brièvement le mode cible (`highlightedModeId`), enrichit la commande via `mergeCommandRubriques()`, l'insère dans la zone de chat, rappelle `onComplete`, puis referme proprement le menu.

4. **Adaptateur DOM MCP (`src/utils/atelierDomMcpAdapter.ts`)** :
   - Repère les `<table>` rendues dans `CommandExecutionView` (`rootRef`), attribue un `dataset.tableId` stable si absent (`exec-tbl-N`), et permet à Gemini Live de lire (`listDomTables`), modifier une cellule (`updateDomCellValue`), sélectionner une cellule (`highlightDomCell`), sélectionner toute une ligne (`selectDomRow` → classe `.eaudit-gemini-cursor-row`), sélectionner toute une colonne (`selectDomColumn` → classe `.eaudit-gemini-cursor-col` sur `<th>` et `<td>`), appliquer les 19 mutations audit (`executeDomTableMutation` via `applyAtelierTableAction` + `rewriteDomTable`), et exporter (`exportDomTableContent`).
   - Chaque sélection/surlignage synchronise `window.contextualMenuManager.handleCellClick(null, anchorCell, tableEl)` afin que les opérations de `menu.js` s'appliquent sur la bonne ligne/colonne.

### 4.2 Atelier Pratique de la Page Hero (`HeroAtelierWorkspace.tsx` & `AtelierContext.tsx`)

Accessible depuis `PageHeroOverlay.tsx` (*Atelier Pratique Live*) ou via `hero_control({ action: 'open_atelier' })` :
- **État centralisé (`AtelierState`)** synchronisé entre le client (`AtelierContext.tsx`) et le serveur (`mcpServer.ts` via `/api/atelier/state` et `atelierStateSync`).
- **4 Écrans métier (`AtelierScreenMode`)** générés par `buildScreenPresetState()` (`atelierFixtures.ts`) à partir des jeux de données structurés `MISSION_STEP_DATA_MAP` (`src/data/missionStepData.ts`) :
  - `programme` (Programme de travail Caisse — Norme 13.6)
  - `couverture` (Feuille de couverture AA050 — 15 bons de caisse, écarts, pointages CTR 1..3)
  - `frap` (FRAP-001 — Norme 14.3)
  - `free` (Espace libre sans étape imposée)
- **Sidebar gauche à 3 onglets** (`demarrer`, `context`, `rag`) qui bascule automatiquement vers `demarrer` ou `context` lorsqu'un outil MCP correspondant est déclenché.
- **Rendu interactif des tables** : double-clic pour édition inline, curseur Gemini Live (`data-virtual-cursor="true"`), surbrillance différenciée selon `cursor.selectionMode` (`'cell'` | `'row'` | `'column'`), et prise en charge du clic droit sur cellule.

### 4.3 Système Dual des Menus Contextuels (`menu.js` ↔ `AtelierTemplateContextMenu.tsx`)

L'application combine deux menus contextuels interconnectés et basculables dans les deux sens :
1. **Menu 1 — Base Actions Table (`public/scripts/menu.js`)** :
   - Instance globale `window.contextualMenuManager` (ClaraVerse v9.3) attachée dans `document.fullscreenElement || document.body` avec `z-index: 15000`.
   - S'attache automatiquement aux tables présentes dans `.prose`, `.message-item` ou portant `data-eaudit-table="true"`.
   - Sections accordéon : *Édition des cellules*, *Lignes*, *Colonnes* (dont CTR et Pointage), *Arithmétique* (Validation, Mouvement, Rapprochement, Séparation, Estimation), *Risques & Fraude*, *Papier de travail* (Totalisation, Schéma de calcul, Cross-ref), *Import/Export*.
   - Expose `openMenuAt({ table, cell, x, y, onSwitchBack })`, `hideMenu()`, `forceInit()`, `handleCellClick()`, et émet `eaudit:switch-to-template-menu`.
   - Synchronise ses modifications DOM vers l'état React via `window.claraverseSyncAPI.notifyTableUpdate` enregistré par `src/utils/atelierTemplatesBridge.ts`.
2. **Menu 2 — Templates Doc & Multi-onglets (`src/components/atelier/AtelierTemplateContextMenu.tsx`)** :
   - Menu React spécialisé : Import/Export *Tables Word (.doc)*, *Rapport Word complet (.doc)*, *Feuille Excel/CSV*, *Multi-onglets intégral*, suppression d'étape ou suppression globale hors couverture.
   - S'appuie sur `src/utils/atelierTemplatesBridge.ts` (`window.eauditMissionTemplatesAPI`) pour le parsing/génération des fichiers et le téléchargement (`triggerFileDownload`).

---

## 5. Inventaire Complet des Fichiers du Projet Concernés

### 5.1 Backend (`server.ts` & `/server/`)
- `/server.ts` — Point d'entrée unique Express + Vite/dist + WS `/api/gemini-live` + routes REST + `buildSystemInstruction()` + pool multi-clés Gemini Live.
- `/server/promptContext.ts` — Charge, déduplique et met en cache le Prompt de Base depuis `/Ressources logiciel /Contexte logiciel/Context logiciel.txt`.
- `/server/mcpServer.ts` — Définition des 27 outils MCP (`MCP_TOOLS`), génération des `FunctionDeclaration`, exécuteur `executeMcpTool`, état `atelierState`, serveur JSON-RPC 2.0 `handleMcpJsonRpc`, et moteur `ragQueryKnowledge`.
- `/server/n8nExecutionService.ts` — Routage intelligent des commandes E-audit (Cases 1–51), sécurité SSRF sur `baseUrl`, appels webhook n8n et formatage Types 1–5.

### 5.2 Frontend — Contextes, Données & Utilitaires (`/src/`)
- `/src/contexts/GeminiLiveContext.tsx` — Connexion WS Live, micro 16 kHz (`Gain(0)` anti-larsen), lecture PCM 24 kHz, vision DOM `modern-screenshot` (<= 1 FPS, `data-recorder-ignore="true"`), dispatch `eaudit:mcp-ui-dispatch` avec résolution asynchrone des `promises[]`.
- `/src/contexts/AtelierContext.tsx` — État Atelier Hero synchronisé avec `/api/atelier/state`, actions CRUD, surbrillance/scroll ligne/colonne/cellule, pont `menu.js`, requêtes RAG.
- `/src/contexts/ScreenRecorderContext.tsx` — Contexte d'enregistrement vidéo studio/YouTube, `currentMeta`, gestion `fullscreenHost` et réglages de switchs (`eaudit_switch_settings_v1`).
- `/src/types/atelier.ts` — Types `AtelierScreenMode`, `AtelierCellCoordinate` (`selectionMode?: 'cell' | 'row' | 'column'`), `AtelierTable`, `AtelierState`, `AtelierTableAction`.
- `/src/types/execution.ts` — Type `GeneratedCommand` pour la Slide 2.
- `/src/utils/atelierFixtures.ts` — Arbres/presets Atelier, `findDemarrerSelection`, `generateDeliverableFromCommand`, `applyAtelierTableAction`, `exportTableToFormat`, et **`mergeCommandRubriques()`** (injection intelligente dans `[Modele]` / `[Modele de test]` / `[Extension]` et variables).
- `/src/utils/atelierDomMcpAdapter.ts` — Adaptateur DOM MCP pour `CommandExecutionView` (`listDomTables`, `findDomTableAndCell`, `highlightDomCell`, `selectDomRow`, `selectDomColumn`, `updateDomCellValue`, `executeDomTableMutation`, `exportDomTableContent`).
- `/src/utils/atelierTemplatesBridge.ts` — Pont `claraverseSyncAPI` et `eauditMissionTemplatesAPI` entre `menu.js` et React (`onSyncTableFromDom`, `onImportTables`, `onDeleteTable`).
- `/src/utils/screenManager.ts` — Gestion des modes d'affichage table (`wide` / `middle` / `normal`).
- `/src/utils/pcmAudio.ts` — Encodage/décodage PCM 16-bit LE ↔ Float32.

### 5.3 Frontend — Composants UI & Assets Publics
- `/src/components/GeminiLiveDock.tsx` — Dock flottant (`z-[65]`, `data-recorder-ignore="true"`).
- `/src/components/AtelierView.tsx` — Chapitre 07 (Constructeur Slide 1 + montage Slide 2).
- `/src/components/execution/CommandExecutionView.tsx` — Page intégrale Chat (Slide 2) + handler MCP DOM complet.
- `/src/components/execution/DemarrerMenu.tsx` — Menu Démarrer complet (11 logiciels) avec pilotage visuel `eaudit:demarrer-mcp-ui` et `SubMenuPortal`.
- `/src/components/execution/MarkdownMessage.tsx` & `Cia*AccordionRenderer.tsx` — Rendu sécurisé des tableaux Markdown/HTML, actions rapides copie/Excel/CSV et accordéons CIA.
- `/src/components/execution/ScreenSelector.tsx` — Sélecteur Wide / Middle / Normal screen.
- `/src/components/PageHeroOverlay.tsx` & `/src/components/atelier/HeroAtelierWorkspace.tsx` — Overlay Hero, écoute `eaudit:hero-mcp-command`, workspace React à 4 écrans.
- `/src/components/atelier/AtelierTemplateContextMenu.tsx` — Menu contextuel n°2 (Templates Doc & Multi-onglets).
- `/public/scripts/menu.js` — Script global ClaraVerse v9.3 (`window.contextualMenuManager`), chargé par `/index.html`.
- `/src/index.css` — Styles de thème, surbrillance `.eaudit-gemini-cursor-cell`, `.eaudit-gemini-cursor-row`, `.eaudit-gemini-cursor-col`, et classes risques/tables.

---

## 6. Guide Pratique pour Maintenir & Faire Évoluer le Projet

### 6.1 Scénarios d'Intervention Courants

| Besoin | Fichiers à modifier | Points d'attention |
|---|---|---|
| **Ajouter un nouvel outil MCP** | `server/mcpServer.ts` (`MCP_TOOLS` + `switch` dans `executeMcpTool`), puis handler client dans `CommandExecutionView.tsx` et/ou `AtelierContext.tsx` / `HeroAtelierWorkspace.tsx`, et mention dans `buildSystemInstruction()` (`server.ts`). | Utiliser `detail.promises.push(...)` + `detail.handled = true` dans `CommandExecutionView.tsx` si l'action client est asynchrone. |
| **Modifier le prompt métier de base** | `/Ressources logiciel /Contexte logiciel/Context logiciel.txt` (ou `server/promptContext.ts` pour les règles de filtrage). | Le cache `cachedBasePrompt` en mémoire Node nécessite un redémarrage du serveur (`restart_dev_server`) pour recharger les modifications sur disque. |
| **Ajouter un logiciel / étape / mode dans Démarrer** | `src/components/execution/DemarrerMenu.tsx` (`MENU_DATA`) pour le Chat Slide 2, et `src/data/commandsData.ts` (`DEMARRER_TREE`) pour le serveur MCP (`demarrer_list_options`, `findDemarrerSelection`) & la Vue Hero. | Garder des `id` cohérents entre `MENU_DATA` et `DEMARRER_TREE` pour que le matching visuel MCP reste exact. |
| **Ajouter une route n8n / Case workflow** | `server/n8nExecutionService.ts` (`getN8nEndpointWithInfo` + logique d'appel). | Respecter la validation stricte SSRF / domaines autorisés (`.rpcld.co`, `.n8n.cloud`). |
| **Brancher le vrai RAG Pinecone** | Variables d'environnement `N8N_RAG_WEBHOOK_URL` et `N8N_RAG_AUTH_TOKEN`. | Aucune modification de code requise : `ragQueryKnowledge` basculera automatiquement de `local-grounded-fallback` à `n8n-pinecone`. |
| **Modifier le style des menus ou curseurs** | `src/index.css` (`eaudit-gemini-cursor-*`), `DemarrerMenu.tsx` (`z-[15000]` / `zIndex: 15500`), `public/scripts/menu.js` (`z-index: 15000`). | Conserver les `z-index` élevés (>= 15000) pour passer au-dessus des modales `CourseSlideWindow` et `PageHeroOverlay`, et monter dans `document.fullscreenElement || document.body` pour le mode plein écran. |

### 6.2 Invariants Critiques à Ne Jamais Casser

1. **`apiVersion: 'v1beta'`** obligatoire sur les instances `GoogleGenAI` dédiées à `live.connect()` (`server.ts`).
2. **Port unique `3000`** (`0.0.0.0`) : Vite monté en middleware dev (`server.ts`), `WebSocketServer({ noServer: true })` filtré strictement sur `url.pathname === '/api/gemini-live'`, `DISABLE_HMR` préservé dans `vite.config.ts`.
3. **Exclusion mutuelle audio** : `const effectiveEnabled = enabled && !liveEnabled` dans `src/hooks/useSlideAudioPlayer.ts` pour empêcher toute collision vocale entre E-learning et Gemini Live.
4. **Attribut `data-recorder-ignore="true"`** sur `GeminiLiveDock`, modales utilitaires et bannières studio pour éviter l'auto-capture dans `domToCanvas` et les enregistrements YouTube.
5. **Gain nul (`gain.value = 0`)** sur le `ScriptProcessorNode` micro dans `GeminiLiveContext.tsx` (maintient `onaudioprocess` actif sous Chromium sans provoquer de larsen).
6. **Aucune clé secrète côté client (`src/`)** : toutes les clés (`GEMINI_API_KEY`, `GEMINI_LIVE_API_KEYS`, `N8N_RAG_AUTH_TOKEN`) restent exclusivement côté serveur.
7. **Cohérence de visibilité DOM (`offsetParent !== null`)** dans `CommandExecutionView.tsx` : le handler MCP DOM ne répond `handled: true` que lorsque la Slide 2 est réellement visible à l'écran, laissant sinon la Vue Hero traiter l'action.

### 6.3 Checklist de Vérification Après Modification

1. **Vérification TypeScript stricte** : `npm run lint` (`tsc --noEmit` — doit sortir sans erreur, code `0`).
2. **Compilation Vite de production** : `npm run build` (`vite build`).
3. **Redémarrage serveur & contrôles santé** :
   - `GET http://127.0.0.1:3000/api/health` → vérifier `ok: true`, `mcpToolsCount: 27`, `basePromptLoaded: true`, `hasApiKey: true`.
   - `GET http://127.0.0.1:3000/api/gemini-live/prompt-info` → vérifier `basePromptChars` (> 0) et la présence des 3 sections du prompt.
   - `GET http://127.0.0.1:3000/api/mcp/tools` → vérifier la liste complète des outils MCP exposés.
4. **Tests manuels rapides** :
   - Ouvrir **Chapitre 07 → Slide 2 (Page intégrale Chat)**, activer *Live Gemini* et tester : ouverture visuelle de **Démarrer**, ajout de rubriques dans la commande, envoi vers n8n, sélection ligne/colonne, et clic droit (`Menu 1 Base` ↔ `Menu 2 Templates`).
   - Ouvrir **Page Hero → Atelier Pratique Live**, vérifier la bascule des 4 écrans (`programme`, `couverture`, `frap`, `free`), la synchronisation `/api/atelier/state` et les mutations de table.
