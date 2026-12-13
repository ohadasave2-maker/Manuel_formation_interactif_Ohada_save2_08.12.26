import { useState } from 'react';
import {
  AlertCircle,
  Loader2,
  Send,
  Sparkles,
  X,
} from 'lucide-react';

interface CiaAiTutorPanelProps {
  questionCode: string;
  questionTitle: string;
  section?: string;
  chapitre?: string;
  choices?: Record<string, string>;
  chosenKey?: string;
  correctKey?: string;
  officialExplanation?: string;
  surface?: 'card' | 'overlay';
}

function renderInlineBold(text: string, strongCls: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className={strongCls}>
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export function CiaAiTutorPanel({
  questionCode,
  questionTitle,
  section = 'Partie 1',
  chapitre = '',
  choices,
  chosenKey,
  correctKey,
  officialExplanation,
  surface = 'card',
}: CiaAiTutorPanelProps) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [explanation, setExplanation] = useState<string | null>(null);
  const [followUpInput, setFollowUpInput] = useState('');
  const [lastPromptLabel, setLastPromptLabel] = useState<string | null>(null);

  const isOverlay = surface === 'overlay';

  const requestTutor = async (customFollowUp?: string) => {
    setOpen(true);
    setLoading(true);
    setError(null);
    setLastPromptLabel(customFollowUp ? customFollowUp : null);

    try {
      const response = await fetch('/api/cia/ai-tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionCode,
          questionTitle,
          section,
          chapitre,
          choices,
          chosenKey,
          correctKey,
          officialExplanation,
          userFollowUp: customFollowUp || undefined,
        }),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        explanation?: string;
        error?: string;
      };
      if (!response.ok || !data.ok || !data.explanation) {
        throw new Error(
          data.error || `Erreur HTTP ${response.status} lors de l’appel au Tuteur IA.`
        );
      }
      setExplanation(data.explanation);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Impossible de joindre le Tuteur IA CIA.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleFollowUpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = followUpInput.trim();
    if (!trimmed || loading) return;
    setFollowUpInput('');
    void requestTutor(trimmed);
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => {
            if (open && explanation && !loading) {
              setOpen(false);
            } else if (!explanation && !loading) {
              void requestTutor();
            } else {
              setOpen(true);
            }
          }}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            isOverlay
              ? open
                ? 'border-[#ec4899] bg-[#ec4899] text-white'
                : 'border-[#ec4899]/60 bg-[#141414] text-[#f5f5f5] hover:border-[#ec4899] hover:bg-[#ec4899]/15'
              : open
                ? 'border-[#8B0000] bg-[#8B0000] text-white'
                : 'border-[#8B0000]/35 bg-rose-50/70 text-[#8B0000] hover:bg-rose-100/80'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>
            {open && explanation ? 'Masquer Tuteur IA' : 'Explique-moi cette question (Tuteur IA)'}
          </span>
        </button>
      </div>

      {open && (
        <div
          className={`rounded-xl border p-4 text-xs leading-relaxed ${
            isOverlay
              ? 'border-[#ec4899]/40 bg-[#141414] text-[#e5e5e5]'
              : 'border-slate-200 bg-slate-50/90 text-slate-800'
          }`}
        >
          <div
            className={`mb-2.5 flex items-center justify-between gap-2 border-b pb-2 ${
              isOverlay ? 'border-[#2c2c2c]' : 'border-slate-200'
            }`}
          >
            <div className="flex items-center gap-2 font-bold">
              <Sparkles
                className={`h-3.5 w-3.5 ${isOverlay ? 'text-[#ec4899]' : 'text-[#8B0000]'}`}
              />
              <span className={isOverlay ? 'text-[#f5f5f5]' : 'text-slate-900'}>
                Tuteur IA CIA · Analyse {questionCode}
              </span>
              {lastPromptLabel && (
                <>
                  <span aria-hidden="true">·</span>
                  <span
                    className={`truncate max-w-[260px] font-normal ${
                      isOverlay ? 'text-[#a8a8a8]' : 'text-slate-500'
                    }`}
                  >
                    {lastPromptLabel}
                  </span>
                </>
              )}
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fermer le Tuteur IA"
              className={`rounded p-1 transition-colors cursor-pointer ${
                isOverlay
                  ? 'text-[#a8a8a8] hover:bg-[#262626] hover:text-white'
                  : 'text-slate-500 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          {loading ? (
            <div className="flex items-center gap-2 py-3 text-xs">
              <Loader2
                className={`h-4 w-4 animate-spin ${
                  isOverlay ? 'text-[#ec4899]' : 'text-[#8B0000]'
                }`}
              />
              <span>Analyse pédagogique selon les Normes mondiales IIA 2025 en cours...</span>
            </div>
          ) : error ? (
            <div
              className={`flex items-start justify-between gap-3 rounded-lg border p-3 ${
                isOverlay
                  ? 'border-rose-500/50 bg-rose-950/40 text-rose-200'
                  : 'border-rose-200 bg-rose-50 text-rose-800'
              }`}
            >
              <div className="flex items-start gap-2">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
              <button
                type="button"
                onClick={() => void requestTutor(lastPromptLabel ?? undefined)}
                className="shrink-0 font-semibold underline cursor-pointer"
              >
                Réessayer
              </button>
            </div>
          ) : (
            <>
              {explanation && (
                <div className="space-y-1.5">
                  {explanation.split('\n').map((line, i) => {
                    const trimmed = line.trim();
                    if (!trimmed) return <div key={i} className="h-1" />;
                    return (
                      <p key={i}>
                        {renderInlineBold(
                          trimmed,
                          isOverlay ? 'font-bold text-white' : 'font-bold text-slate-900'
                        )}
                      </p>
                    );
                  })}
                </div>
              )}

              {/* Quick contextual follow-ups + custom prompt */}
              <div
                className={`mt-3 space-y-2 border-t pt-3 ${
                  isOverlay ? 'border-[#2c2c2c]' : 'border-slate-200'
                }`}
              >
                <div className="flex flex-wrap items-center gap-1.5">
                  {[
                    chosenKey && correctKey && chosenKey !== correctKey
                      ? `Pourquoi l'option ${chosenKey} est-elle un piège ?`
                      : 'Quel piège principal éviter ici ?',
                    'Quelle norme GIAS 2025 justifie la réponse ?',
                    'Donne un cas concret en entreprise.',
                  ].map((quickPrompt) => (
                    <button
                      key={quickPrompt}
                      type="button"
                      onClick={() => void requestTutor(quickPrompt)}
                      className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                        isOverlay
                          ? 'border-[#2c2c2c] bg-[#1e1e1e] text-[#d4d4d4] hover:border-[#ec4899] hover:text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-[#8B0000] hover:text-[#8B0000]'
                      }`}
                    >
                      {quickPrompt}
                    </button>
                  ))}
                </div>

                <form onSubmit={handleFollowUpSubmit} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={followUpInput}
                    onChange={(e) => setFollowUpInput(e.target.value)}
                    placeholder="Poser une précision au Tuteur IA sur cette question..."
                    aria-label="Question de suivi au Tuteur IA"
                    className={`h-8 flex-1 rounded-lg border px-3 text-xs focus:outline-none ${
                      isOverlay
                        ? 'border-[#2c2c2c] bg-[#1e1e1e] text-[#f5f5f5] placeholder:text-[#737373] focus:border-[#ec4899]'
                        : 'border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:border-[#8B0000]'
                    }`}
                  />
                  <button
                    type="submit"
                    disabled={!followUpInput.trim() || loading}
                    className={`inline-flex h-8 items-center gap-1 rounded-lg px-3 text-xs font-semibold text-white transition-colors disabled:opacity-40 cursor-pointer ${
                      isOverlay
                        ? 'bg-[#ec4899] hover:bg-[#db2777]'
                        : 'bg-[#8B0000] hover:bg-[#700000]'
                    }`}
                  >
                    <Send className="h-3 w-3" />
                    <span>Envoyer</span>
                  </button>
                </form>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
