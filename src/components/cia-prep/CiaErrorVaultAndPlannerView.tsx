import { useMemo, useState } from 'react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Gauge,
  Play,
  RotateCcw,
  ShieldCheck,
  Target,
  Trash2,
  XCircle,
} from 'lucide-react';
import { useCiaToolbox } from '../../contexts/CiaToolboxContext';
import { CiaMockChoiceKey, CiaMockSectionCode } from '../../data/examenBlancCiaData';
import { EXAMEN_CIA_DATA } from '../../data/examenCiaData';
import {
  computeStudyPlannerMetrics,
  getAllCiaPrepQuestions,
  UnifiedCiaQuestion,
} from '../../utils/ciaPrepEngine';
import { CiaAiTutorPanel } from './CiaAiTutorPanel';

const CHOICE_KEYS: CiaMockChoiceKey[] = ['A', 'B', 'C', 'D'];

export function CiaErrorVaultAndPlannerView() {
  const {
    prepState,
    readyScore,
    aggregated,
    activeErrorVaultEntries,
    purgedErrorVaultEntries,
    updateStudyPlanner,
    recordVaultAttempt,
    purgeErrorVaultEntry,
    clearErrorVault,
  } = useCiaToolbox();

  const [sectionFilter, setSectionFilter] = useState<'all' | CiaMockSectionCode>('all');
  const [replayQueue, setReplayQueue] = useState<UnifiedCiaQuestion[] | null>(null);
  const [replayIdx, setReplayIdx] = useState(0);
  const [chosenKey, setChosenKey] = useState<CiaMockChoiceKey | null>(null);

  const poolMap = useMemo(
    () => new Map(getAllCiaPrepQuestions().map((q) => [q.id, q])),
    []
  );

  const filteredErrors = useMemo(() => {
    return activeErrorVaultEntries.filter(
      (e) => sectionFilter === 'all' || e.section === sectionFilter
    );
  }, [activeErrorVaultEntries, sectionFilter]);

  const plannerMetrics = useMemo(
    () =>
      computeStudyPlannerMetrics({
        config: prepState.studyPlanner,
        uniqueCoursDone: aggregated.uniqueCoursCount,
        totalCoursAvailable: EXAMEN_CIA_DATA.total_cours,
        totalQcmAnswered: readyScore.totalAnswered,
        readyScore: readyScore.score,
      }),
    [
      prepState.studyPlanner,
      aggregated.uniqueCoursCount,
      readyScore.totalAnswered,
      readyScore.score,
    ]
  );

  const handleStartAutoReplay = (singleId?: string) => {
    const sourceEntries = singleId
      ? filteredErrors.filter((e) => e.questionId === singleId)
      : filteredErrors;
    const questions = sourceEntries
      .map((e) => poolMap.get(e.questionId))
      .filter((q): q is UnifiedCiaQuestion => Boolean(q));
    if (questions.length === 0) return;
    setReplayQueue(questions);
    setReplayIdx(0);
    setChosenKey(null);
  };

  const currentReplayQ = replayQueue ? replayQueue[replayIdx] ?? null : null;
  const currentVaultEntry = currentReplayQ
    ? prepState.errorVault[currentReplayQ.id]
    : undefined;

  return (
    <div className="space-y-5">
      {/* Top Row: ReadySCORE /750 + Dynamic Study Planner */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* ReadySCORE CIA (/750) Card */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
          <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#8B0000]">
                <Gauge className="h-3.5 w-3.5" />
                <span>Indice prédictif temps réel</span>
              </div>
              <h2 className="mt-0.5 text-base font-bold text-slate-900">
                ReadySCORE CIA · Seuil réussite 600 / 750
              </h2>
            </div>

            <div className="text-right tabular-nums">
              <span
                className={`font-mono text-2xl font-bold ${
                  readyScore.score >= readyScore.passThreshold
                    ? 'text-emerald-700'
                    : readyScore.score > 0
                      ? 'text-[#8B0000]'
                      : 'text-slate-400'
                }`}
              >
                {readyScore.score}
              </span>
              <span className="font-mono text-xs text-slate-500"> / 750</span>
            </div>
          </div>

          {/* Progress bar toward 600/750 pass mark */}
          <div className="space-y-1.5">
            <div className="relative h-3 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full transition-all ${
                  readyScore.score >= 600 ? 'bg-emerald-600' : 'bg-[#8B0000]'
                }`}
                style={{ width: `${Math.min(100, Math.round((readyScore.score / 750) * 100))}%` }}
              />
              {/* 600/750 pass threshold marker (80%) */}
              <span
                title="Seuil d'admission officiel IIA : 600 / 750"
                className="absolute top-0 bottom-0 left-[80%] w-0.5 bg-slate-900"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600 tabular-nums">
              <span>
                Statut : <strong className="text-slate-900">{readyScore.statusLabel}</strong> ·{' '}
                {readyScore.confidenceLabel}
              </span>
              <span>
                {readyScore.totalAnswered > 0
                  ? `${readyScore.deltaToPass >= 0 ? '+' : ''}${readyScore.deltaToPass} pts vs seuil 600`
                  : 'Passez le Diagnostic 30 Q pour calibrer'}
              </span>
            </div>
          </div>

          {/* Weighted Breakdown by Section A-D */}
          <div className="grid grid-cols-2 gap-2 text-xs tabular-nums">
            {readyScore.sections.map((sec) => (
              <div
                key={sec.section}
                className="rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2"
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-800">{sec.section}</span>
                  <span className="font-mono text-[11px] text-slate-500">
                    poids {sec.weightPercent}%
                  </span>
                </div>
                <div className="mt-1 flex items-baseline justify-between">
                  <span
                    className={`font-mono font-bold ${
                      sec.answered === 0
                        ? 'text-slate-400'
                        : sec.accuracyPct >= 80
                          ? 'text-emerald-700'
                          : 'text-[#8B0000]'
                    }`}
                  >
                    {sec.answered > 0 ? `${sec.accuracyPct} %` : '—'}
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">
                    {sec.correct}/{sec.answered} Q
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Dynamic Study Planner with Countdown */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
          <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#8B0000]">
                <Calendar className="h-3.5 w-3.5" />
                <span>Planificateur dynamique · Cadence personnalisée</span>
              </div>
              <h2 className="mt-0.5 text-base font-bold text-slate-900">
                Compte à rebours examen CIA
              </h2>
            </div>

            <div className="text-right tabular-nums">
              <span className="font-mono text-2xl font-bold text-[#8B0000]">
                J-{plannerMetrics.daysRemaining}
              </span>
              <p className="font-mono text-[11px] text-slate-500">
                {plannerMetrics.weeksRemaining} sem.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 text-xs">
            <div>
              <label className="mb-1 block font-semibold text-slate-700">
                Date cible d’examen
              </label>
              <input
                type="date"
                value={prepState.studyPlanner.examDateIso}
                onChange={(e) => updateStudyPlanner({ examDateIso: e.target.value })}
                className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 font-mono text-xs text-slate-900 focus:border-[#8B0000] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block font-semibold text-slate-700">
                Heures / semaine
              </label>
              <input
                type="number"
                min={1}
                max={50}
                value={prepState.studyPlanner.weeklyHours}
                onChange={(e) =>
                  updateStudyPlanner({
                    weeklyHours: Math.max(1, Math.min(50, Number(e.target.value) || 8)),
                  })
                }
                className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 font-mono text-xs text-slate-900 focus:border-[#8B0000] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block font-semibold text-slate-700">
                Objectif QCM / jour
              </label>
              <input
                type="number"
                min={5}
                max={125}
                value={prepState.studyPlanner.dailyQcmTarget}
                onChange={(e) =>
                  updateStudyPlanner({
                    dailyQcmTarget: Math.max(5, Math.min(125, Number(e.target.value) || 20)),
                  })
                }
                className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 font-mono text-xs text-slate-900 focus:border-[#8B0000] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5 text-xs tabular-nums">
            <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3">
              <span className="text-slate-500">Fiches / jour</span>
              <p className="mt-0.5 font-mono text-base font-bold text-slate-900">
                {plannerMetrics.recommendedCoursPerDay}
              </p>
              <span className="text-[10.5px] text-slate-500">
                {plannerMetrics.remainingCours} restantes
              </span>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3">
              <span className="text-slate-500">QCM / jour</span>
              <p className="mt-0.5 font-mono text-base font-bold text-slate-900">
                {plannerMetrics.recommendedQcmPerDay}
              </p>
              <span className="text-[10.5px] text-slate-500">
                {plannerMetrics.recommendedMinutesPerDay} min/j
              </span>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3">
              <span className="text-slate-500">Allure</span>
              <p
                className={`mt-0.5 font-bold ${
                  plannerMetrics.paceStatus === 'En avance'
                    ? 'text-emerald-700'
                    : plannerMetrics.paceStatus === 'Accélération conseillée'
                      ? 'text-[#8B0000]'
                      : 'text-slate-900'
                }`}
              >
                {plannerMetrics.paceStatus}
              </p>
              <span className="text-[10.5px] text-slate-500">
                Cible {prepState.studyPlanner.targetScore}/750
              </span>
            </div>
          </div>
        </section>
      </div>

      {/* Wrong Answer Vault (Carnet d'erreurs & Rejeu automatique) */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 lg:flex-row lg:items-center">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#8B0000]">
              <Target className="h-3.5 w-3.5" />
              <span>Carnet d’erreurs · Purge automatique après 2 sans-faute consécutifs</span>
            </div>
            <h2 className="mt-0.5 text-lg font-bold text-slate-900">
              Banque d’erreurs à purger ({activeErrorVaultEntries.length} actives ·{' '}
              {purgedErrorVaultEntries.length} maîtrisées)
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {filteredErrors.length > 0 && !currentReplayQ && (
              <button
                type="button"
                onClick={() => handleStartAutoReplay()}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#8B0000] px-4 py-2 text-xs font-bold text-white hover:bg-[#700000] cursor-pointer"
              >
                <Play className="h-3.5 w-3.5" />
                <span>Rejeu automatique ({filteredErrors.length})</span>
              </button>
            )}
            {(activeErrorVaultEntries.length > 0 || purgedErrorVaultEntries.length > 0) && (
              <button
                type="button"
                onClick={() => {
                  setReplayQueue(null);
                  clearErrorVault();
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 hover:border-rose-300 hover:text-[#8B0000] cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Vider le carnet</span>
              </button>
            )}
          </div>
        </div>

        {/* Section Filter */}
        <div className="flex flex-wrap items-center gap-1.5 rounded-lg bg-slate-100 p-1">
          {(
            ['all', 'Section A', 'Section B', 'Section C', 'Section D'] as const
          ).map((sec) => (
            <button
              key={sec}
              type="button"
              onClick={() => setSectionFilter(sec)}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                sectionFilter === sec
                  ? 'bg-white text-[#8B0000] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {sec === 'all' ? 'Toutes sections' : sec}
            </button>
          ))}
        </div>

        {/* Active Replay Runner inside Vault */}
        {currentReplayQ && (
          <div className="space-y-4 rounded-xl border border-[#8B0000]/35 bg-rose-50/25 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono font-bold text-[#8B0000]">
                  Rejeu {replayIdx + 1} / {replayQueue!.length} · {currentReplayQ.code}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-slate-700">{currentReplayQ.section}</span>
                {currentVaultEntry && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono text-slate-600">
                      Série sans-faute : {currentVaultEntry.consecutiveCorrect}/2
                    </span>
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  setReplayQueue(null);
                  setChosenKey(null);
                }}
                className="font-semibold text-slate-600 hover:text-[#8B0000] cursor-pointer"
              >
                Quitter le rejeu
              </button>
            </div>

            <h3 className="text-sm font-bold text-slate-900 sm:text-base">
              {currentReplayQ.title}
            </h3>

            <div className="space-y-2">
              {CHOICE_KEYS.map((key) => {
                const text = currentReplayQ.choices[key];
                const revealed = chosenKey !== null;
                const isSelected = chosenKey === key;
                const isRightChoice = currentReplayQ.correctKey === key;

                let cls = 'border-slate-200 bg-white text-slate-800 hover:border-[#8B0000]';
                if (revealed) {
                  if (isRightChoice) {
                    cls = 'border-emerald-300 bg-emerald-50 text-emerald-950';
                  } else if (isSelected && !isRightChoice) {
                    cls = 'border-rose-300 bg-rose-50 text-[#8B0000]';
                  } else {
                    cls = 'border-slate-200 bg-white/60 text-slate-400';
                  }
                }

                return (
                  <button
                    key={key}
                    type="button"
                    disabled={revealed}
                    onClick={() => {
                      setChosenKey(key);
                      recordVaultAttempt(
                        currentReplayQ.id,
                        key === currentReplayQ.correctKey,
                        key
                      );
                    }}
                    className={`flex w-full items-start gap-3 rounded-lg border px-3.5 py-2.5 text-left text-xs sm:text-[13px] transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                  >
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border border-current/25 font-mono text-[11px] font-bold">
                      {key}
                    </span>
                    <span className="flex-1">{text}</span>
                    {revealed && isRightChoice && (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                    )}
                    {revealed && isSelected && !isRightChoice && (
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#8B0000]" />
                    )}
                  </button>
                );
              })}
            </div>

            {chosenKey && (
              <div className="space-y-3 rounded-lg border border-emerald-200 bg-white p-4 text-xs">
                <p className="font-bold text-emerald-800">
                  {chosenKey === currentReplayQ.correctKey
                    ? currentVaultEntry?.purgedAt
                      ? 'Bravo ! 2/2 consécutives — cette erreur est purgée du carnet.'
                      : 'Bonne réponse ! Encore 1 sans-faute lors d’un prochain passage pour purger.'
                    : 'Encore un écart : la série sans-faute repart à 0/2.'}
                </p>
                <p className="text-slate-700 whitespace-pre-line">{currentReplayQ.explanation}</p>

                <CiaAiTutorPanel
                  questionCode={currentReplayQ.code}
                  questionTitle={currentReplayQ.title}
                  section={currentReplayQ.section}
                  chapitre={currentReplayQ.chapitre}
                  choices={currentReplayQ.choices}
                  chosenKey={chosenKey}
                  correctKey={currentReplayQ.correctKey}
                  officialExplanation={currentReplayQ.explanation}
                />

                <div className="flex justify-end pt-1">
                  {replayIdx < replayQueue!.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => {
                        setReplayIdx((i) => i + 1);
                        setChosenKey(null);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#8B0000] px-4 py-2 text-xs font-semibold text-white hover:bg-[#700000] cursor-pointer"
                    >
                      <span>Question suivante</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setReplayQueue(null);
                        setChosenKey(null);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 cursor-pointer"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Terminer le rejeu</span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Active Error Vault Table */}
        {filteredErrors.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-8 text-center">
            <ShieldCheck className="mx-auto h-7 w-7 text-emerald-600" />
            <p className="mt-2 text-sm font-bold text-slate-900">
              Aucune erreur active dans cette sélection
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Toute mauvaise réponse aux QCM Section D, au Diagnostic, aux Smart Quiz ou à l’Examen Blanc s’enregistre automatiquement ici.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">Code · Section</th>
                  <th className="px-4 py-2.5 font-semibold">Question</th>
                  <th className="px-4 py-2.5 text-right font-semibold">Échecs</th>
                  <th className="px-4 py-2.5 text-right font-semibold">Sans-faute</th>
                  <th className="px-4 py-2.5 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {filteredErrors.map((err) => (
                  <tr key={err.questionId} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="font-mono font-bold text-[#8B0000]">
                        {err.questionCode}
                      </span>
                      <p className="text-[11px] text-slate-500">{err.section}</p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-semibold text-slate-900 line-clamp-2">{err.title}</p>
                      <p className="text-[11px] text-slate-500">{err.chapitre}</p>
                    </td>
                    <td className="px-4 py-3 text-right font-mono font-bold text-[#8B0000] tabular-nums">
                      {err.wrongCount}×
                    </td>
                    <td className="px-4 py-3 text-right font-mono font-semibold text-slate-700 tabular-nums">
                      {err.consecutiveCorrect}/2
                    </td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleStartAutoReplay(err.questionId)}
                          className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-800 hover:border-[#8B0000] hover:text-[#8B0000] cursor-pointer"
                        >
                          <RotateCcw className="h-3 w-3" />
                          <span>Rejouer</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => purgeErrorVaultEntry(err.questionId)}
                          title="Marquer comme maîtrisée"
                          className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] font-medium text-emerald-700 hover:border-emerald-400 cursor-pointer"
                        >
                          <CheckCircle2 className="h-3 w-3" />
                          <span>Purger</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {purgedErrorVaultEntries.length > 0 && (
          <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50/60 px-4 py-2.5 text-xs text-emerald-900">
            <AlertCircle className="h-4 w-4 shrink-0 text-emerald-700" />
            <span>
              <strong>{purgedErrorVaultEntries.length}</strong> ancienne(s) erreur(s) déjà purgée(s) après validation 2/2 sans-faute.
            </span>
          </div>
        )}
      </section>
    </div>
  );
}
