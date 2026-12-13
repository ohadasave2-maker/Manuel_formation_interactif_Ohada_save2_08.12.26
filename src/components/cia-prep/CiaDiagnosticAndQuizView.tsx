import { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Strikethrough,
  Target,
  XCircle,
} from 'lucide-react';
import { useCiaToolbox } from '../../contexts/CiaToolboxContext';
import { CiaMockChoiceKey, CiaMockSectionCode } from '../../data/examenBlancCiaData';
import {
  buildDiagnostic30Questions,
  buildSmartQuizQuestions,
  SmartQuizFilterMode,
  UnifiedCiaQuestion,
} from '../../utils/ciaPrepEngine';
import { CiaAiTutorPanel } from './CiaAiTutorPanel';

const CHOICE_KEYS: CiaMockChoiceKey[] = ['A', 'B', 'C', 'D'];

interface CiaDiagnosticAndQuizViewProps {
  initialSectionPreset?: CiaMockSectionCode | null;
  onClearSectionPreset?: () => void;
}

type RunnerKind = 'diagnostic' | 'smart-quiz';

function formatChrono(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const mins = Math.floor(safe / 60);
  const rem = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export function CiaDiagnosticAndQuizView({
  initialSectionPreset,
  onClearSectionPreset,
}: CiaDiagnosticAndQuizViewProps) {
  const {
    prepState,
    readyScore,
    activeErrorVaultEntries,
    telemetry,
    recordDiagnosticResult,
    recordSmartQuizSession,
  } = useCiaToolbox();

  const [studioTab, setStudioTab] = useState<'diagnostic' | 'smart-quiz'>(
    initialSectionPreset ? 'smart-quiz' : 'diagnostic'
  );

  // Smart Quiz Builder config
  const [quizMode, setQuizMode] = useState<SmartQuizFilterMode>('weak_areas');
  const [quizSection, setQuizSection] = useState<'all' | CiaMockSectionCode>(
    initialSectionPreset ?? 'all'
  );
  const [quizCount, setQuizCount] = useState<10 | 20 | 30 | 50>(20);
  const [quizCorrectionMode, setQuizCorrectionMode] = useState<'immediate' | 'end'>('immediate');
  const [quizTimed, setQuizTimed] = useState(true);

  useEffect(() => {
    if (initialSectionPreset) {
      setStudioTab('smart-quiz');
      setQuizSection(initialSectionPreset);
      onClearSectionPreset?.();
    }
  }, [initialSectionPreset, onClearSectionPreset]);

  // Active runner state
  const [activeRunner, setActiveRunner] = useState<{
    kind: RunnerKind;
    title: string;
    questions: UnifiedCiaQuestion[];
    correctionMode: 'immediate' | 'end';
    timed: boolean;
    modeUsed?: SmartQuizFilterMode;
    sectionUsed?: 'all' | CiaMockSectionCode;
  } | null>(null);

  const [qIdx, setQIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, CiaMockChoiceKey>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [strikedOut, setStrikedOut] = useState<Record<string, CiaMockChoiceKey[]>>({});
  const [submitted, setSubmitted] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);

  useEffect(() => {
    if (!activeRunner || submitted || !activeRunner.timed) return;
    const id = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [activeRunner, submitted]);

  const seenQuestionIds = useMemo(() => {
    const set = new Set<string>();
    telemetry.qcmLogs.forEach((q) => set.add(q.qcmId));
    telemetry.examenBlancLogs.forEach((ex) =>
      ex.questionResults.forEach((qr) => set.add(qr.qcmId))
    );
    prepState.prepQuestionAttempts.forEach((pa) => set.add(pa.qcmId));
    return set;
  }, [telemetry.qcmLogs, telemetry.examenBlancLogs, prepState.prepQuestionAttempts]);

  const activeErrorIds = useMemo(
    () => new Set(activeErrorVaultEntries.map((e) => e.questionId)),
    [activeErrorVaultEntries]
  );

  const weakSectionsOrder = useMemo(() => {
    return [...readyScore.sections]
      .sort((a, b) => a.accuracyPct - b.accuracyPct)
      .map((s) => s.section);
  }, [readyScore.sections]);

  const startDiagnostic30 = () => {
    const questions = buildDiagnostic30Questions();
    setActiveRunner({
      kind: 'diagnostic',
      title: 'Diagnostic initial rapide · 30 questions (Sec. A–D)',
      questions,
      correctionMode: 'end',
      timed: true,
    });
    setQIdx(0);
    setAnswers({});
    setFlagged({});
    setStrikedOut({});
    setSubmitted(false);
    setElapsedSec(0);
  };

  const startSmartQuiz = () => {
    const questions = buildSmartQuizQuestions({
      mode: quizMode,
      sectionFilter: quizSection,
      count: quizCount,
      seenIds: seenQuestionIds,
      activeErrorIds,
      weakSectionsOrder,
    });
    if (questions.length === 0) return;

    const modeLabels: Record<SmartQuizFilterMode, string> = {
      weak_areas: 'Zones faibles prioritaires',
      wrong_vault: 'Carnet d’erreurs',
      unseen: 'Questions inédites',
      all: 'Entraînement sur mesure',
    };

    setActiveRunner({
      kind: 'smart-quiz',
      title: `${modeLabels[quizMode]} · ${
        quizSection === 'all' ? 'Sections A–D' : quizSection
      } (${questions.length} Q)`,
      questions,
      correctionMode: quizCorrectionMode,
      timed: quizTimed,
      modeUsed: quizMode,
      sectionUsed: quizSection,
    });
    setQIdx(0);
    setAnswers({});
    setFlagged({});
    setStrikedOut({});
    setSubmitted(false);
    setElapsedSec(0);
  };

  const handleFinishRunner = () => {
    if (!activeRunner || submitted) return;
    setSubmitted(true);

    const attempts = activeRunner.questions
      .filter((q) => answers[q.id] !== undefined)
      .map((q) => ({
        questionId: q.id,
        isCorrect: answers[q.id] === q.correctKey,
        chosenKey: answers[q.id],
      }));

    const correctCount = activeRunner.questions.filter(
      (q) => answers[q.id] === q.correctKey
    ).length;
    const wrongCount = attempts.length - correctCount;

    if (activeRunner.kind === 'diagnostic') {
      const sectionBreakdown = (
        ['Section A', 'Section B', 'Section C', 'Section D'] as CiaMockSectionCode[]
      ).map((sec) => {
        const secQs = activeRunner.questions.filter((q) => q.section === sec);
        const secAns = secQs.filter((q) => answers[q.id] !== undefined);
        const secOk = secQs.filter((q) => answers[q.id] === q.correctKey);
        return {
          section: sec,
          answered: secAns.length,
          correct: secOk.length,
          rate: secQs.length > 0 ? Math.round((secOk.length / secQs.length) * 1000) / 10 : 0,
        };
      });

      const weakSorted = [...sectionBreakdown].sort((a, b) => a.rate - b.rate);
      const priorityChapters = weakSorted
        .filter((s) => s.rate < 80)
        .slice(0, 2)
        .map((s) => `${s.section} (${s.rate} %)`);

      const diagScore = Math.round(
        (correctCount / Math.max(activeRunner.questions.length, 1)) * 750
      );

      recordDiagnosticResult(
        {
          id: `diag-${Date.now()}`,
          completedAt: new Date().toISOString(),
          totalQuestions: activeRunner.questions.length,
          correctCount,
          wrongCount: activeRunner.questions.length - correctCount,
          readyScore: diagScore,
          elapsedSec,
          sectionBreakdown,
          priorityChapters,
        },
        attempts
      );
    } else {
      recordSmartQuizSession(
        {
          id: `sq-${Date.now()}`,
          completedAt: new Date().toISOString(),
          title: activeRunner.title,
          mode: activeRunner.modeUsed ?? 'weak_areas',
          sectionFilter: activeRunner.sectionUsed ?? 'all',
          totalQuestions: activeRunner.questions.length,
          correctCount,
          wrongCount,
          rate:
            activeRunner.questions.length > 0
              ? Math.round((correctCount / activeRunner.questions.length) * 1000) / 10
              : 0,
          elapsedSec,
        },
        attempts
      );
    }
  };

  const toggleStrikeout = (questionId: string, key: CiaMockChoiceKey) => {
    setStrikedOut((prev) => {
      const current = prev[questionId] ?? [];
      const next = current.includes(key)
        ? current.filter((k) => k !== key)
        : [...current, key];
      return { ...prev, [questionId]: next };
    });
  };

  const latestDiagnostic = prepState.diagnosticLogs[0] ?? null;

  // Render Active Interactive Runner
  if (activeRunner) {
    const questions = activeRunner.questions;
    const safeIdx = Math.max(0, Math.min(questions.length - 1, qIdx));
    const currentQ = questions[safeIdx];
    const chosen = currentQ ? answers[currentQ.id] : undefined;
    const isRevealed = Boolean(
      submitted || (activeRunner.correctionMode === 'immediate' && chosen !== undefined)
    );
    const isRight = Boolean(currentQ && chosen === currentQ.correctKey);
    const answeredCount = questions.filter((q) => answers[q.id] !== undefined).length;
    const correctCount = questions.filter((q) => answers[q.id] === q.correctKey).length;
    const scorePct = Math.round((correctCount / Math.max(questions.length, 1)) * 1000) / 10;
    const projectedScore = Math.round((correctCount / Math.max(questions.length, 1)) * 750);
    const strikedKeys = currentQ ? strikedOut[currentQ.id] ?? [] : [];

    return (
      <section className="space-y-5 rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        {/* Runner Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <p className="font-mono text-xs font-bold text-[#8B0000]">
              {activeRunner.kind === 'diagnostic' ? 'DIAGNOSTIC INITIAL 30 Q' : 'SMART QUIZ BUILDER'}
            </p>
            <h2 className="mt-0.5 text-base font-bold text-slate-900">{activeRunner.title}</h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs tabular-nums">
            {activeRunner.timed && (
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono font-semibold text-slate-800">
                <Clock className="h-3.5 w-3.5 text-[#8B0000]" />
                <span>{formatChrono(elapsedSec)}</span>
              </span>
            )}
            <span className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono font-semibold text-slate-700">
              {answeredCount}/{questions.length} répondues
            </span>
            {!submitted ? (
              <button
                type="button"
                onClick={handleFinishRunner}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#8B0000] px-3.5 py-1.5 font-semibold text-white hover:bg-[#700000] cursor-pointer"
              >
                <Award className="h-3.5 w-3.5" />
                <span>Terminer &amp; analyser</span>
              </button>
            ) : null}
            <button
              type="button"
              onClick={() => setActiveRunner(null)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-semibold text-slate-700 hover:border-[#8B0000] hover:text-[#8B0000] cursor-pointer"
            >
              Fermer
            </button>
          </div>
        </div>

        {/* Post-submission Scorecard */}
        {submitted && (
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-[#8B0000]">Bilan de la session</p>
                <p className="mt-0.5 text-lg font-bold text-slate-900 tabular-nums">
                  {correctCount} / {questions.length} bonnes réponses ({scorePct} %) · Score estimé :{' '}
                  <span className={projectedScore >= 600 ? 'text-emerald-700' : 'text-[#8B0000]'}>
                    {projectedScore}/750
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  activeRunner.kind === 'diagnostic' ? startDiagnostic30() : startSmartQuiz()
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:border-[#8B0000] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Relancer</span>
              </button>
            </div>

            {activeRunner.kind === 'diagnostic' && (
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {(['Section A', 'Section B', 'Section C', 'Section D'] as CiaMockSectionCode[]).map(
                  (sec) => {
                    const secQs = questions.filter((q) => q.section === sec);
                    const secOk = secQs.filter((q) => answers[q.id] === q.correctKey).length;
                    const pct = secQs.length > 0 ? Math.round((secOk / secQs.length) * 100) : 0;
                    return (
                      <div
                        key={sec}
                        className="rounded-lg border border-slate-200 bg-white p-3 text-xs tabular-nums"
                      >
                        <p className="font-semibold text-slate-700">{sec}</p>
                        <p
                          className={`mt-1 font-mono text-base font-bold ${
                            pct >= 80 ? 'text-emerald-700' : 'text-[#8B0000]'
                          }`}
                        >
                          {pct} % ({secOk}/{secQs.length})
                        </p>
                      </div>
                    );
                  }
                )}
              </div>
            )}
          </div>
        )}

        {/* Quick Question Stepper Pills */}
        <div className="flex flex-wrap gap-1">
          {questions.map((q, idx) => {
            const ans = answers[q.id];
            const rev =
              submitted || (activeRunner.correctionMode === 'immediate' && ans !== undefined);
            const ok = ans === q.correctKey;
            const isFlg = Boolean(flagged[q.id]);
            let cls = 'border-slate-200 bg-white text-slate-600 hover:border-[#8B0000]';
            if (idx === safeIdx) {
              cls = 'border-[#8B0000] bg-[#8B0000] font-bold text-white';
            } else if (rev && ans) {
              cls = ok
                ? 'border-emerald-300 bg-emerald-50 font-semibold text-emerald-800'
                : 'border-rose-300 bg-rose-50 font-semibold text-[#8B0000]';
            } else if (ans) {
              cls = 'border-slate-300 bg-slate-100 font-semibold text-slate-900';
            }
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setQIdx(idx)}
                className={`relative h-7 min-w-8 rounded border px-1.5 font-mono text-[11px] tabular-nums transition-colors cursor-pointer ${cls}`}
              >
                {idx + 1}
                {isFlg && (
                  <span
                    aria-label="Marquée"
                    className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-amber-500"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Active Question Card */}
        {currentQ && (
          <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/40 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono font-bold text-[#8B0000] tabular-nums">
                  {currentQ.code}
                </span>
                <span aria-hidden="true">·</span>
                <span>{currentQ.section}</span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-slate-700">{currentQ.chapitre}</span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setFlagged((prev) => ({ ...prev, [currentQ.id]: !prev[currentQ.id] }))
                }
                className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                  flagged[currentQ.id]
                    ? 'border-amber-400 bg-amber-50 text-amber-800'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-amber-400'
                }`}
              >
                <Flag className="h-3 w-3" />
                <span>{flagged[currentQ.id] ? 'Marquée à revoir' : 'Marquer'}</span>
              </button>
            </div>

            <h3 className="text-base font-bold leading-snug text-slate-900">{currentQ.title}</h3>

            <div className="space-y-2">
              {CHOICE_KEYS.map((key) => {
                const text = currentQ.choices[key];
                const isSelected = chosen === key;
                const isRightChoice = currentQ.correctKey === key;
                const isStriked = strikedKeys.includes(key);

                let optCls =
                  'border-slate-200 bg-white text-slate-800 hover:border-[#8B0000]/50';
                let keyCls = 'border-slate-300 bg-slate-50 text-slate-700';

                if (!isRevealed) {
                  if (isSelected) {
                    optCls = 'border-[#8B0000] bg-rose-50/70 text-slate-900';
                    keyCls = 'border-[#8B0000] bg-[#8B0000] text-white';
                  }
                } else if (isRightChoice) {
                  optCls = 'border-emerald-300 bg-emerald-50 text-emerald-950';
                  keyCls = 'border-emerald-700 bg-emerald-700 text-white';
                } else if (isSelected && !isRightChoice) {
                  optCls = 'border-rose-300 bg-rose-50 text-[#8B0000]';
                  keyCls = 'border-[#8B0000] bg-[#8B0000] text-white';
                }

                return (
                  <div key={key} className="flex items-stretch gap-1.5">
                    <button
                      type="button"
                      disabled={submitted}
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [currentQ.id]: key }))
                      }
                      className={`flex flex-1 items-start gap-3 rounded-lg border px-3.5 py-2.5 text-left text-xs sm:text-[13px] transition-colors cursor-pointer disabled:cursor-default ${optCls} ${
                        isStriked ? 'opacity-45 line-through' : ''
                      }`}
                    >
                      <span
                        className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border font-mono text-[11px] font-bold ${keyCls}`}
                      >
                        {key}
                      </span>
                      <span className="flex-1 leading-snug">{text}</span>
                      {isRevealed && isRightChoice && (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                      )}
                      {isRevealed && isSelected && !isRightChoice && (
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#8B0000]" />
                      )}
                    </button>

                    {!isRevealed && (
                      <button
                        type="button"
                        onClick={() => toggleStrikeout(currentQ.id, key)}
                        title={isStriked ? 'Rétablir ce choix' : 'Barrer ce distracteur'}
                        aria-label={isStriked ? 'Rétablir ce choix' : 'Barrer ce distracteur'}
                        className={`inline-flex items-center justify-center rounded-lg border px-2 transition-colors cursor-pointer ${
                          isStriked
                            ? 'border-slate-400 bg-slate-200 text-slate-900'
                            : 'border-slate-200 bg-white text-slate-400 hover:text-slate-700'
                        }`}
                      >
                        <Strikethrough className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {isRevealed && (
              <div className="space-y-3 rounded-lg border border-emerald-200 bg-emerald-50/70 p-4 text-xs leading-relaxed text-emerald-950">
                <p className="font-bold text-emerald-900">
                  {isRight
                    ? `Exact — Bonne réponse (${currentQ.correctKey}) : `
                    : `Bonne réponse (${currentQ.correctKey}) : `}
                  {currentQ.correctAnswerText}
                </p>
                <p className="whitespace-pre-line">{currentQ.explanation}</p>
                <CiaAiTutorPanel
                  questionCode={currentQ.code}
                  questionTitle={currentQ.title}
                  section={currentQ.section}
                  chapitre={currentQ.chapitre}
                  choices={currentQ.choices}
                  chosenKey={chosen}
                  correctKey={currentQ.correctKey}
                  officialExplanation={currentQ.explanation}
                />
              </div>
            )}

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                disabled={safeIdx === 0}
                onClick={() => setQIdx((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                <span>Précédente</span>
              </button>
              <span className="font-mono text-xs text-slate-500 tabular-nums">
                Question {safeIdx + 1} / {questions.length}
              </span>
              {safeIdx < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setQIdx((i) => Math.min(questions.length - 1, i + 1))}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#8B0000] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#700000] cursor-pointer"
                >
                  <span>Suivante</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              ) : !submitted ? (
                <button
                  type="button"
                  onClick={handleFinishRunner}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#8B0000] px-4 py-2 text-xs font-semibold text-white hover:bg-[#700000] cursor-pointer"
                >
                  <Award className="h-3.5 w-3.5" />
                  <span>Valider la série</span>
                </button>
              ) : (
                <span className="text-xs font-semibold text-emerald-700">Série terminée</span>
              )}
            </div>
          </div>
        )}
      </section>
    );
  }

  // Configuration View (Diagnostic vs Smart Quiz Builder)
  return (
    <section className="space-y-5 rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-[#8B0000]">
            <Target className="h-3.5 w-3.5" />
            <span>Évaluation adaptative · Banque unifiée de 150 QCM CIA Partie 1</span>
          </div>
          <h2 className="mt-1 text-lg font-bold tracking-tight text-slate-900">
            Diagnostic initial (30 Q) &amp; Smart Quiz Builder
          </h2>
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setStudioTab('diagnostic')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              studioTab === 'diagnostic'
                ? 'bg-white text-[#8B0000] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Activity className="h-3.5 w-3.5" />
            <span>Diagnostic (30 Q)</span>
          </button>
          <button
            type="button"
            onClick={() => setStudioTab('smart-quiz')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              studioTab === 'smart-quiz'
                ? 'bg-white text-[#8B0000] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>Smart Quiz Builder</span>
          </button>
        </div>
      </div>

      {studioTab === 'diagnostic' ? (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.9fr)]">
          <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/70 p-5">
            <h3 className="text-base font-bold text-slate-900">
              Assessment d’entrée en 30 questions (~36 minutes)
            </h3>
            <p className="text-xs leading-relaxed text-slate-600">
              Calcule immédiatement votre indice initial <strong>ReadySCORE CIA (/750)</strong> grâce à un échantillonnage fidèle au barème officiel IIA : Section A (11 Q · 35 %), Section B (6 Q · 20 %), Section C (9 Q · 30 %) et Section D (4 Q · 15 %).
            </p>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 text-xs tabular-nums">
              <div className="rounded-lg border border-slate-200 bg-white p-3">
                <span className="text-slate-500">Section A</span>
                <p className="mt-0.5 font-mono font-bold text-slate-900">11 questions</p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-3">
                <span className="text-slate-500">Section B</span>
                <p className="mt-0.5 font-mono font-bold text-slate-900">6 questions</p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-3">
                <span className="text-slate-500">Section C</span>
                <p className="mt-0.5 font-mono font-bold text-slate-900">9 questions</p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-3">
                <span className="text-slate-500">Section D</span>
                <p className="mt-0.5 font-mono font-bold text-slate-900">4 questions</p>
              </div>
            </div>

            <button
              type="button"
              onClick={startDiagnostic30}
              className="inline-flex items-center gap-2 rounded-lg bg-[#8B0000] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#700000] cursor-pointer"
            >
              <Play className="h-3.5 w-3.5" />
              <span>
                {latestDiagnostic ? 'Relancer le Diagnostic (30 Q)' : 'Démarrer le Diagnostic (30 Q)'}
              </span>
            </button>
          </div>

          <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-5">
            <h3 className="text-sm font-bold text-slate-900">
              Dernier bilan de diagnostic
            </h3>
            {latestDiagnostic ? (
              <div className="space-y-3 text-xs">
                <div className="flex items-baseline justify-between border-b border-slate-100 pb-2 tabular-nums">
                  <span className="text-slate-500">
                    Réalisé le {new Date(latestDiagnostic.completedAt).toLocaleDateString('fr-FR')}
                  </span>
                  <span
                    className={`font-mono text-lg font-bold ${
                      latestDiagnostic.readyScore >= 600 ? 'text-emerald-700' : 'text-[#8B0000]'
                    }`}
                  >
                    {latestDiagnostic.readyScore} / 750
                  </span>
                </div>

                <div className="space-y-1.5 tabular-nums">
                  {latestDiagnostic.sectionBreakdown.map((sb) => (
                    <div key={sb.section} className="flex items-center justify-between">
                      <span className="text-slate-700">{sb.section}</span>
                      <span className="font-mono font-semibold text-slate-900">
                        {sb.rate} % ({sb.correct}/{sb.answered || '—'})
                      </span>
                    </div>
                  ))}
                </div>

                {latestDiagnostic.priorityChapters.length > 0 && (
                  <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3 text-amber-950">
                    <p className="font-bold">Priorités détectées :</p>
                    <p className="mt-0.5">{latestDiagnostic.priorityChapters.join(' · ')}</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-5 text-xs text-slate-600">
                Aucun diagnostic encore passé. Complétez les 30 questions pour calibrer votre ReadySCORE et identifier vos priorités.
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.9fr)]">
          <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/70 p-5">
            <h3 className="text-base font-bold text-slate-900">
              Composer un quiz sur mesure
            </h3>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
              <div>
                <label className="mb-1.5 block font-semibold text-slate-700">
                  Ciblage intelligent
                </label>
                <select
                  value={quizMode}
                  onChange={(e) => setQuizMode(e.target.value as SmartQuizFilterMode)}
                  className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 font-medium text-slate-800 focus:border-[#8B0000] focus:outline-none cursor-pointer"
                >
                  <option value="weak_areas">Zones faibles en priorité (Adaptatif)</option>
                  <option value="wrong_vault">
                    Uniquement Carnet d’erreurs ({activeErrorVaultEntries.length} actives)
                  </option>
                  <option value="unseen">
                    Questions jamais vues ({Math.max(0, 150 - seenQuestionIds.size)})
                  </option>
                  <option value="all">Toute la banque (150 Q)</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block font-semibold text-slate-700">
                  Section du programme
                </label>
                <select
                  value={quizSection}
                  onChange={(e) =>
                    setQuizSection(e.target.value as 'all' | CiaMockSectionCode)
                  }
                  className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 font-medium text-slate-800 focus:border-[#8B0000] focus:outline-none cursor-pointer"
                >
                  <option value="all">Toutes sections (A–D)</option>
                  <option value="Section A">Section A · Fondements &amp; 3 Lignes</option>
                  <option value="Section B">Section B · Indépendance &amp; Éthique</option>
                  <option value="Section C">Section C · Gouvernance, ERM &amp; COSO</option>
                  <option value="Section D">Section D · Fraude &amp; Investigation</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block font-semibold text-slate-700">
                  Nombre de questions
                </label>
                <div className="flex items-center gap-1 rounded-lg bg-slate-200/70 p-1">
                  {([10, 20, 30, 50] as const).map((cnt) => (
                    <button
                      key={cnt}
                      type="button"
                      onClick={() => setQuizCount(cnt)}
                      className={`flex-1 rounded-md py-1 font-mono font-semibold transition-colors cursor-pointer ${
                        quizCount === cnt
                          ? 'bg-white text-[#8B0000] shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {cnt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1.5 block font-semibold text-slate-700">
                  Mode de correction
                </label>
                <div className="flex items-center gap-1 rounded-lg bg-slate-200/70 p-1">
                  <button
                    type="button"
                    onClick={() => setQuizCorrectionMode('immediate')}
                    className={`flex-1 rounded-md py-1 font-semibold transition-colors cursor-pointer ${
                      quizCorrectionMode === 'immediate'
                        ? 'bg-white text-[#8B0000] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Immédiate
                  </button>
                  <button
                    type="button"
                    onClick={() => setQuizCorrectionMode('end')}
                    className={`flex-1 rounded-md py-1 font-semibold transition-colors cursor-pointer ${
                      quizCorrectionMode === 'end'
                        ? 'bg-white text-[#8B0000] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Fin de série
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={quizTimed}
                  onChange={(e) => setQuizTimed(e.target.checked)}
                  className="h-4 w-4 accent-[#8B0000]"
                />
                <span>Chronométrer la série (cadence cible 72 s / question)</span>
              </label>

              <button
                type="button"
                onClick={startSmartQuiz}
                className="inline-flex items-center gap-2 rounded-lg bg-[#8B0000] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#700000] cursor-pointer"
              >
                <Play className="h-3.5 w-3.5" />
                <span>Lancer le Smart Quiz</span>
              </button>
            </div>
          </div>

          <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 text-xs">
            <h3 className="text-sm font-bold text-slate-900">
              Derniers Smart Quiz enregistrés ({prepState.smartQuizLogs.length})
            </h3>
            {prepState.smartQuizLogs.length === 0 ? (
              <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-5 text-slate-600">
                Vos séries ciblées apparaîtront ici et mettront à jour votre ReadySCORE et votre Carnet d’erreurs en direct.
              </div>
            ) : (
              <div className="max-h-56 space-y-2 overflow-y-auto pr-1">
                {prepState.smartQuizLogs.slice(0, 8).map((log) => (
                  <div
                    key={log.id}
                    className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50/50 px-3 py-2 tabular-nums"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-slate-900">{log.title}</p>
                      <p className="text-[11px] text-slate-500">
                        {new Date(log.completedAt).toLocaleString('fr-FR')} · {formatChrono(log.elapsedSec)}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 font-mono font-bold ${
                        log.rate >= 80 ? 'text-emerald-700' : 'text-[#8B0000]'
                      }`}
                    >
                      {log.rate} %
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
