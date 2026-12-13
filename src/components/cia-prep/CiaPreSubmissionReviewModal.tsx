import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Flag,
  X,
} from 'lucide-react';
import { CiaMockChoiceKey, ExamenBlancQuestion } from '../../data/examenBlancCiaData';

interface CiaPreSubmissionReviewModalProps {
  isOpen: boolean;
  questions: ExamenBlancQuestion[];
  selectedAnswers: Record<string, CiaMockChoiceKey>;
  flaggedQuestions: Record<string, boolean>;
  surface?: 'card' | 'overlay';
  onJumpToQuestion: (index: number) => void;
  onConfirmSubmit: () => void;
  onClose: () => void;
}

type ReviewFilter = 'all' | 'unanswered' | 'flagged' | 'answered';

export function CiaPreSubmissionReviewModal({
  isOpen,
  questions,
  selectedAnswers,
  flaggedQuestions,
  surface = 'card',
  onJumpToQuestion,
  onConfirmSubmit,
  onClose,
}: CiaPreSubmissionReviewModalProps) {
  const [filter, setFilter] = useState<ReviewFilter>('all');

  const counts = useMemo(() => {
    const answered = questions.filter((q) => selectedAnswers[q.id] !== undefined).length;
    const flagged = questions.filter((q) => Boolean(flaggedQuestions[q.id])).length;
    const unanswered = questions.length - answered;
    return { total: questions.length, answered, unanswered, flagged };
  }, [questions, selectedAnswers, flaggedQuestions]);

  const filteredItems = useMemo(() => {
    return questions
      .map((q, index) => ({ q, index }))
      .filter(({ q }) => {
        const hasAns = selectedAnswers[q.id] !== undefined;
        const isFlg = Boolean(flaggedQuestions[q.id]);
        if (filter === 'unanswered') return !hasAns;
        if (filter === 'answered') return hasAns;
        if (filter === 'flagged') return isFlg;
        return true;
      });
  }, [questions, selectedAnswers, flaggedQuestions, filter]);

  if (!isOpen) return null;

  const isOverlay = surface === 'overlay';

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Écran de révision finale pré-soumission"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border shadow-2xl ${
          isOverlay
            ? 'border-[#2c2c2c] bg-[#1e1e1e] text-[#f5f5f5]'
            : 'border-slate-200 bg-white text-slate-900'
        }`}
      >
        {/* Header */}
        <div
          className={`flex items-start justify-between gap-3 border-b px-6 py-4 ${
            isOverlay ? 'border-[#2c2c2c]' : 'border-slate-200'
          }`}
        >
          <div>
            <p
              className={`text-xs font-bold ${
                isOverlay ? 'text-[#ec4899]' : 'text-[#8B0000]'
              }`}
            >
              Écran de révision pré-soumission (Pearson VUE)
            </p>
            <h2 className="mt-0.5 text-base font-bold sm:text-lg">
              Vérifiez vos réponses avant le dépôt final de l’Examen Blanc
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer l'écran de révision"
            className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border cursor-pointer ${
              isOverlay
                ? 'border-[#2c2c2c] bg-[#141414] text-[#d4d4d4] hover:border-[#ec4899]'
                : 'border-slate-200 bg-white text-slate-600 hover:border-[#8B0000]'
            }`}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Summary KPI Strip */}
        <div
          className={`grid grid-cols-3 gap-3 border-b px-6 py-3.5 text-xs tabular-nums ${
            isOverlay ? 'border-[#2c2c2c] bg-[#141414]/60' : 'border-slate-100 bg-slate-50/70'
          }`}
        >
          <div>
            <span className={isOverlay ? 'text-[#a8a8a8]' : 'text-slate-500'}>Répondues</span>
            <p className="font-mono text-lg font-bold text-emerald-500">
              {counts.answered} / {counts.total}
            </p>
          </div>
          <div>
            <span className={isOverlay ? 'text-[#a8a8a8]' : 'text-slate-500'}>
              Non répondues
            </span>
            <p
              className={`font-mono text-lg font-bold ${
                counts.unanswered > 0 ? 'text-amber-500' : 'text-emerald-500'
              }`}
            >
              {counts.unanswered}
            </p>
          </div>
          <div>
            <span className={isOverlay ? 'text-[#a8a8a8]' : 'text-slate-500'}>
              Marquées à revoir
            </span>
            <p className="font-mono text-lg font-bold text-[#ec4899]">{counts.flagged}</p>
          </div>
        </div>

        {/* Filter Bar */}
        <div
          className={`flex flex-wrap items-center justify-between gap-2 border-b px-6 py-3 ${
            isOverlay ? 'border-[#2c2c2c]' : 'border-slate-200'
          }`}
        >
          <div
            className={`flex flex-wrap items-center gap-1 rounded-lg p-1 ${
              isOverlay ? 'bg-[#141414]' : 'bg-slate-100'
            }`}
          >
            {(
              [
                { id: 'all', label: `Toutes (${counts.total})` },
                { id: 'unanswered', label: `Non répondues (${counts.unanswered})` },
                { id: 'flagged', label: `Marquées (${counts.flagged})` },
                { id: 'answered', label: `Répondues (${counts.answered})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                  filter === tab.id
                    ? isOverlay
                      ? 'bg-[#ec4899] text-white'
                      : 'bg-white text-[#8B0000] shadow-xs'
                    : isOverlay
                      ? 'text-[#a8a8a8] hover:text-white'
                      : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <span className={`text-[11px] ${isOverlay ? 'text-[#a8a8a8]' : 'text-slate-500'}`}>
            Cliquez sur une question pour y revenir directement
          </span>
        </div>

        {/* Scrollable Question Status Grid */}
        <div className="min-h-0 flex-1 overflow-y-auto px-6 py-4">
          {filteredItems.length === 0 ? (
            <div className="py-10 text-center text-xs opacity-75">
              Aucune question dans cette catégorie.
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 md:grid-cols-5">
              {filteredItems.map(({ q, index }) => {
                const ans = selectedAnswers[q.id];
                const isFlg = Boolean(flaggedQuestions[q.id]);
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      onJumpToQuestion(index);
                      onClose();
                    }}
                    className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                      isOverlay
                        ? isFlg
                          ? 'border-amber-400/70 bg-amber-950/30 hover:border-[#ec4899]'
                          : ans
                            ? 'border-emerald-500/40 bg-emerald-950/20 hover:border-[#ec4899]'
                            : 'border-[#2c2c2c] bg-[#141414] hover:border-[#ec4899]'
                        : isFlg
                          ? 'border-amber-300 bg-amber-50/70 hover:border-[#8B0000]'
                          : ans
                            ? 'border-emerald-200 bg-emerald-50/60 hover:border-[#8B0000]'
                            : 'border-slate-200 bg-white hover:border-[#8B0000]'
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="font-mono font-bold tabular-nums">Q{q.numero}</span>
                      <p
                        className={`truncate text-[10px] ${
                          isOverlay ? 'text-[#a8a8a8]' : 'text-slate-500'
                        }`}
                      >
                        {q.section.replace('Section ', 'Sec. ')}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0 font-mono text-[11px] font-bold">
                      {isFlg && <Flag className="h-3 w-3 text-amber-500" />}
                      {ans ? (
                        <span className="text-emerald-500">{ans}</span>
                      ) : (
                        <span className={isOverlay ? 'text-[#737373]' : 'text-slate-400'}>—</span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Confirm Action */}
        <div
          className={`flex flex-wrap items-center justify-between gap-3 border-t px-6 py-4 ${
            isOverlay ? 'border-[#2c2c2c] bg-[#141414]' : 'border-slate-200 bg-slate-50/70'
          }`}
        >
          <div className="flex items-center gap-2 text-xs">
            {counts.unanswered > 0 || counts.flagged > 0 ? (
              <>
                <AlertTriangle className="h-4 w-4 shrink-0 text-amber-500" />
                <span>
                  Il reste {counts.unanswered} question(s) sans réponse et {counts.flagged}{' '}
                  marquée(s).
                </span>
              </>
            ) : (
              <>
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                <span>Toutes les 125 questions ont reçu une réponse.</span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className={`rounded-lg border px-4 py-2 text-xs font-semibold cursor-pointer ${
                isOverlay
                  ? 'border-[#2c2c2c] bg-[#1e1e1e] text-[#f5f5f5] hover:border-[#ec4899]'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
              }`}
            >
              Continuer l’examen
            </button>
            <button
              type="button"
              onClick={() => {
                onConfirmSubmit();
                onClose();
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg px-5 py-2 text-xs font-bold text-white cursor-pointer ${
                isOverlay
                  ? 'bg-[#ec4899] hover:bg-[#db2777]'
                  : 'bg-[#8B0000] hover:bg-[#700000]'
              }`}
            >
              <Award className="h-3.5 w-3.5" />
              <span>Confirmer et déposer l’examen</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
