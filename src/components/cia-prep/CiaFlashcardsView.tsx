import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useCiaToolbox } from '../../contexts/CiaToolboxContext';
import { EXAMEN_CIA_DATA, getExamenCiaRubriqueLabel } from '../../data/examenCiaData';
import {
  CiaFlashcard,
  computeNextSm2State,
  getAllCiaFlashcards,
  isCardDue,
  Sm2Quality,
} from '../../utils/ciaPrepEngine';

type DeckFilter = 'due' | 'vault' | 'all' | string;

function formatNextIntervalLabel(days: number): string {
  if (days <= 0) return '< 10 min';
  if (days === 1) return '1 jour';
  return `${days} jours`;
}

export function CiaFlashcardsView() {
  const {
    prepState,
    activeErrorVaultEntries,
    reviewFlashcard,
    resetFlashcards,
  } = useCiaToolbox();

  const allCards = useMemo(() => getAllCiaFlashcards(), []);
  const [deckFilter, setDeckFilter] = useState<DeckFilter>('due');
  const [flipped, setFlipped] = useState(false);
  const [cardIdx, setCardIdx] = useState(0);
  const [reviewedInSession, setReviewedInSession] = useState(0);

  const errorCardIds = useMemo(() => {
    const ids = new Set<string>();
    activeErrorVaultEntries.forEach((e) => ids.add(`fc-${e.questionId}`));
    return ids;
  }, [activeErrorVaultEntries]);

  const dueCount = useMemo(
    () => allCards.filter((c) => isCardDue(prepState.sm2States[c.id])).length,
    [allCards, prepState.sm2States]
  );

  const masteredCount = useMemo(
    () =>
      allCards.filter((c) => {
        const st = prepState.sm2States[c.id];
        return Boolean(st && st.repetitions >= 2 && st.intervalDays >= 6);
      }).length,
    [allCards, prepState.sm2States]
  );

  const activeDeck = useMemo<CiaFlashcard[]>(() => {
    if (deckFilter === 'due') {
      return allCards.filter((c) => isCardDue(prepState.sm2States[c.id]));
    }
    if (deckFilter === 'vault') {
      return allCards.filter((c) => errorCardIds.has(c.id));
    }
    if (deckFilter === 'all') return allCards;
    return allCards.filter((c) => c.deckId === deckFilter);
  }, [allCards, deckFilter, prepState.sm2States, errorCardIds]);

  const safeIdx = Math.max(0, Math.min(Math.max(activeDeck.length - 1, 0), cardIdx));
  const currentCard = activeDeck[safeIdx] ?? null;

  const currentSm2 = currentCard ? prepState.sm2States[currentCard.id] : undefined;

  const previewIntervals = useMemo(() => {
    if (!currentCard) return { 1: 0, 3: 1, 4: 1, 5: 2 };
    return {
      1: computeNextSm2State(currentSm2, currentCard.id, 1).intervalDays,
      3: computeNextSm2State(currentSm2, currentCard.id, 3).intervalDays,
      4: computeNextSm2State(currentSm2, currentCard.id, 4).intervalDays,
      5: computeNextSm2State(currentSm2, currentCard.id, 5).intervalDays,
    };
  }, [currentCard, currentSm2]);

  const handleRate = useCallback(
    (quality: Sm2Quality) => {
      if (!currentCard) return;
      reviewFlashcard(currentCard.id, quality);
      setReviewedInSession((n) => n + 1);
      setFlipped(false);
      if (deckFilter !== 'due') {
        setCardIdx((idx) => (idx + 1 < activeDeck.length ? idx + 1 : 0));
      } else {
        setCardIdx((idx) => Math.max(0, Math.min(idx, Math.max(activeDeck.length - 2, 0))));
      }
    },
    [currentCard, reviewFlashcard, deckFilter, activeDeck.length]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (flipped && currentCard) {
        if (e.key === '1') handleRate(1);
        else if (e.key === '2') handleRate(3);
        else if (e.key === '3') handleRate(4);
        else if (e.key === '4') handleRate(5);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [flipped, currentCard, handleRate]);

  return (
    <section className="space-y-5 rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
      {/* Header & Metrics */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-4 lg:flex-row lg:items-center">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-[#8B0000]">
            <Layers className="h-3.5 w-3.5" />
            <span>Répétition espacée · Algorithme SM-2 intégré</span>
          </div>
          <h2 className="mt-1 text-lg font-bold tracking-tight text-slate-900">
            Flashcards CIA par chapitre ({allCards.length} cartes)
          </h2>
          <p className="mt-0.5 text-xs text-slate-600">
            Cartes générées depuis le cours intégral (A1–A15) et les QCM Section D. L’algorithme SM-2 planifie chaque révision selon votre facilité de rappel.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs tabular-nums">
          <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
            <span className="text-slate-500">À revoir aujourd’hui : </span>
            <strong className="font-mono text-[#8B0000]">{dueCount}</strong>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
            <span className="text-slate-500">Maîtrisées (≥ 6 j) : </span>
            <strong className="font-mono text-emerald-700">{masteredCount}</strong>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
            <span className="text-slate-500">Session : </span>
            <strong className="font-mono text-slate-900">{reviewedInSession}</strong>
          </div>
        </div>
      </div>

      {/* Deck Selector */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-1.5 rounded-lg bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => {
              setDeckFilter('due');
              setCardIdx(0);
              setFlipped(false);
            }}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              deckFilter === 'due'
                ? 'bg-[#8B0000] text-white shadow-xs'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            À revoir ({dueCount})
          </button>
          <button
            type="button"
            onClick={() => {
              setDeckFilter('vault');
              setCardIdx(0);
              setFlipped(false);
            }}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              deckFilter === 'vault'
                ? 'bg-white text-[#8B0000] shadow-xs'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            Liées aux erreurs ({errorCardIds.size})
          </button>
          <button
            type="button"
            onClick={() => {
              setDeckFilter('all');
              setCardIdx(0);
              setFlipped(false);
            }}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              deckFilter === 'all'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            Toutes ({allCards.length})
          </button>
        </div>

        <div className="flex items-center gap-2">
          <select
            aria-label="Choisir un chapitre de flashcards"
            value={
              deckFilter !== 'due' && deckFilter !== 'vault' && deckFilter !== 'all'
                ? deckFilter
                : ''
            }
            onChange={(e) => {
              setDeckFilter(e.target.value || 'due');
              setCardIdx(0);
              setFlipped(false);
            }}
            className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-800 focus:border-[#8B0000] focus:outline-none cursor-pointer"
          >
            <option value="">Filtrer par chapitre (A1–A15, Sec. D)...</option>
            {EXAMEN_CIA_DATA.groups.map((grp) => (
              <option key={grp.id} value={grp.id}>
                {grp.code} — {grp.shortTitle} ({grp.entries.length})
              </option>
            ))}
          </select>

          {Object.keys(prepState.sm2States).length > 0 && (
            <button
              type="button"
              onClick={() => {
                resetFlashcards();
                setCardIdx(0);
                setFlipped(false);
              }}
              title="Réinitialiser les intervalles SM-2"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-600 hover:border-[#8B0000] hover:text-[#8B0000] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>RAZ SM-2</span>
            </button>
          )}
        </div>
      </div>

      {/* Interactive Flashcard Stage */}
      {!currentCard ? (
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-10 text-center">
          <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-600" />
          <p className="mt-2 text-sm font-bold text-slate-900">
            {deckFilter === 'due'
              ? 'Toutes vos cartes dues aujourd’hui ont été révisées !'
              : 'Aucune flashcard dans cette sélection.'}
          </p>
          <p className="mt-1 text-xs text-slate-600">
            Parcourez un chapitre complet ou révisez toutes les cartes pour continuer l’entraînement.
          </p>
          <button
            type="button"
            onClick={() => {
              setDeckFilter('all');
              setCardIdx(0);
              setFlipped(false);
            }}
            className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#8B0000] px-4 py-2 text-xs font-semibold text-white hover:bg-[#700000] cursor-pointer"
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Parcourir tout le paquet ({allCards.length})</span>
          </button>
        </div>
      ) : (
        <div className="mx-auto max-w-3xl space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
            <span>
              Carte <strong className="text-slate-900">{safeIdx + 1}</strong> / {activeDeck.length}{' '}
              · <span className="font-mono font-semibold text-[#8B0000]">{currentCard.code}</span>{' '}
              · {currentCard.deckTitle}
            </span>
            <span>
              {currentSm2
                ? `Répétitions : ${currentSm2.repetitions} · Facteur EF : ${currentSm2.easeFactor.toFixed(2)}`
                : 'Nouvelle carte'}
            </span>
          </div>

          <div
            role="button"
            tabIndex={0}
            onClick={() => setFlipped((f) => !f)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') setFlipped((f) => !f);
            }}
            className={`min-h-[270px] cursor-pointer rounded-2xl border p-6 sm:p-8 transition-colors flex flex-col justify-between ${
              flipped
                ? 'border-[#8B0000]/45 bg-rose-50/25'
                : 'border-slate-200 bg-slate-50/60 hover:border-slate-300'
            }`}
          >
            <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
              <span className="font-semibold text-[#8B0000]">
                {flipped ? 'Verso · Réponse & Norme' : 'Recto · Concept à restituer'}
              </span>
              <span className="font-medium text-slate-600">
                {getExamenCiaRubriqueLabel(currentCard.rubrique)}
              </span>
            </div>

            <div className="my-5">
              {!flipped ? (
                <h3 className="text-center text-lg font-bold leading-snug text-slate-900 sm:text-xl">
                  {currentCard.front}
                </h3>
              ) : (
                <div className="space-y-3 text-left">
                  <p className="text-xs font-bold text-slate-500">{currentCard.front}</p>
                  <p className="text-sm leading-relaxed whitespace-pre-line text-slate-800">
                    {currentCard.back}
                  </p>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-500">
              <span>Cliquez sur la carte ou appuyez sur Espace pour retourner</span>
              <span className="font-mono">{flipped ? 'Touches 1–4 pour noter' : 'Recto'}</span>
            </div>
          </div>

          {/* SM-2 Evaluation Buttons or Flip Trigger */}
          {!flipped ? (
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={activeDeck.length <= 1}
                onClick={() =>
                  setCardIdx((i) => (i - 1 + activeDeck.length) % activeDeck.length)
                }
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                <span>Précédente</span>
              </button>

              <button
                type="button"
                onClick={() => setFlipped(true)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#8B0000] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#700000] cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Afficher la réponse</span>
              </button>

              <button
                type="button"
                disabled={activeDeck.length <= 1}
                onClick={() => setCardIdx((i) => (i + 1) % activeDeck.length)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
              >
                <span>Passer</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              <button
                type="button"
                onClick={() => handleRate(1)}
                className="flex flex-col items-center rounded-xl border border-rose-300 bg-rose-50 px-3 py-2.5 text-xs transition-colors hover:bg-rose-100 cursor-pointer"
              >
                <span className="font-bold text-[#8B0000]">1 · À revoir</span>
                <span className="mt-0.5 font-mono text-[11px] text-rose-700 tabular-nums">
                  {formatNextIntervalLabel(previewIntervals[1])}
                </span>
              </button>
              <button
                type="button"
                onClick={() => handleRate(3)}
                className="flex flex-col items-center rounded-xl border border-amber-300 bg-amber-50 px-3 py-2.5 text-xs transition-colors hover:bg-amber-100 cursor-pointer"
              >
                <span className="font-bold text-amber-900">2 · Difficile</span>
                <span className="mt-0.5 font-mono text-[11px] text-amber-800 tabular-nums">
                  {formatNextIntervalLabel(previewIntervals[3])}
                </span>
              </button>
              <button
                type="button"
                onClick={() => handleRate(4)}
                className="flex flex-col items-center rounded-xl border border-blue-300 bg-blue-50 px-3 py-2.5 text-xs transition-colors hover:bg-blue-100 cursor-pointer"
              >
                <span className="font-bold text-blue-900">3 · Correct</span>
                <span className="mt-0.5 font-mono text-[11px] text-blue-800 tabular-nums">
                  {formatNextIntervalLabel(previewIntervals[4])}
                </span>
              </button>
              <button
                type="button"
                onClick={() => handleRate(5)}
                className="flex flex-col items-center rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-2.5 text-xs transition-colors hover:bg-emerald-100 cursor-pointer"
              >
                <span className="font-bold text-emerald-900">4 · Facile</span>
                <span className="mt-0.5 font-mono text-[11px] text-emerald-800 tabular-nums">
                  {formatNextIntervalLabel(previewIntervals[5])}
                </span>
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
