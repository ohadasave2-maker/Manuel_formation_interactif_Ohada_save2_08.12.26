import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const CONTEXT_LOGICIEL_PATH = path.resolve(
  __dirname,
  '..',
  'Ressources logiciel',
  'Contexte logiciel',
  'Context logiciel.txt'
);

const VARIABLES_DECISION_PATH = path.resolve(
  __dirname,
  '..',
  'Ressources logiciel',
  'Contexte logiciel',
  'Variables_decision_E-audit.json'
);

const DEMARRER_MENU_TSX_PATH = path.resolve(
  __dirname,
  '..',
  'src',
  'components',
  'execution',
  'DemarrerMenu.tsx'
);

let cachedBasePrompt: { text: string; sourcePath: string; loadedFromDisk: boolean } | null = null;

interface ParsedMenuNode {
  id?: string;
  label?: string;
  reference?: string;
  children: Record<string, ParsedMenuNode[]>;
}

interface DecisionVariablesBundle {
  phaseEtapeMission?: {
    metadata?: Record<string, unknown>;
    logiciels?: Array<{
      id: string;
      label: string;
      phases?: Array<{
        id: string;
        label: string;
        etapes?: Array<{ id: string; label: string; norme?: string }>;
        cycles?: Array<{
          id: string;
          label: string;
          tests?: Array<{ id: string; reference?: string; label: string; processus?: string }>;
        }>;
      }>;
    }>;
  };
  logicielsEauditSuite?: {
    metadata?: Record<string, unknown>;
    logiciels?: Array<{ id: string; label: string }>;
  };
  activitesRoutinieres?: {
    metadata?: Record<string, unknown>;
    activite_routiniere?: Array<{
      id: string;
      label: string;
      phases_et_etapes_de_mission?: Array<{
        id: string;
        label: string;
        etapes?: Array<{ id: string; label: string }>;
      }>;
      exemples_taches_specifiques?: Array<{ id: string; label: string }>;
      outils?: Array<{ id: string; label: string }>;
      items?: Array<{ id: string; label: string }>;
    }>;
  };
}

function extractQuotedField(line: string, key: string): string | undefined {
  const singleMatch = line.match(new RegExp(`^${key}:\\s*'((?:\\\\'|[^'])*)'`));
  if (singleMatch) {
    return singleMatch[1].replace(/\\'/g, "'");
  }
  const doubleMatch = line.match(new RegExp(`^${key}:\\s*"((?:\\\\"|[^"])*)"`));
  if (doubleMatch) {
    return doubleMatch[1].replace(/\\"/g, '"');
  }
  return undefined;
}

/**
 * Extrait de manière déterministe la hiérarchie complète du bouton Démarrer
 * (11 logiciels -> phases -> étapes / cycles & tests -> modes) depuis DemarrerMenu.tsx
 * afin d'alimenter la variable `[Structure Logicielle bouton demarrer]` dans le prompt système.
 */
function buildStructureDemarrerSection(): string {
  try {
    if (!fs.existsSync(DEMARRER_MENU_TSX_PATH)) {
      return '';
    }
    const src = fs.readFileSync(DEMARRER_MENU_TSX_PATH, 'utf8');
    const start = src.indexOf('const MENU_DATA');
    if (start === -1) return '';
    const end = src.indexOf('// ===', start + 50);
    const slice = src.slice(start, end > 0 ? end : undefined);
    const lines = slice.split(/\r?\n/);

    const root: ParsedMenuNode[] = [];
    const stack: { key: string; arr: ParsedMenuNode[]; current?: ParsedMenuNode; braceDepth: number }[] = [];
    let depth = 0;
    let inBacktick = false;

    for (const raw of lines) {
      const line = raw.trim();
      if (!line || line.startsWith('//')) continue;

      if (inBacktick) {
        if (line.includes('`')) inBacktick = false;
        continue;
      }
      const backticks = (line.match(/`/g) || []).length;
      if (backticks % 2 === 1) {
        inBacktick = true;
        continue;
      }

      const openBraces = (line.match(/\{/g) || []).length;
      const closeBraces = (line.match(/\}/g) || []).length;
      const arrMatch = line.match(/^(phases|etapes|cycles|tests|modes)\s*:\s*\[/);
      const logicielsStart = line.startsWith('const MENU_DATA');

      if (logicielsStart) {
        stack.push({ key: 'logiciels', arr: root, braceDepth: depth });
      } else if (arrMatch) {
        const parent = stack[stack.length - 1]?.current;
        if (parent) {
          const k = arrMatch[1];
          parent.children[k] = parent.children[k] || [];
          stack.push({ key: k, arr: parent.children[k], braceDepth: depth });
        }
      } else if (/^modes\s*:\s*(MODES|ECIA_MODES)/.test(line)) {
        const refMatch = line.match(/^modes\s*:\s*(MODES|ECIA_MODES)/);
        const parent = stack[stack.length - 1]?.current;
        if (parent && refMatch) {
          parent.children.modes =
            refMatch[1] === 'ECIA_MODES'
              ? [
                  { id: 'cours', label: 'Cours', children: {} },
                  { id: 'qcm', label: 'Question Qcm', children: {} },
                ]
              : [
                  { id: 'normal', label: 'Mode normal', children: {} },
                  { id: 'demo', label: 'Demo', children: {} },
                  { id: 'avance', label: 'Avancé', children: {} },
                  { id: 'methodo', label: 'Methodo audit', children: {} },
                  { id: 'guide-commandes', label: 'Guide des commandes', children: {} },
                  { id: 'manuel', label: 'Manuel', children: {} },
                ];
        }
      }

      const top = stack[stack.length - 1];
      if (top && openBraces > 0 && line.startsWith('{') && depth === top.braceDepth) {
        const item: ParsedMenuNode = { children: {} };
        top.arr.push(item);
        top.current = item;
      }

      if (top?.current && depth === top.braceDepth + 1) {
        const id = extractQuotedField(line, 'id');
        if (id) top.current.id = id;
        const label = extractQuotedField(line, 'label');
        if (label) top.current.label = label;
        const reference = extractQuotedField(line, 'reference');
        if (reference) top.current.reference = reference;
      }

      depth += openBraces - closeBraces;
      while (stack.length > 1 && depth < stack[stack.length - 1].braceDepth) {
        stack.pop();
      }
      if (top && depth === top.braceDepth && line.startsWith(']')) {
        stack.pop();
      }
    }

    if (root.length === 0) return '';

    const out: string[] = [
      '- [Structure Logicielle bouton demarrer]',
      '  Arborescence exacte disponible dans le bouton Démarrer (format: softwareId -> phaseId -> stepId [ou cycle -> testId] -> modeId) :',
    ];

    for (const log of root) {
      out.push(`  * Logiciel [${log.id}] "${log.label}"`);
      for (const ph of log.children.phases || []) {
        const phModes = Array.from(
          new Set((ph.children.modes || []).map((m) => (m.id ? `${m.id} (${m.label || m.id})` : '')).filter(Boolean))
        ).join(', ');
        out.push(`    - Phase [${ph.id}] "${ph.label}"${phModes ? ` | modes: ${phModes}` : ''}`);
        for (const et of ph.children.etapes || []) {
          const mList = Array.from(new Set((et.children.modes || []).map((m) => m.id).filter(Boolean))).join(', ');
          out.push(`      • Étape [${et.id}] "${et.label}"${mList ? ` | modes: ${mList}` : ''}`);
        }
        for (const cy of ph.children.cycles || []) {
          const tests = cy.children.tests || [];
          const firstModes = Array.from(
            new Set((tests[0]?.children.modes || []).map((m) => m.id).filter(Boolean))
          ).join(', ');
          const testSummary = tests
            .map((t) => `${t.id}${t.reference ? ` [${t.reference}]` : ''} "${t.label}"`)
            .join(' ; ');
          out.push(
            `      • Cycle [${cy.id}] "${cy.label}"${firstModes ? ` (modes tests: ${firstModes})` : ''} -> Tests: ${testSummary}`
          );
        }
      }
    }

    return out.join('\n');
  } catch (err) {
    console.warn('[PromptContext] Impossible d’extraire DemarrerMenu.tsx:', err);
    return '';
  }
}

/**
 * Charge et compacte les variables de décision métier :
 * - `[Logiciels_e-audit_suite]` (11 logiciels officiels)
 * - `[Phase_etape_mission]` (logiciels -> phases -> étapes/normes CRIPP ou cycles/tests/processus)
 * - `[Activites_routiniere]` (19 catégories d'activités d'un service d'audit interne + outils IFACI)
 * - `[Activités_revision_compte]` (mapping vers les cycles et tests de révision comptable)
 */
function buildDecisionVariablesSection(): string {
  try {
    if (!fs.existsSync(VARIABLES_DECISION_PATH)) {
      return '';
    }
    const raw = fs.readFileSync(VARIABLES_DECISION_PATH, 'utf8');
    const parsed = JSON.parse(raw) as DecisionVariablesBundle;
    const sections: string[] = [];

    // 1. [Logiciels_e-audit_suite]
    const logicielsList = parsed.logicielsEauditSuite?.logiciels || [];
    if (logicielsList.length > 0) {
      sections.push(
        '- [Logiciels_e-audit_suite]',
        `  Liste officielle des ${logicielsList.length} logiciels de la suite : ${logicielsList
          .map((l) => `${l.id} ("${l.label}")`)
          .join(' | ')}`
      );
    }

    // 2. [Phase_etape_mission]
    const phaseLogiciels = parsed.phaseEtapeMission?.logiciels || [];
    if (phaseLogiciels.length > 0) {
      sections.push(
        '',
        '- [Phase_etape_mission]',
        '  Référentiel décisionnel logiciel -> phase -> étape (avec norme CRIPP associée) ou cycle -> test (avec référence et processus) :'
      );
      for (const log of phaseLogiciels) {
        sections.push(`  * Logiciel [${log.id}] "${log.label}"`);
        for (const ph of log.phases || []) {
          sections.push(`    - Phase [${ph.id}] "${ph.label}"`);
          for (const et of ph.etapes || []) {
            sections.push(
              `      • Étape [${et.id}] "${et.label}"${et.norme ? ` | Norme: ${et.norme}` : ''}`
            );
          }
          for (const cy of ph.cycles || []) {
            const testsStr = (cy.tests || [])
              .map(
                (t) =>
                  `${t.id}${t.reference ? ` [${t.reference}]` : ''} "${t.label}"${
                    t.processus ? ` (${t.processus})` : ''
                  }`
              )
              .join(' ; ');
            sections.push(`      • Cycle [${cy.id}] "${cy.label}" -> ${testsStr}`);
          }
        }
      }
    }

    // 3. [Activites_routiniere]
    const activites = parsed.activitesRoutinieres?.activite_routiniere || [];
    if (activites.length > 0) {
      sections.push(
        '',
        '- [Activites_routiniere]',
        `  Référentiel des ${activites.length} catégories d’activités routinières d’un service d’audit interne (permet de relier toute demande métier d’un auditeur/DAI à l’étape, outil IFACI ou logiciel adapté) :`
      );
      for (const cat of activites) {
        sections.push(`  * Catégorie [${cat.id}] "${cat.label}"`);
        if (cat.phases_et_etapes_de_mission?.length) {
          for (const ph of cat.phases_et_etapes_de_mission) {
            const etStr = (ph.etapes || []).map((e) => `${e.id} ("${e.label}")`).join(' ; ');
            sections.push(`    - ${ph.label} [${ph.id}]: ${etStr}`);
          }
        }
        if (cat.exemples_taches_specifiques?.length) {
          sections.push(
            `    - Tâches spécifiques: ${cat.exemples_taches_specifiques
              .map((t) => `${t.id} ("${t.label}")`)
              .join(' ; ')}`
          );
        }
        if (cat.outils?.length) {
          sections.push(
            `    - Outils: ${cat.outils.map((o) => `${o.id} ("${o.label}")`).join(' ; ')}`
          );
        }
        if (cat.items?.length) {
          sections.push(
            `    - Activités / Items: ${cat.items.map((i) => `${i.id} ("${i.label}")`).join(' ; ')}`
          );
        }
      }
    }

    // 4. [Activités_revision_compte]
    sections.push(
      '',
      '- [Activités_revision_compte]',
      '  Pour toute activité de révision des comptes / commissariat aux comptes (CAC) / contrôle des cycles comptables SYSCOHADA : consulter `e-revision` (Planification -> Design, Implementation, Evaluation risque, Matrice de contrôle des comptes ; Revue analytique -> Règles et méthodes comptables, Lead balance, Leadsheet, Revue analytique générale ; Programme de contrôle -> 10 cycles Trésorerie..Impôts et taxes, 59 tests AA040..NN300 ; Synthèse de mission -> Recos, Rapport de synthèse CAC) ainsi que `e-syscohada-revise` (Liasses fiscales) et `e-data-analyst` (Échantillonnage & Détection fraude).'
    );

    return sections.join('\n');
  } catch (err) {
    console.warn('[PromptContext] Impossible de lire Variables_decision_E-audit.json:', err);
    return '';
  }
}

/**
 * Nettoie et compacte les blocs redondants du prompt de base tout en préservant
 * intégralement l'expertise métier, les normes CRIPP 1.1-15.2, `[Presentation du suite logiciel E-audit]`,
 * les règles [Complement] / [Rubrique audit] / [Linkedin style] / [Cible] / [Objectif produit],
 * et en intégrant `[Logiciels_e-audit_suite]`, `[Phase_etape_mission]`, `[Activites_routiniere]`,
 * `[Activités_revision_compte]` et `[Structure Logicielle bouton demarrer]`.
 */
function sanitizeBasePrompt(rawContent: string): string {
  const structureMarkerIdx = rawContent.indexOf('- [Structure Logicielle bouton demarrer]');
  const body =
    structureMarkerIdx > 0 ? rawContent.slice(0, structureMarkerIdx) : rawContent;

  const lines = body.replace(/\r\n/g, '\n').split('\n');
  const cleanedLines: string[] = [];

  let seenNormeSection = false;
  let skippingDuplicateNorme = false;
  let normeIndent = 0;

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();

    if (trimmed === '- [Norme X]') {
      if (!seenNormeSection) {
        seenNormeSection = true;
        skippingDuplicateNorme = false;
        cleanedLines.push(rawLine);
        continue;
      } else {
        skippingDuplicateNorme = true;
        normeIndent = rawLine.search(/\S/);
        cleanedLines.push(
          `${' '.repeat(Math.max(0, normeIndent))}- [Norme X] (voir référentiel complet Norme 1.1 à 15.2 ci-dessus)`
        );
        continue;
      }
    }

    if (skippingDuplicateNorme) {
      if (!trimmed) continue;
      const indent = rawLine.search(/\S/);
      if (indent > normeIndent) {
        continue;
      }
      skippingDuplicateNorme = false;
    }

    if (
      trimmed === 'Jjj' ||
      trimmed === '- Jjj' ||
      trimmed === '- j' ||
      trimmed === '- H' ||
      trimmed === '-'
    ) {
      continue;
    }

    cleanedLines.push(rawLine);
  }

  const baseText = cleanedLines
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  const decisionVarsSection = buildDecisionVariablesSection();
  const structureSection = buildStructureDemarrerSection();

  return [baseText, decisionVarsSection, structureSection].filter(Boolean).join('\n\n');
}

export function getBaseExpertisePrompt(): {
  text: string;
  sourcePath: string;
  loadedFromDisk: boolean;
  charLength: number;
} {
  if (cachedBasePrompt) {
    return {
      ...cachedBasePrompt,
      charLength: cachedBasePrompt.text.length,
    };
  }

  try {
    if (fs.existsSync(CONTEXT_LOGICIEL_PATH)) {
      const raw = fs.readFileSync(CONTEXT_LOGICIEL_PATH, 'utf8');
      const cleaned = sanitizeBasePrompt(raw);
      cachedBasePrompt = {
        text: cleaned,
        sourcePath: CONTEXT_LOGICIEL_PATH,
        loadedFromDisk: true,
      };
      return {
        ...cachedBasePrompt,
        charLength: cleaned.length,
      };
    }
  } catch (err) {
    console.warn('[PromptContext] Impossible de lire Context logiciel.txt:', err);
  }

  const decisionVarsSection = buildDecisionVariablesSection();
  const structureSection = buildStructureDemarrerSection();
  const fallback = [
    "Tu es Directeur de l'audit interne, CAC & Expert-comptable SYSCOHADA révisé (Afrique de l'Ouest), formateur CRIPP/IFACI et Product Marketing Manager SaaS PLG de la suite E-audit.",
    'La suite E-audit comprend les logiciels : E-audit pro, E-controle (E-surveillance permanente), E-cartographie, E-CIA EXAM (Part 1, 2, 3), E-audit plan (Manager), E-revision (E-AUDIT REVISION), E-Data analyst, E-Syscohada révisé et Bibliothèque.',
    ...(decisionVarsSection ? ['', decisionVarsSection] : []),
    ...(structureSection ? ['', structureSection] : []),
  ].join('\n');

  cachedBasePrompt = {
    text: fallback,
    sourcePath: CONTEXT_LOGICIEL_PATH,
    loadedFromDisk: false,
  };
  return {
    ...cachedBasePrompt,
    charLength: fallback.length,
  };
}
