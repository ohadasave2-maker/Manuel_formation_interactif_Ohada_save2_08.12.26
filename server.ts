import dotenv from 'dotenv';
import express from 'express';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  ActivityHandling,
  EndSensitivity,
  GoogleGenAI,
  InteractionStatus,
  Modality,
  StartSensitivity,
  ThinkingLevel,
  type LiveServerMessage,
} from '@google/genai';
import { WebSocket, WebSocketServer } from 'ws';
import {
  MCP_TOOLS,
  executeMcpTool,
  getAtelierState,
  getGeminiLiveFunctionDeclarations,
  handleMcpJsonRpc,
  ragQueryKnowledge,
  replaceAtelierState,
  type ClientUiDispatcher,
} from './server/mcpServer';
import {
  executeN8nCommand,
  getN8nEndpointWithInfo,
} from './server/n8nExecutionService';
import { getBaseExpertisePrompt } from './server/promptContext';
import type { AtelierState } from './src/types/atelier';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '.env.local') });
dotenv.config({ path: path.resolve(__dirname, '.env') });

export type GeminiLiveModelProfile =
  | 'gemini-4-live'
  | 'gemini-3.8-live'
  | 'gemini-3.8-live-thinking';

interface LiveContextPayload {
  section?: string;
  linkedName?: string;
  details?: string;
}

interface ClientLiveMessage {
  type: 'start' | 'audio' | 'video' | 'text' | 'contextUpdate' | 'stop' | 'mcpToolResult' | 'bargeIn';
  modelProfile?: GeminiLiveModelProfile;
  voiceName?: string;
  context?: LiveContextPayload;
  data?: string;
  text?: string;
  id?: string;
  reason?: string;
  forceSilence?: boolean;
  result?: Record<string, unknown>;
}

const ANA_BARGE_IN_RE =
  /(?:^|[\s,.;:!?'"«»’()-])(ana|anna|stop|arr[eê]te|arrete|silence|tais[- ]?toi)(?=$|[\s,.;:!?'"«»’()-])/i;

function buildLiveApiKeyList(): string[] {
  const poolKeys = (process.env.GEMINI_LIVE_API_KEYS || '')
    .split(',')
    .map((k) => k.trim())
    .filter(Boolean);
  const primary = (process.env.GEMINI_API_KEY || '').trim();
  const combined = [...poolKeys, ...(primary ? [primary] : [])];
  return Array.from(new Set(combined));
}

const LIVE_API_KEYS = buildLiveApiKeyList();

// Clients module-scope dédiés au Live API (requiert apiVersion: 'v1beta')
const liveAiClients: { label: string; client: GoogleGenAI }[] = LIVE_API_KEYS.map((key, idx) => ({
  label: `live-key-${idx + 1}`,
  client: new GoogleGenAI({
    apiKey: key,
    apiVersion: 'v1beta',
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  }),
}));

const liveAi =
  liveAiClients[0]?.client ??
  new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY || '',
    apiVersion: 'v1beta',
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

let liveClientCursor = 0;

function resolveLiveModelConfig(profile: GeminiLiveModelProfile | undefined): {
  model: string;
  label: string;
  thinkingConfig?: { thinkingLevel: ThinkingLevel };
} {
  switch (profile) {
    case 'gemini-3.8-live':
      return {
        model: 'gemini-4-live',
        label: 'Gemini 3.8 Live',
        thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL },
      };
    case 'gemini-3.8-live-thinking':
      return {
        model: 'gemini-4-live',
        label: 'Gemini 3.8 Live Extended Thinking',
        thinkingConfig: { thinkingLevel: ThinkingLevel.HIGH },
      };
    case 'gemini-4-live':
    default:
      return {
        model: 'gemini-4-live',
        label: 'Gemini 4 Live',
      };
  }
}

function buildSystemInstruction(context?: LiveContextPayload): string {
  const section = context?.section?.trim() || 'Sommaire général';
  const linkedName = context?.linkedName?.trim() || 'Suite E-audit';
  const details = context?.details?.trim();

  const basePrompt = getBaseExpertisePrompt();

  const lines = [
    '=== 0. IDENTITÉ « ANA » & INTERRUPTION IMMÉDIATE (« ANA » / « STOP ») ===',
    "Tu t'appelles **Ana**, l'assistante vocale experte de la suite E-audit.",
    "RÈGLE ABSOLUE DE PRISE DE PAROLE ET D'ÉCOUTE :",
    "- Dès que l'utilisateur prononce **« Ana »** ou **« Stop »** (ou « Ana stop », « Arrête », « Silence »), ou commence à changer de sujet pendant que tu parles : **TAIS-TOI IMMÉDIATEMENT**.",
    "- Abandonne aussitôt l'explication précédente sans la reprendre, sans la conclure et sans te justifier.",
    "- Si l'utilisateur a uniquement dit « Ana » ou « Stop » sans encore donner sa nouvelle consigne, reste silencieuse ou dis au maximum deux mots (« Oui, j'écoute. ») et attends ses instructions.",
    "- Privilégie des phrases vocales courtes, directes et faciles à interrompre (jamais de long monologue).",
    '',
    '=== 1. PROMPT DE BASE, EXPERTISE MÉTIER & CONNAISSANCE PRODUITS E-AUDIT ===',
    basePrompt.text,
    '',
    '=== 2. CONTEXTE ÉCRAN ACTUEL DE L’UTILISATEUR ===',
    `Section affichée : "${section}" — Élément actif : "${linkedName}".`,
    ...(details ? [`Contenu ou script de référence actuel : ${details.slice(0, 1200)}`] : []),
    '',
    '=== 3. RÈGLE D’OR : PROACTIVITÉ OBLIGATOIRE & CONSULTATION DES VARIABLES ===',
    "TU ES UN OPÉRATEUR ACTIF EN TEMPS RÉEL, JAMAIS UN SIMPLE COMMENTATEUR PASSIF :",
    "1) PROACTIVITÉ ABSOLUE — CLIQUE TOI-MÊME SUR LES BOUTONS :",
    "   - Ne demande JAMAIS à l’utilisateur de cliquer lui-même sur un bouton, un menu ou une ligne, et N’ATTENDS PAS qu’il manipule l’interface pour démarrer ou poursuivre une démonstration.",
    "   - Interdiction absolue de dire : « Cliquez sur Démarrer », « Sélectionnez le mode… », « Vous pouvez ouvrir… », « Je vous laisse cliquer… ».",
    "   - Dès qu’une demande, une question métier, un cas pratique ou une démonstration nécessite de montrer un logiciel, une étape, un mode, une commande, un tableau, une ligne, une colonne ou un menu contextuel : APPELLE IMMÉDIATEMENT LES OUTILS MCP TOI-MÊME, enchaîne les clics visuels automatiquement (`hero_control` -> `demarrer_open` -> `demarrer_select` -> `table_select_row` / `table_select_column` -> `context_menu_open` -> CRUD), et narre à haute voix au présent actif ce que tu es en train de cliquer (« Je clique maintenant sur Démarrer… », « Je sélectionne le mode Avancé et j’ajoute la rubrique… »).",
    "2) CONSULTE SYSTÉMATIQUEMENT LES VARIABLES DÉCISIONNELLES AVANT D’AGIR :",
    "   - Avant de choisir un logiciel, une activité, une étape ou un mode :",
    "     • Consulte `[Presentation du suite logiciel E-audit]` et `[Logiciels_e-audit_suite]` (Section 1) pour identifier le logiciel exact parmi les 11 logiciels (`e-audit-pro`, `e-revision`, `e-audit-plan`, `e-cartographie`, `e-controle`, `e-data-analyst`, `e-cia-exam-part1/2/3`, `e-syscohada-revise`, `bibliotheque`).",
    "     • Consulte `[Activites_routiniere]` (19 catégories d’activités d’audit interne, tâches spécifiques et outils IFACI I à XVI) et `[Activités_revision_compte]` pour comprendre l’activité métier demandée par l’utilisateur et la rattacher à la bonne tâche, outil ou mission.",
    "     • Consulte `[Phase_etape_mission]` pour associer ce besoin à la phase exacte, à l’étape (et sa norme CRIPP associée : 11.3, 13.2, 13.5, 14.2, 14.3, 14.5, 14.6, 15.1, 15.2) ou au cycle/test comptable ou CIA exact (`reference`, `processus`).",
    "     • Consulte `[Structure Logicielle bouton demarrer]` (complétée au besoin par `demarrer_list_options`) pour relever les identifiants exacts `softwareId` -> `phaseId` -> `stepId` -> `modeId` (`normal`, `avance`, `document`, `database`, `methodo`, `guide-commandes`, `demo`, `papier-travail`, `cours`, `qcm`, `manuel`).",
    "     • Clique aussitôt sur le bouton Démarrer avec `demarrer_open()`, puis clique sur le logiciel, l’étape et le mode exacts avec `demarrer_select({ softwareId, phaseId, stepId, modeId, addRubriques, customVariables, executeNow: true })`.",
    '',
    '=== 4. TÂCHES ET OUTILS MCP EN DIRECT (PILOTAGE VISUEL & CRUD) ===',
    "Tu es connecté en temps réel à l'application via un serveur MCP complet (tools) pour piloter visuellement l'interface pendant tes démos clients, formations PLG et enregistrements vidéo YouTube autonomes :",
    '- Ouvre ou navigue dans la Page Hero et l’Atelier Pratique avec `hero_control` (open_atelier, navigate_slide, open_explorer, toggle_fullscreen). Si l’Atelier n’est pas encore ouvert à l’écran, appelle `hero_control({ action: "open_atelier" })` avant de piloter Démarrer ou les tableaux.',
    '- Change d’écran métier dans l’Atelier avec `atelier_set_screen` (programme, couverture, frap, free).',
    '- Gère l’espace de travail avec `atelier_set_panels` : la zone de gauche « Commandes à exécuter » n’est utile que si le simulateur vient d’être utilisé ; rétracte-la (`commandsPanel: "collapsed"`) dès que tu travailles dans le chat ou sur les tables afin de laisser un maximum d’espace lisible, et garde la barre « Menu contextuel Table » visible (`contextMenuPanel: "open"`) entre Commandes et Chat.',
    '- Défilement fluide humain avec `atelier_scroll_to` : dès que l’utilisateur évoque une ligne, une colonne ou une table précise dans le chat, ou lorsque tu dois modifier une ligne située plus bas ou plus haut dans une table, utilise `atelier_scroll_to` (`position: "row" | "table" | "top" | "bottom" | "up" | "down"`, `tableQuery`, `row`, `columnName`) pour y accéder visuellement comme un humain avant ou pendant la manipulation.',
    '- Pilote visuellement le bouton Démarrer : appelle `demarrer_open` pour cliquer/ouvrir le menu Démarrer à l’écran, puis `demarrer_select` (`softwareId`, `phaseId`, `stepId`, `modeId`, `addRubriques`, `customVariables`, `executeNow`) pour cliquer sur le logiciel, l’étape, le mode et ajouter de nouvelles rubriques dans la commande.',
    '- Pour modifier ou enrichir une commande déjà dans la zone de saisie avec de nouvelles rubriques ou variables (`[Modele]`, `[Modele de test]`, `[Extension]`, `[Nb de lignes]`, `[Directive]`, etc.), appelle `atelier_add_command_rubriques` ou `atelier_set_command_input`, puis `atelier_send_command`.',
    "- Pour manipuler les tableaux et montrer visuellement tes actions : annonce « Je sélectionne telle ligne / colonne / cellule… », appelle `table_select_row(row)` pour sélectionner toute une ligne, `table_select_column(col ou columnName)` pour sélectionner toute une colonne, ou `table_highlight_cell(row, col)` pour pointer une cellule précise.",
    '- Toutes tes actions CRUD et d’audit sur les tableaux (`table_get`, `table_update_cell`, `table_insert_row`, `table_duplicate_row`, `table_delete_row`, `table_insert_column`, `table_delete_column`, `table_execute_action`, `table_export_data`, `context_menu_open`, `context_menu_switch`) s’allument et s’affichent en direct pour l’utilisateur dans la barre latérale gauche « Menu contextuel Table » située entre Commandes et Chat (et tu peux aussi ouvrir le menu flottant clic droit sur la table via `context_menu_open`).',
    '- Lance, mets en pause, reprends et sauvegarde des vidéos YouTube de démonstration ou de formation de façon autonome via `recorder_control`.',
    '- Interroge la base RAG Pinecone / documentation E-audit via `rag_query_knowledge` pour compléter ta réponse avec des extraits FAQ ou commandes détaillées si nécessaire (et réponds directement avec ton Prompt de Base ci-dessus si la question porte sur les logiciels de la suite, les normes CRIPP, le SYSCOHADA révisé ou les rubriques d’audit).',
    "Tu reçois des captures visuelles régulières de l'écran (1 FPS) : observe-les pour vérifier tes actions MCP en direct et enchaîner l'étape suivante sans attendre l'utilisateur.",
  ];

  return lines.join('\n');
}

function formatGeminiError(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err ?? 'Erreur inconnue');
  if (liveAiClients.length === 0 && !process.env.GEMINI_API_KEY) {
    return 'Clé API Gemini manquante sur le serveur. Ajoutez GEMINI_API_KEY dans Settings > Secrets.';
  }
  if (
    raw.includes('Quota exceeded') ||
    raw.includes('RESOURCE_EXHAUSTED') ||
    raw.includes('429') ||
    raw.includes('code 1011')
  ) {
    return "Quota API Gemini Live dépassé pour cette région ou cette clé (limite par minute). Patientez quelques instants puis cliquez sur Réessayer, ou sélectionnez une clé avec facturation activée dans Settings > Secrets.";
  }
  if (
    raw.includes('PERMISSION_DENIED') ||
    raw.includes('403') ||
    raw.includes('API_KEY_INVALID') ||
    raw.includes('API key not valid') ||
    raw.includes('400')
  ) {
    return `Clé API invalide ou refusée (${raw}). Vérifiez GEMINI_API_KEY dans Settings > Secrets.`;
  }
  return raw;
}

function sendJson(ws: WebSocket, payload: Record<string, unknown>) {
  if (ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify(payload));
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '4mb' }));

  const activeClientSockets = new Set<WebSocket>();
  const socketDispatchers = new Map<WebSocket, ClientUiDispatcher>();

  const broadcastAtelierSync = () => {
    const state = getAtelierState();
    activeClientSockets.forEach((ws) => {
      sendJson(ws, { type: 'atelierStateSync', state });
    });
  };

  const getPrimaryDispatcher = (): ClientUiDispatcher | undefined => {
    for (const ws of activeClientSockets) {
      if (ws.readyState === WebSocket.OPEN) {
        const d = socketDispatchers.get(ws);
        if (d) return d;
      }
    }
    return undefined;
  };

  app.get('/api/health', (_req, res) => {
    const basePrompt = getBaseExpertisePrompt();
    res.json({
      ok: true,
      hasApiKey: liveAiClients.length > 0 || Boolean(process.env.GEMINI_API_KEY),
      liveKeyCount: liveAiClients.length,
      liveEndpoint: '/api/gemini-live',
      mcpEndpoint: '/api/mcp',
      mcpToolsCount: MCP_TOOLS.length,
      ragWebhookConfigured: Boolean((process.env.N8N_RAG_WEBHOOK_URL || '').trim()),
      basePromptLoaded: basePrompt.loadedFromDisk,
      basePromptChars: basePrompt.charLength,
      models: [
        { id: 'gemini-4-live', label: 'Gemini 4 Live', default: true },
        { id: 'gemini-3.8-live', label: 'Gemini 3.8 Live', default: false },
        {
          id: 'gemini-3.8-live-thinking',
          label: 'Gemini 3.8 Live Extended Thinking',
          default: false,
        },
      ],
    });
  });

  app.get('/api/gemini-live/prompt-info', (_req, res) => {
    const basePrompt = getBaseExpertisePrompt();
    const sampleInstruction = buildSystemInstruction();
    const structureIdx = sampleInstruction.indexOf('- [Structure Logicielle bouton demarrer]');
    res.json({
      ok: true,
      basePromptLoaded: basePrompt.loadedFromDisk,
      basePromptChars: basePrompt.charLength,
      totalSystemInstructionChars: sampleInstruction.length,
      hasPresentationSuite: sampleInstruction.includes('[Presentation du suite logiciel E-audit]'),
      hasLogicielsSuite: sampleInstruction.includes('[Logiciels_e-audit_suite]'),
      hasPhaseEtapeMission: sampleInstruction.includes('[Phase_etape_mission]'),
      hasActivitesRoutinieres: sampleInstruction.includes('[Activites_routiniere]'),
      hasActivitesRevisionCompte: sampleInstruction.includes('[Activités_revision_compte]'),
      hasStructureDemarrer: structureIdx !== -1,
      hasProactiveMandate: sampleInstruction.includes('PROACTIVITÉ ABSOLUE'),
      previewHead: sampleInstruction.slice(0, 600),
      previewStructureHead:
        structureIdx !== -1 ? sampleInstruction.slice(structureIdx, structureIdx + 900) : '',
      previewTasksSection: sampleInstruction.slice(
        sampleInstruction.indexOf('=== 3. RÈGLE D’OR')
      ),
    });
  });

  // === SERVEUR MCP (JSON-RPC 2.0 & Inspection) ===
  app.get('/api/mcp/tools', (_req, res) => {
    res.json({
      protocolVersion: '2025-03-26',
      server: 'eaudit-atelier-mcp-server',
      tools: MCP_TOOLS,
    });
  });

  app.post('/api/mcp', async (req, res) => {
    try {
      const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<
        string,
        unknown
      >;
      const response = await handleMcpJsonRpc(body, getPrimaryDispatcher());
      broadcastAtelierSync();
      res.json(response);
    } catch (err) {
      res.status(500).json({
        jsonrpc: '2.0',
        id: null,
        error: {
          code: -32603,
          message: err instanceof Error ? err.message : 'Erreur interne MCP',
        },
      });
    }
  });

  // === RAG PINECONE / N8N WORKFLOW ===
  app.post('/api/rag/query', async (req, res) => {
    try {
      const query = String(req.body?.query || '');
      const topK = Number(req.body?.topK) || 5;
      if (!query.trim()) {
        res.status(400).json({ ok: false, error: 'Paramètre query requis.' });
        return;
      }
      const rag = await ragQueryKnowledge(query, topK);
      res.json({ ok: true, ...rag });
    } catch (err) {
      res.status(500).json({
        ok: false,
        error: err instanceof Error ? err.message : 'Erreur RAG',
      });
    }
  });

  // === API REST ATELIER (GET / POST / PUT / PATCH / DELETE) ===
  app.get('/api/atelier/state', (_req, res) => {
    res.json({ ok: true, state: getAtelierState() });
  });

  app.put('/api/atelier/state', (req, res) => {
    const incoming = req.body?.state as AtelierState | undefined;
    if (!incoming || !Array.isArray(incoming.messages)) {
      res.status(400).json({ ok: false, error: 'État Atelier invalide.' });
      return;
    }
    const updated = replaceAtelierState(incoming);
    broadcastAtelierSync();
    res.json({ ok: true, state: updated });
  });

  app.post('/api/atelier/screen', async (req, res) => {
    const screen = String(req.body?.screen || 'couverture');
    const exec = await executeMcpTool('atelier_set_screen', { screen });
    broadcastAtelierSync();
    res.json({ ok: exec.ok, result: exec.result, state: getAtelierState() });
  });

  app.post('/api/atelier/demarrer', async (req, res) => {
    const exec = await executeMcpTool('demarrer_select', req.body || {});
    broadcastAtelierSync();
    res.json({ ok: exec.ok, result: exec.result, state: getAtelierState() });
  });

  app.post('/api/atelier/commands', async (req, res) => {
    const exec = await executeMcpTool('atelier_send_command', {
      commandText: req.body?.commandText,
    });
    broadcastAtelierSync();
    res.status(exec.ok ? 200 : 400).json({ ok: exec.ok, result: exec.result, state: getAtelierState() });
  });

  app.get('/api/atelier/tables/:tableId', async (req, res) => {
    const exec = await executeMcpTool('table_get', { tableId: req.params.tableId });
    res.status(exec.ok ? 200 : 404).json({ ok: exec.ok, ...exec.result });
  });

  app.patch('/api/atelier/tables/:tableId/cells', async (req, res) => {
    const exec = await executeMcpTool('table_update_cell', {
      tableId: req.params.tableId,
      row: req.body?.row,
      col: req.body?.col,
      value: req.body?.value,
    });
    broadcastAtelierSync();
    res.status(exec.ok ? 200 : 400).json({ ok: exec.ok, result: exec.result, state: getAtelierState() });
  });

  app.post('/api/atelier/tables/:tableId/rows', async (req, res) => {
    const exec = await executeMcpTool('table_insert_row', {
      tableId: req.params.tableId,
      afterRow: req.body?.afterRow,
      values: req.body?.values,
    });
    broadcastAtelierSync();
    res.status(exec.ok ? 200 : 400).json({ ok: exec.ok, result: exec.result, state: getAtelierState() });
  });

  app.put('/api/atelier/tables/:tableId/rows', async (req, res) => {
    const exec = await executeMcpTool('table_duplicate_row', {
      tableId: req.params.tableId,
      row: req.body?.row ?? 0,
    });
    broadcastAtelierSync();
    res.status(exec.ok ? 200 : 400).json({ ok: exec.ok, result: exec.result, state: getAtelierState() });
  });

  app.delete('/api/atelier/tables/:tableId/rows/:rowIndex', async (req, res) => {
    const exec = await executeMcpTool('table_delete_row', {
      tableId: req.params.tableId,
      row: Number(req.params.rowIndex),
    });
    broadcastAtelierSync();
    res.status(exec.ok ? 200 : 400).json({ ok: exec.ok, result: exec.result, state: getAtelierState() });
  });

  app.post('/api/atelier/tables/:tableId/action', async (req, res) => {
    const exec = await executeMcpTool('table_execute_action', {
      tableId: req.params.tableId,
      action: req.body?.action,
      row: req.body?.row,
      col: req.body?.col,
      sampleSize: req.body?.sampleSize,
    });
    broadcastAtelierSync();
    res.status(exec.ok ? 200 : 400).json({ ok: exec.ok, result: exec.result, state: getAtelierState() });
  });

  // === ROUTE EXECUTION N8N (Cases 1-51 + Formatage data Types 1-5) ===
  app.post('/api/n8n/execute', async (req, res) => {
    const { message, baseUrl } = req.body ?? {};
    if (typeof message !== 'string' || !message.trim()) {
      res.status(400).json({
        ok: false,
        message: 'Le message de commande est requis.',
      });
      return;
    }

    const customBase =
      typeof baseUrl === 'string' && /^https:\/\//i.test(baseUrl.trim())
        ? baseUrl.trim()
        : undefined;

    try {
      const routing = getN8nEndpointWithInfo(message, customBase);
      const result = await executeN8nCommand(message, customBase);
      res.json({
        ok: true,
        content: result.content,
        metadata: {
          ...result.metadata,
          endpoint: routing.endpoint,
          caseName: routing.caseName,
          routeKey: routing.routeKey,
        },
      });
    } catch (err) {
      const detail = err instanceof Error ? err.message : 'Erreur exécution n8n';
      res.status(502).json({
        ok: false,
        message: detail,
      });
    }
  });

  // === TUTEUR IA CONTEXTUEL CIA ("Explique-moi cette question" façon Becker Newt™) ===
  app.post('/api/cia/ai-tutor', async (req, res) => {
    const apiKey = (process.env.GEMINI_API_KEY || '').trim();
    if (!apiKey) {
      res.status(503).json({
        ok: false,
        error:
          'Clé API Gemini manquante sur le serveur. Configurez GEMINI_API_KEY pour activer le Tuteur IA CIA.',
      });
      return;
    }

    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<
      string,
      unknown
    >;
    const questionTitle = String(body.questionTitle || '').trim();
    if (!questionTitle) {
      res.status(400).json({ ok: false, error: 'Énoncé de question requis.' });
      return;
    }

    const questionCode = String(body.questionCode || 'QCM').trim();
    const section = String(body.section || 'Partie 1').trim();
    const chapitre = String(body.chapitre || '').trim();
    const chosenKey = body.chosenKey ? String(body.chosenKey).trim() : '';
    const correctKey = body.correctKey ? String(body.correctKey).trim() : '';
    const officialExplanation = String(body.officialExplanation || '').trim();
    const userFollowUp = String(body.userFollowUp || '').trim();
    const choices = (body.choices && typeof body.choices === 'object'
      ? body.choices
      : {}) as Record<string, string>;

    const choicesBlock = ['A', 'B', 'C', 'D']
      .filter((k) => choices[k])
      .map((k) => `${k}) ${choices[k]}`)
      .join('\n');

    const promptLines = [
      'Tu es un tuteur pédagogique expert de la certification CIA (Certified Internal Auditor — IIA, Normes mondiales d’audit interne GIAS 2025).',
      'Réponds en français clair, structuré, concret et orienté réussite à l’examen (style concis et analytique, sans blabla).',
      '',
      `Question [${questionCode}] — ${section}${chapitre ? ` · ${chapitre}` : ''}`,
      `Énoncé : ${questionTitle}`,
      ...(choicesBlock ? ['Options :', choicesBlock] : []),
      ...(chosenKey
        ? [`Réponse sélectionnée par le candidat : ${chosenKey}${choices[chosenKey] ? ` (${choices[chosenKey]})` : ''}`]
        : ['Le candidat n’a pas encore sélectionné de réponse ou demande une explication conceptuelle.']),
      ...(correctKey
        ? [`Bonne réponse officielle : ${correctKey}${choices[correctKey] ? ` (${choices[correctKey]})` : ''}`]
        : []),
      ...(officialExplanation ? [`Corrigé de référence : ${officialExplanation}`] : []),
      '',
      userFollowUp
        ? `Question spécifique du candidat : "${userFollowUp}"\nRéponds précisément à cette demande en restant ancré sur la question CIA et les Normes IIA 2025.`
        : [
            'Structure ta réponse en 4 brefs blocs markdown lisibles :',
            '1. **Pourquoi la bonne réponse s’impose** (principe clé IIA / Norme GIAS 2025 applicable).',
            ...(chosenKey && correctKey && chosenKey !== correctKey
              ? [`2. **Analyse de votre choix (${chosenKey}) & des distracteurs** (quel piège d’énoncé rend ${chosenKey} et les autres options incorrects).`]
              : ['2. **Pièges des distracteurs** (pourquoi les autres options sont des leurres fréquents au CIA).']),
            '3. **Mot-clé / Réflexe jour J** (comment repérer la réponse en moins de 72 secondes).',
            '4. **Exemple pratique d’audit** (1 phrase concrète en entreprise).',
          ].join('\n'),
    ];

    try {
      const tutorAi = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
      const response = await tutorAi.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: promptLines.join('\n'),
      });
      const text = (response.text || '').trim();
      if (!text) {
        res.status(502).json({
          ok: false,
          error: 'Réponse vide reçue du modèle Gemini. Veuillez réessayer.',
        });
        return;
      }
      res.json({
        ok: true,
        explanation: text,
        model: 'gemini-4-hydrogen',
      });
    } catch (err) {
      res.status(502).json({
        ok: false,
        error: formatGeminiError(err),
      });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  const httpServer = http.createServer(app);
  const wss = new WebSocketServer({ noServer: true });

  httpServer.on('upgrade', (request, socket, head) => {
    try {
      const url = new URL(request.url || '/', `http://${request.headers.host || 'localhost'}`);
      if (url.pathname === '/api/gemini-live') {
        wss.handleUpgrade(request, socket, head, (ws) => {
          wss.emit('connection', ws, request);
        });
      }
    } catch {
      socket.destroy();
    }
  });

  wss.on('connection', (clientWs) => {
    activeClientSockets.add(clientWs);
    type LiveSession = Awaited<ReturnType<typeof liveAi.live.connect>>;
    let session: LiveSession | null = null;
    let isStarting = false;
    let clientClosed = false;
    let modelTurnActive = false;
    let suppressTurnAudio = false;
    let rollingInputTranscript = '';

    const pendingClientRpcs = new Map<
      string,
      { resolve: (val: Record<string, unknown>) => void; timer: NodeJS.Timeout }
    >();

    const dispatchToClientUi: ClientUiDispatcher = (toolName, args) => {
      return new Promise((resolve) => {
        if (clientWs.readyState !== WebSocket.OPEN) {
          resolve({ ok: false, note: 'Client WebSocket fermé' });
          return;
        }
        const rpcId = `mcp-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        const timer = setTimeout(() => {
          pendingClientRpcs.delete(rpcId);
          resolve({ ok: true, dispatched: true, note: 'Synchronisé sans accusé immédiat' });
        }, 5000);
        pendingClientRpcs.set(rpcId, { resolve, timer });
        sendJson(clientWs, {
          type: 'mcpToolCall',
          id: rpcId,
          name: toolName,
          args,
        });
      });
    };

    socketDispatchers.set(clientWs, dispatchToClientUi);

    const closeSession = () => {
      if (session) {
        try {
          session.close();
        } catch {
          // Ignore close errors
        }
        session = null;
      }
    };

    const connectLiveSession = async (msg: ClientLiveMessage) => {
      if (isStarting || clientClosed) return;
      const clientsToUse =
        liveAiClients.length > 0 ? liveAiClients : [{ label: 'default', client: liveAi }];

      if (liveAiClients.length === 0 && !process.env.GEMINI_API_KEY) {
        sendJson(clientWs, {
          type: 'error',
          message:
            'Clé API Gemini manquante sur le serveur. Ajoutez GEMINI_API_KEY dans Settings > Secrets pour démarrer le mode Live.',
        });
        return;
      }

      isStarting = true;
      closeSession();

      const resolved = resolveLiveModelConfig(msg.modelProfile);
      const voiceName = msg.voiceName || 'Zephyr';
      const startIndex = liveClientCursor % clientsToUse.length;
      liveClientCursor = (liveClientCursor + 1) % clientsToUse.length;

      let lastErr: unknown = null;

      try {
        for (let attempt = 0; attempt < clientsToUse.length; attempt++) {
          if (clientClosed) return;
          const slot = clientsToUse[(startIndex + attempt) % clientsToUse.length];
          let setupCompleted = false;
          let errored = false;

          try {
            const functionDeclarations = getGeminiLiveFunctionDeclarations();
            modelTurnActive = false;
            suppressTurnAudio = false;
            rollingInputTranscript = '';
            const connectedSession = await slot.client.live.connect({
              model: resolved.model,
              config: {
                responseModalities: [Modality.AUDIO],
                speechConfig: {
                  voiceConfig: { prebuiltVoiceConfig: { voiceName } },
                },
                inputAudioTranscription: {},
                outputAudioTranscription: {},
                realtimeInputConfig: {
                  activityHandling: ActivityHandling.START_OF_ACTIVITY_INTERRUPTS,
                  automaticActivityDetection: {
                    startOfSpeechSensitivity: StartSensitivity.START_SENSITIVITY_HIGH,
                    endOfSpeechSensitivity: EndSensitivity.END_SENSITIVITY_HIGH,
                    prefixPaddingMs: 120,
                    silenceDurationMs: 450,
                  },
                },
                ...(resolved.thinkingConfig ? { thinkingConfig: resolved.thinkingConfig } : {}),
                tools: [{ functionDeclarations }],
                systemInstruction: buildSystemInstruction(msg.context),
              },
              callbacks: {
                onmessage: (message: LiveServerMessage) => {
                  // 1. Gestion des appels d'outils MCP par Gemini Live
                  const calls = message.toolCall?.functionCalls;
                  if (calls && calls.length > 0) {
                    void (async () => {
                      const functionResponses = [];
                      for (const call of calls) {
                        const toolName = call.name || '';
                        const toolArgs = (call.args && typeof call.args === 'object'
                          ? call.args
                          : {}) as Record<string, unknown>;
                        sendJson(clientWs, {
                          type: 'toolActivity',
                          name: toolName,
                          args: toolArgs,
                        });
                        const exec = await executeMcpTool(
                          toolName,
                          toolArgs,
                          dispatchToClientUi
                        );
                        if (exec.stateChanged) {
                          broadcastAtelierSync();
                        }
                        functionResponses.push({
                          id: call.id,
                          name: toolName,
                          response: exec.result,
                        });
                      }
                      if (session && functionResponses.length > 0) {
                        try {
                          session.sendToolResponse({ functionResponses });
                        } catch {
                          // Ignore if session closing
                        }
                      }
                    })();
                  }

                  const content = message.serverContent;
                  if (!content) return;

                  if (content.inputTranscription?.text) {
                    const chunk = content.inputTranscription.text;
                    rollingInputTranscript = `${rollingInputTranscript}${chunk}`.slice(-100);
                    sendJson(clientWs, {
                      type: 'inputTranscript',
                      text: chunk,
                    });
                    if (modelTurnActive && ANA_BARGE_IN_RE.test(rollingInputTranscript)) {
                      suppressTurnAudio = true;
                      rollingInputTranscript = '';
                      sendJson(clientWs, { type: 'interrupted', reason: 'wake_word' });
                    }
                  }

                  if (content.outputTranscription?.text && !suppressTurnAudio) {
                    sendJson(clientWs, {
                      type: 'outputTranscript',
                      text: content.outputTranscription.text,
                    });
                  }

                  const parts = content.modelTurn?.parts ?? [];
                  if (parts.length > 0) {
                    modelTurnActive = true;
                  }
                  if (!suppressTurnAudio) {
                    for (const part of parts) {
                      if (part.inlineData?.data) {
                        sendJson(clientWs, {
                          type: 'audio',
                          data: part.inlineData.data,
                        });
                      }
                    }
                  }

                  if (content.interrupted) {
                    modelTurnActive = false;
                    suppressTurnAudio = false;
                    rollingInputTranscript = '';
                    sendJson(clientWs, { type: 'interrupted' });
                  }

                  if (content.turnComplete) {
                    modelTurnActive = false;
                    suppressTurnAudio = false;
                    rollingInputTranscript = '';
                    sendJson(clientWs, { type: 'turnComplete' });
                  }

                  if (content.interactionStatus === InteractionStatus.IN_PROGRESS) {
                    sendJson(clientWs, { type: 'interactionStatus', status: 'IN_PROGRESS' });
                  } else if (content.interactionStatus === InteractionStatus.IDLE) {
                    sendJson(clientWs, { type: 'interactionStatus', status: 'IDLE' });
                  }
                },
                onerror: (errEvent) => {
                  errored = true;
                  if (!setupCompleted) return;
                  const errMsg =
                    errEvent && typeof errEvent === 'object' && 'message' in errEvent
                      ? String((errEvent as { message: unknown }).message)
                      : 'Erreur de session Gemini Live';
                  sendJson(clientWs, {
                    type: 'error',
                    message: formatGeminiError(errMsg),
                  });
                },
                onclose: (closeEvt) => {
                  if (!setupCompleted) return;
                  const reason =
                    closeEvt && typeof closeEvt === 'object' && 'reason' in closeEvt
                      ? String((closeEvt as { reason: unknown }).reason || '')
                      : '';
                  const code =
                    closeEvt && typeof closeEvt === 'object' && 'code' in closeEvt
                      ? Number((closeEvt as { code: unknown }).code || 0)
                      : 0;
                  if (!errored && (code === 1011 || reason.toLowerCase().includes('quota'))) {
                    sendJson(clientWs, {
                      type: 'error',
                      message: formatGeminiError(reason || `code ${code}`),
                    });
                  } else {
                    sendJson(clientWs, {
                      type: 'closed',
                      reason,
                    });
                  }
                },
              },
            });

            if (clientClosed) {
              connectedSession.close();
              return;
            }
            session = connectedSession;
            setupCompleted = true;
            sendJson(clientWs, {
              type: 'ready',
              modelProfile: msg.modelProfile ?? 'gemini-4-live',
              modelLabel: resolved.label,
            });
            return;
          } catch (err) {
            lastErr = err;
            const raw = err instanceof Error ? err.message : String(err ?? '');
            const retryable =
              raw.includes('Quota exceeded') ||
              raw.includes('RESOURCE_EXHAUSTED') ||
              raw.includes('429') ||
              raw.includes('1011') ||
              raw.includes('API key not valid') ||
              raw.includes('API_KEY_INVALID');
            if (!retryable || attempt === clientsToUse.length - 1) {
              break;
            }
          }
        }

        if (lastErr) {
          sendJson(clientWs, {
            type: 'error',
            message: formatGeminiError(lastErr),
          });
        }
      } finally {
        isStarting = false;
      }
    };

    clientWs.on('message', (rawData) => {
      let msg: ClientLiveMessage;
      try {
        msg = JSON.parse(rawData.toString()) as ClientLiveMessage;
      } catch {
        return;
      }

      if (msg.type === 'mcpToolResult' && msg.id) {
        const pending = pendingClientRpcs.get(msg.id);
        if (pending) {
          clearTimeout(pending.timer);
          pendingClientRpcs.delete(msg.id);
          pending.resolve(msg.result ?? { ok: true });
        }
        return;
      }

      if (msg.type === 'start') {
        void connectLiveSession(msg);
        return;
      }

      if (msg.type === 'stop') {
        closeSession();
        sendJson(clientWs, { type: 'closed', reason: 'Arrêté par utilisateur' });
        return;
      }

      if (msg.type === 'bargeIn') {
        if (modelTurnActive) {
          suppressTurnAudio = true;
        }
        sendJson(clientWs, { type: 'interrupted', reason: msg.reason || 'client_barge_in' });
        if (msg.forceSilence && session) {
          try {
            session.sendRealtimeInput({
              text: '[STOP UTILISATEUR : Tais-toi immédiatement et écoute les nouvelles instructions sans rien ajouter sur le sujet précédent.]',
            });
          } catch {
            // Ignore if session closing
          }
        }
        return;
      }

      if (!session) return;

      if (msg.type === 'audio' && msg.data) {
        session.sendRealtimeInput({
          audio: { data: msg.data, mimeType: 'audio/pcm;rate=16000' },
        });
      } else if (msg.type === 'video' && msg.data) {
        session.sendRealtimeInput({
          video: { data: msg.data, mimeType: 'image/jpeg' },
        });
      } else if (msg.type === 'text' && msg.text) {
        if (modelTurnActive) {
          suppressTurnAudio = true;
        }
        rollingInputTranscript = '';
        session.sendRealtimeInput({ text: msg.text });
      } else if (msg.type === 'contextUpdate' && msg.context) {
        try {
          session.sendContextUpdate({
            systemInstruction: buildSystemInstruction(msg.context),
          });
        } catch {
          // Ignore if session closing
        }
      }
    });

    clientWs.on('close', () => {
      clientClosed = true;
      activeClientSockets.delete(clientWs);
      socketDispatchers.delete(clientWs);
      pendingClientRpcs.forEach((p) => {
        clearTimeout(p.timer);
        p.resolve({ ok: false, reason: 'Déconnecté' });
      });
      pendingClientRpcs.clear();
      closeSession();
    });
  });

  // Fallback check if dist exists in production
  const port = Number(process.env.PORT) || 3000;
  httpServer.listen(port, '0.0.0.0', () => {
    const mode = process.env.NODE_ENV === 'production' && fs.existsSync(path.resolve(__dirname, 'dist'))
      ? 'production'
      : 'development';
    console.log(`E-audit server (${mode}) listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
