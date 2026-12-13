import {
  CIA_EXAM_PARTIE_SPECS,
  CiaMockChoiceKey,
  CiaMockSectionCode,
  EXAMEN_BLANC_PARTIE_1_QUESTIONS,
} from '../data/examenBlancCiaData';
import { EXAMEN_CIA_DATA } from '../data/examenCiaData';

export interface UnifiedCiaQuestion {
  id: string;
  code: string;
  partie: string;
  section: CiaMockSectionCode;
  chapitre: string;
  title: string;
  choices: Record<CiaMockChoiceKey, string>;
  correctKey: CiaMockChoiceKey;
  correctAnswerText: string;
  explanation: string;
  source: 'examen-blanc' | 'cours-qcm';
}

export interface CiaFlashcard {
  id: string;
  deckId: string;
  deckTitle: string;
  section: CiaMockSectionCode;
  code: string;
  front: string;
  back: string;
  rubrique: string;
  entryId?: string;
}

export type Sm2Quality = 1 | 3 | 4 | 5;

export interface CiaSm2CardState {
  cardId: string;
  repetitions: number;
  intervalDays: number;
  easeFactor: number;
  nextReviewAt: string;
  lastReviewedAt: string;
  lapses: number;
}

export interface CiaErrorVaultEntry {
  questionId: string;
  questionCode: string;
  section: CiaMockSectionCode;
  chapitre: string;
  title: string;
  wrongCount: number;
  consecutiveCorrect: number;
  lastChosenKey?: string;
  lastAttemptAt: string;
  purgedAt?: string;
}

export interface CiaStudyPlannerConfig {
  examDateIso: string;
  weeklyHours: number;
  dailyQcmTarget: number;
  dailyFlashcardTarget: number;
  targetScore: number;
}

export interface CiaDiagnosticResult {
  id: string;
  completedAt: string;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  readyScore: number;
  elapsedSec: number;
  sectionBreakdown: {
    section: CiaMockSectionCode;
    answered: number;
    correct: number;
    rate: number;
  }[];
  priorityChapters: string[];
}

export interface CiaSmartQuizSessionLog {
  id: string;
  completedAt: string;
  title: string;
  mode: SmartQuizFilterMode;
  sectionFilter: 'all' | CiaMockSectionCode;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  rate: number;
  elapsedSec: number;
}

export type SmartQuizFilterMode = 'weak_areas' | 'wrong_vault' | 'unseen' | 'all';

export interface ReadyScoreSectionStat {
  section: CiaMockSectionCode;
  title: string;
  weightPercent: number;
  answered: number;
  correct: number;
  wrong: number;
  accuracyPct: number;
  projectedSectionScore: number;
}

export interface ReadyScoreSummary {
  score: number;
  passThreshold: number;
  accuracyPct: number;
  totalAnswered: number;
  totalUniqueSeen: number;
  coveragePct: number;
  confidenceLabel: 'Données insuffisantes' | 'Estimation initiale' | 'Fiabilité moyenne' | 'Fiabilité élevée';
  statusLabel: 'Prêt pour le jour J' | 'Proche du seuil (600+)' | 'Consolidation requise' | 'Diagnostic recommandé';
  deltaToPass: number;
  sections: ReadyScoreSectionStat[];
  weakestSection: ReadyScoreSectionStat | null;
}

let cachedPool: UnifiedCiaQuestion[] | null = null;
let cachedFlashcards: CiaFlashcard[] | null = null;

export function getAllCiaPrepQuestions(): UnifiedCiaQuestion[] {
  if (cachedPool) return cachedPool;

  const mockQuestions: UnifiedCiaQuestion[] = EXAMEN_BLANC_PARTIE_1_QUESTIONS.map((q) => ({
    id: q.id,
    code: q.code,
    partie: q.partie,
    section: q.section,
    chapitre: q.chapitre,
    title: q.title,
    choices: q.choices,
    correctKey: q.correctKey,
    correctAnswerText: q.correctAnswerText,
    explanation: q.explanation,
    source: 'examen-blanc',
  }));

  const qcmGroup = EXAMEN_CIA_DATA.groups.find((g) => g.kind === 'qcm');
  const coursQcms: UnifiedCiaQuestion[] = (qcmGroup?.entries ?? [])
    .filter((e) => e.choices && e.correctKey)
    .map((e) => ({
      id: e.id,
      code: `Sec.D-${e.code}`,
      partie: 'Partie 1',
      section: 'Section D' as CiaMockSectionCode,
      chapitre: 'Triangle de la fraude & Scepticisme',
      title: e.title,
      choices: e.choices!,
      correctKey: e.correctKey!,
      correctAnswerText: e.correctAnswerText ?? e.choices![e.correctKey!],
      explanation: e.content,
      source: 'cours-qcm',
    }));

  cachedPool = [...mockQuestions, ...coursQcms];
  return cachedPool;
}

export function getAllCiaFlashcards(): CiaFlashcard[] {
  if (cachedFlashcards) return cachedFlashcards;

  const cards: CiaFlashcard[] = [];
  EXAMEN_CIA_DATA.groups.forEach((grp) => {
    if (grp.kind === 'cours') {
      grp.entries.forEach((entry) => {
        cards.push({
          id: `fc-${entry.id}`,
          deckId: grp.id,
          deckTitle: `${grp.code} · ${grp.shortTitle}`,
          section: 'Section A',
          code: entry.code,
          front: entry.title,
          back: entry.content,
          rubrique: entry.rubrique,
          entryId: entry.id,
        });
      });
    } else {
      grp.entries.forEach((entry) => {
        cards.push({
          id: `fc-${entry.id}`,
          deckId: grp.id,
          deckTitle: `${grp.code} · ${grp.shortTitle}`,
          section: 'Section D',
          code: entry.code,
          front: entry.title,
          back: `${entry.correctKey ? `Bonne réponse (${entry.correctKey}) : ${entry.correctAnswerText}\n\n` : ''}${entry.content}`,
          rubrique: 'QCM Clé',
          entryId: entry.id,
        });
      });
    }
  });

  cachedFlashcards = cards;
  return cards;
}

/**
 * Algorithme SM-2 standard (SuperMemo 2) pour la répétition espacée.
 */
export function computeNextSm2State(
  prev: CiaSm2CardState | undefined,
  cardId: string,
  quality: Sm2Quality,
  nowDate = new Date()
): CiaSm2CardState {
  const nowIso = nowDate.toISOString();
  let repetitions = prev?.repetitions ?? 0;
  let intervalDays = prev?.intervalDays ?? 0;
  let easeFactor = prev?.easeFactor ?? 2.5;
  let lapses = prev?.lapses ?? 0;

  if (quality < 3) {
    repetitions = 0;
    intervalDays = 0;
    lapses += 1;
  } else {
    if (repetitions === 0) {
      intervalDays = 1;
    } else if (repetitions === 1) {
      intervalDays = 6;
    } else {
      intervalDays = Math.round(intervalDays * easeFactor);
    }
    if (quality === 5) {
      intervalDays = Math.max(2, Math.round(intervalDays * 1.3));
    }
    repetitions += 1;
  }

  easeFactor = Math.max(
    1.3,
    Math.round((easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))) * 100) / 100
  );

  const nextDate = new Date(nowDate.getTime());
  if (intervalDays === 0) {
    // Revoir dans la même session / dans 10 minutes
    nextDate.setMinutes(nextDate.getMinutes() + 10);
  } else {
    nextDate.setDate(nextDate.getDate() + intervalDays);
  }

  return {
    cardId,
    repetitions,
    intervalDays,
    easeFactor,
    nextReviewAt: nextDate.toISOString(),
    lastReviewedAt: nowIso,
    lapses,
  };
}

export function isCardDue(state: CiaSm2CardState | undefined, nowMs = Date.now()): boolean {
  if (!state) return true;
  const dueMs = new Date(state.nextReviewAt).getTime();
  return Number.isNaN(dueMs) || dueMs <= nowMs;
}

export function normalizeCiaSectionCode(rawSection: string): CiaMockSectionCode {
  if (/Section\s*B/i.test(rawSection)) return 'Section B';
  if (/Section\s*C/i.test(rawSection)) return 'Section C';
  if (/Section\s*D/i.test(rawSection)) return 'Section D';
  return 'Section A';
}

export function computeReadyScoreSummary(input: {
  questionStats: Array<{
    qcmId: string;
    section: string;
    isCorrect: boolean;
  }>;
}): ReadyScoreSummary {
  const pool = getAllCiaPrepQuestions();
  const partie1Spec = CIA_EXAM_PARTIE_SPECS[0];
  const weights = partie1Spec.sectionsOverview;

  const bySection = new Map<
    CiaMockSectionCode,
    { answered: number; correct: number; wrong: number }
  >();
  (['Section A', 'Section B', 'Section C', 'Section D'] as CiaMockSectionCode[]).forEach((sec) => {
    bySection.set(sec, { answered: 0, correct: 0, wrong: 0 });
  });

  const uniqueSeenIds = new Set<string>();

  input.questionStats.forEach((item) => {
    const sec = normalizeCiaSectionCode(item.section);
    const bucket = bySection.get(sec)!;
    bucket.answered += 1;
    if (item.isCorrect) bucket.correct += 1;
    else bucket.wrong += 1;
    uniqueSeenIds.add(item.qcmId);
  });

  const sections: ReadyScoreSectionStat[] = weights.map((w) => {
    const b = bySection.get(w.code) ?? { answered: 0, correct: 0, wrong: 0 };
    const accuracyPct = b.answered > 0 ? Math.round((b.correct / b.answered) * 1000) / 10 : 0;
    const projectedSectionScore = Math.round((accuracyPct / 100) * 750);
    return {
      section: w.code,
      title: w.title,
      weightPercent: w.weightPercent,
      answered: b.answered,
      correct: b.correct,
      wrong: b.wrong,
      accuracyPct,
      projectedSectionScore,
    };
  });

  const totalAnswered = input.questionStats.length;
  const totalCorrect = input.questionStats.filter((x) => x.isCorrect).length;
  const rawAccuracy = totalAnswered > 0 ? (totalCorrect / totalAnswered) * 100 : 0;

  let weightedSum = 0;
  let activeWeight = 0;
  sections.forEach((s) => {
    if (s.answered > 0) {
      weightedSum += s.accuracyPct * s.weightPercent;
      activeWeight += s.weightPercent;
    }
  });

  const weightedAccuracy =
    activeWeight > 0 ? Math.round((weightedSum / activeWeight) * 10) / 10 : 0;
  const score = totalAnswered > 0 ? Math.round((weightedAccuracy / 100) * 750) : 0;
  const passThreshold = 600;
  const coveragePct = Math.round((uniqueSeenIds.size / Math.max(pool.length, 1)) * 1000) / 10;

  let confidenceLabel: ReadyScoreSummary['confidenceLabel'] = 'Données insuffisantes';
  if (totalAnswered >= 80) confidenceLabel = 'Fiabilité élevée';
  else if (totalAnswered >= 30) confidenceLabel = 'Fiabilité moyenne';
  else if (totalAnswered >= 1) confidenceLabel = 'Estimation initiale';

  let statusLabel: ReadyScoreSummary['statusLabel'] = 'Diagnostic recommandé';
  if (totalAnswered === 0) statusLabel = 'Diagnostic recommandé';
  else if (score >= passThreshold) statusLabel = 'Prêt pour le jour J';
  else if (score >= 525) statusLabel = 'Proche du seuil (600+)';
  else statusLabel = 'Consolidation requise';

  const attemptedSections = sections.filter((s) => s.answered > 0);
  const weakestSection =
    attemptedSections.length > 0
      ? [...attemptedSections].sort((a, b) => a.accuracyPct - b.accuracyPct)[0]
      : null;

  return {
    score,
    passThreshold,
    accuracyPct: Math.round(rawAccuracy * 10) / 10,
    totalAnswered,
    totalUniqueSeen: uniqueSeenIds.size,
    coveragePct,
    confidenceLabel,
    statusLabel,
    deltaToPass: score - passThreshold,
    sections,
    weakestSection,
  };
}

/**
 * Échantillonnage stratifié de 30 questions pour le Diagnostic initial rapide.
 * Répartition fidèle au barème IIA Partie 1 : A (11 Q), B (6 Q), C (9 Q), D (4 Q).
 */
export function buildDiagnostic30Questions(): UnifiedCiaQuestion[] {
  const pool = getAllCiaPrepQuestions();
  const quotas: Record<CiaMockSectionCode, number> = {
    'Section A': 11,
    'Section B': 6,
    'Section C': 9,
    'Section D': 4,
  };

  const selected: UnifiedCiaQuestion[] = [];
  (['Section A', 'Section B', 'Section C', 'Section D'] as CiaMockSectionCode[]).forEach((sec) => {
    const candidates = pool.filter((q) => q.section === sec);
    const quota = quotas[sec];
    const step = Math.max(1, Math.floor(candidates.length / quota));
    const picked: UnifiedCiaQuestion[] = [];
    for (let i = 0; i < candidates.length && picked.length < quota; i += step) {
      picked.push(candidates[i]);
    }
    let fallbackIdx = 0;
    while (picked.length < quota && fallbackIdx < candidates.length) {
      if (!picked.some((p) => p.id === candidates[fallbackIdx].id)) {
        picked.push(candidates[fallbackIdx]);
      }
      fallbackIdx += 1;
    }
    selected.push(...picked);
  });

  return selected.slice(0, 30);
}

/**
 * Générateur de QCM ciblés sur les faiblesses (Smart Quiz Builder).
 */
export function buildSmartQuizQuestions(params: {
  mode: SmartQuizFilterMode;
  sectionFilter: 'all' | CiaMockSectionCode;
  count: number;
  seenIds: Set<string>;
  activeErrorIds: Set<string>;
  weakSectionsOrder: CiaMockSectionCode[];
}): UnifiedCiaQuestion[] {
  const pool = getAllCiaPrepQuestions();
  let candidates = pool.filter(
    (q) => params.sectionFilter === 'all' || q.section === params.sectionFilter
  );

  if (params.mode === 'wrong_vault') {
    const errors = candidates.filter((q) => params.activeErrorIds.has(q.id));
    candidates = errors.length > 0 ? errors : candidates;
  } else if (params.mode === 'unseen') {
    const unseen = candidates.filter((q) => !params.seenIds.has(q.id));
    candidates = unseen.length > 0 ? unseen : candidates;
  } else if (params.mode === 'weak_areas') {
    const rank = new Map<CiaMockSectionCode, number>();
    params.weakSectionsOrder.forEach((sec, idx) => rank.set(sec, idx));
    candidates = [...candidates].sort((a, b) => {
      const aErr = params.activeErrorIds.has(a.id) ? 0 : 1;
      const bErr = params.activeErrorIds.has(b.id) ? 0 : 1;
      if (aErr !== bErr) return aErr - bErr;
      const aUnseen = !params.seenIds.has(a.id) ? 0 : 1;
      const bUnseen = !params.seenIds.has(b.id) ? 0 : 1;
      if (aUnseen !== bUnseen) return aUnseen - bUnseen;
      return (rank.get(a.section) ?? 9) - (rank.get(b.section) ?? 9);
    });
  }

  return candidates.slice(0, Math.min(params.count, candidates.length));
}

export function getDefaultStudyPlannerConfig(): CiaStudyPlannerConfig {
  const target = new Date();
  target.setDate(target.getDate() + 45);
  return {
    examDateIso: target.toISOString().slice(0, 10),
    weeklyHours: 8,
    dailyQcmTarget: 20,
    dailyFlashcardTarget: 15,
    targetScore: 650,
  };
}

export function computeStudyPlannerMetrics(input: {
  config: CiaStudyPlannerConfig;
  uniqueCoursDone: number;
  totalCoursAvailable: number;
  totalQcmAnswered: number;
  readyScore: number;
}) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const examDate = new Date(input.config.examDateIso);
  examDate.setHours(0, 0, 0, 0);

  const rawDays = Math.ceil((examDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  const daysRemaining = Number.isNaN(rawDays) ? 30 : Math.max(0, rawDays);
  const activeStudyDays = Math.max(1, daysRemaining);

  const remainingCours = Math.max(0, input.totalCoursAvailable - input.uniqueCoursDone);
  const targetQuestionVolume = 300;
  const remainingQuestions = Math.max(0, targetQuestionVolume - input.totalQcmAnswered);

  const recommendedCoursPerDay = Math.ceil(remainingCours / activeStudyDays);
  const recommendedQcmPerDay = Math.max(
    input.config.dailyQcmTarget,
    Math.ceil(remainingQuestions / activeStudyDays)
  );
  const recommendedMinutesPerDay = Math.round((input.config.weeklyHours * 60) / 7);

  let paceStatus: 'En avance' | 'Sur la bonne voie' | 'Accélération conseillée' = 'Sur la bonne voie';
  if (input.readyScore >= input.config.targetScore) {
    paceStatus = 'En avance';
  } else if (daysRemaining <= 14 && input.readyScore < 550) {
    paceStatus = 'Accélération conseillée';
  } else if (remainingQuestions / activeStudyDays > input.config.dailyQcmTarget * 1.4) {
    paceStatus = 'Accélération conseillée';
  }

  return {
    daysRemaining,
    weeksRemaining: Math.max(0, Math.round((daysRemaining / 7) * 10) / 10),
    remainingCours,
    remainingQuestions,
    recommendedCoursPerDay,
    recommendedQcmPerDay,
    recommendedMinutesPerDay,
    paceStatus,
  };
}
