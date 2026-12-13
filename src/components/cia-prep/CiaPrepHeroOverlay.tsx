import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  BarChart3,
  Brain,
  CalendarClock,
  GitBranch,
  PanelLeftClose,
  PanelLeftOpen,
  RotateCcw,
  Sparkles,
  Target,
  Timer,
  X,
} from 'lucide-react';
import { useAppNavigation } from '../../contexts/AppNavigationContext';
import { useCiaToolbox } from '../../contexts/CiaToolboxContext';
import { useScreenRecorder } from '../../contexts/ScreenRecorderContext';
import { CiaMockSectionCode } from '../../data/examenBlancCiaData';
import { EXAMEN_CIA_DATA } from '../../data/examenCiaData';
import {
  computeStudyPlannerMetrics,
  getAllCiaFlashcards,
  isCardDue,
} from '../../utils/ciaPrepEngine';
import { PageNavigationTabs } from '../PageNavigationTabs';
import { ToolsMenuButton } from '../ToolsMenuButton';
import { CiaDiagnosticAndQuizView } from './CiaDiagnosticAndQuizView';
import { CiaErrorVaultAndPlannerView } from './CiaErrorVaultAndPlannerView';
import { CiaFlashcardsView } from './CiaFlashcardsView';
import { CiaMindMapView } from './CiaMindMapView';

export type CiaPrepFeatureId =
  | 'mind-maps'
  | 'diagnostic-quiz'
  | 'flashcards'
  | 'vault-planner';

interface CiaPrepHeroOverlayProps {
  isOpen: boolean;
  activeFeature: CiaPrepFeatureId;
  onChangeFeature: (feature: CiaPrepFeatureId) => void;
  diagnosticSectionPreset: CiaMockSectionCode | null;
  onClearDiagnosticPreset: () => void;
  onJumpToCourseSection: (groupId: string, entryId?: string) => void;
  onLaunchSectionQuiz: (sectionCode: CiaMockSectionCode) => void;
  theme?: 'light' | 'dark';
  onClose: () => void;
}

const FEATURE_LABELS: Record<CiaPrepFeatureId, string> = {
  'mind-maps': 'Mind Maps par Section (A–D)',
  'diagnostic-quiz': 'Diagnostic 30 Q & Smart Quiz',
  flashcards: 'Flashcards SM-2 (Anki)',
  'vault-planner': 'Carnet d’erreurs & Planificateur',
};

export function CiaPrepHeroOverlay({
  isOpen,
  activeFeature,
  onChangeFeature,
  diagnosticSectionPreset,
  onClearDiagnosticPreset,
  onJumpToCourseSection,
  onLaunchSectionQuiz,
  theme = 'dark',
  onClose,
}: CiaPrepHeroOverlayProps) {
  const nav = useAppNavigation();
  const {
    aggregated,
    prepState,
    readyScore,
    activeErrorVaultEntries,
    purgedErrorVaultEntries,
  } = useCiaToolbox();
  const {
    isFullscreen,
    applyAutoFullscreenForView,
    registerFullscreenHost,
    updateRecordingContext,
  } = useScreenRecorder();

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const stageScrollRef = useRef<HTMLDivElement | null>(null);

  const allFlashcards = useMemo(() => getAllCiaFlashcards(), []);
  const dueFlashcardsCount = useMemo(
    () => allFlashcards.filter((card) => isCardDue(prepState.sm2States[card.id])).length,
    [allFlashcards, prepState.sm2States]
  );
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

  useEffect(() => {
    if (isOpen) {
      applyAutoFullscreenForView();
      registerFullscreenHost(overlayRef.current);
    } else {
      registerFullscreenHost(null);
      if (typeof document !== 'undefined' && document.fullscreenElement) {
        document.exitFullscreen?.().catch(() => {});
      }
    }
    return () => {
      registerFullscreenHost(null);
    };
  }, [isOpen, applyAutoFullscreenForView, registerFullscreenHost]);

  useEffect(() => {
    if (!isOpen) return;
    updateRecordingContext('E-CIA EXAM · Features CIA', FEATURE_LABELS[activeFeature]);
    stageScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, [isOpen, activeFeature, updateRecordingContext]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const featureItems: {
    id: CiaPrepFeatureId;
    title: string;
    subtitle: string;
    badge: string;
    icon: typeof GitBranch;
  }[] = [
    {
      id: 'mind-maps',
      title: 'Mind Maps (Sec. A–D)',
      subtitle: 'GIAS 2025 · Pièges & fiches',
      badge: '4',
      icon: GitBranch,
    },
    {
      id: 'diagnostic-quiz',
      title: 'Diagnostic 30 Q & Smart Quiz',
      subtitle: 'Score prédictif & faiblesses',
      badge: '150 Q',
      icon: Target,
    },
    {
      id: 'flashcards',
      title: 'Flashcards SM-2 (Anki)',
      subtitle: 'Répétition espacée chapitres',
      badge: `${dueFlashcardsCount} dues`,
      icon: Brain,
    },
    {
      id: 'vault-planner',
      title: 'Carnet d’erreurs & Planning',
      subtitle: `Purge 2/2 · ${purgedErrorVaultEntries.length} maîtrisées`,
      badge: `J-${plannerMetrics.daysRemaining}`,
      icon: CalendarClock,
    },
  ];

  return (
    <div
      ref={overlayRef}
      className={`fixed inset-0 z-50 bg-[#141414] text-[#f5f5f5] overflow-hidden ${
        theme === 'light' ? 'theme-light-overlay' : ''
      }`}
      role="dialog"
      aria-modal="true"
      aria-label={`E-CIA EXAM · ${FEATURE_LABELS[activeFeature]}`}
    >
      <div
        className={`mx-auto flex h-full flex-col overflow-hidden transition-all ${
          isFullscreen ? 'w-full max-w-none' : 'max-w-[1520px] p-1.5 sm:p-3'
        }`}
      >
        <div
          className={`flex min-h-0 flex-1 flex-col overflow-hidden bg-[#1e1e1e] ${
            isFullscreen
              ? 'rounded-none border-0'
              : 'rounded-2xl border border-[#2c2c2c] shadow-[0_0_0_100vmax_rgba(0,0,0,0.78)]'
          }`}
        >
          {/* Top Header */}
          <div className="relative z-20 flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-[#2c2c2c] px-4 py-3 sm:px-6">
            <div className="flex min-w-0 flex-wrap items-center gap-3">
              <PageNavigationTabs
                variant="overlay"
                compact
                tabs={[
                  {
                    id: 'cia-prep-features',
                    label: 'Features CIA',
                    icon: <Sparkles className="h-3 w-3" />,
                    active: true,
                  },
                ]}
              />

              <button
                type="button"
                onClick={() => setSidebarCollapsed((prev) => !prev)}
                aria-expanded={!sidebarCollapsed}
                title={
                  sidebarCollapsed
                    ? 'Afficher le menu des features CIA'
                    : 'Rétracter le menu des features CIA'
                }
                aria-label={
                  sidebarCollapsed
                    ? 'Afficher le menu des features CIA'
                    : 'Rétracter le menu des features CIA'
                }
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  sidebarCollapsed
                    ? 'border-[#ec4899] bg-[#ec4899]/15 text-[#f5f5f5]'
                    : 'border-[#2c2c2c] bg-[#141414] text-[#d4d4d4] hover:border-[#ec4899] hover:text-white'
                }`}
              >
                {sidebarCollapsed ? (
                  <PanelLeftOpen className="h-3.5 w-3.5 text-[#ec4899]" />
                ) : (
                  <PanelLeftClose className="h-3.5 w-3.5 text-[#ec4899]" />
                )}
                <span>{sidebarCollapsed ? 'Sommaire' : 'Rétracter'}</span>
              </button>

              <div className="hidden items-center gap-2 text-xs text-[#a8a8a8] tabular-nums lg:flex">
                <span className="font-semibold text-[#f5f5f5]">
                  ReadySCORE {readyScore.score}/750
                </span>
                <span aria-hidden="true">·</span>
                <span>J-{plannerMetrics.daysRemaining}</span>
                <span aria-hidden="true">·</span>
                <span>{activeErrorVaultEntries.length} erreur(s)</span>
                <span aria-hidden="true">·</span>
                <span>{dueFlashcardsCount} cartes dues</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {nav && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      nav.goToExamenBlancCia(true);
                    }}
                    className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-[#2c2c2c] bg-[#141414] px-3 py-1.5 text-xs font-semibold text-[#f5f5f5] transition-colors hover:border-[#ec4899] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Timer className="h-3.5 w-3.5 text-[#ec4899]" />
                    <span>Examen Blanc (125 Q)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      nav.goToDashboardCia();
                    }}
                    className="hidden md:inline-flex items-center gap-1.5 rounded-lg border border-[#2c2c2c] bg-[#141414] px-3 py-1.5 text-xs font-semibold text-[#f5f5f5] transition-colors hover:border-[#ec4899] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <BarChart3 className="h-3.5 w-3.5 text-[#ec4899]" />
                    <span>Dashboard CIA</span>
                  </button>
                </>
              )}

              <ToolsMenuButton variant="overlay" compact />

              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#ec4899] px-3.5 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#db2777] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
                <span>Fermer</span>
              </button>
            </div>
          </div>

          {/* Body: Left Collapsible Feature Navigator + Right Interactive Feature Stage */}
          <div
            className={`grid min-h-0 flex-1 overflow-hidden ${
              sidebarCollapsed
                ? 'grid-cols-1 grid-rows-[minmax(0,1fr)]'
                : 'grid-cols-1 grid-rows-[auto_minmax(0,1fr)] md:grid-cols-[290px_minmax(0,1fr)] md:grid-rows-[minmax(0,1fr)]'
            }`}
          >
            {/* Left Sidebar */}
            {!sidebarCollapsed && (
              <aside className="flex min-h-0 max-h-56 flex-col justify-between overflow-y-auto border-b border-[#2c2c2c] bg-[#141414]/70 p-3 md:h-full md:max-h-none md:border-r md:border-b-0">
                <div className="space-y-3">
                  <div className="flex items-center justify-between px-1">
                    <span className="text-[11px] font-bold tracking-wider text-[#a8a8a8] uppercase">
                      Features CIA (9 outils)
                    </span>
                    <button
                      type="button"
                      onClick={() => setSidebarCollapsed(true)}
                      title="Rétracter ce menu"
                      className="rounded p-1 text-[#a8a8a8] hover:bg-[#2c2c2c] hover:text-white cursor-pointer"
                    >
                      <PanelLeftClose className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {/* Live ReadySCORE card inside sidebar */}
                  <div className="rounded-xl border border-[#2c2c2c] bg-[#1e1e1e] p-3">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-[#a8a8a8]">
                      <span>ReadySCORE CIA</span>
                      <span className="font-mono text-xs font-bold text-[#ec4899] tabular-nums">
                        {readyScore.score} / 750
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#2c2c2c]">
                      <div
                        className="h-full rounded-full bg-[#ec4899] transition-all"
                        style={{
                          width: `${Math.min(100, Math.round((readyScore.score / 750) * 100))}%`,
                        }}
                      />
                    </div>
                    <p className="mt-1.5 text-[10px] text-[#a8a8a8] tabular-nums">
                      Seuil 600 · {readyScore.statusLabel}
                    </p>
                  </div>

                  <nav aria-label="Modules Features CIA" className="space-y-1.5">
                    {featureItems.map((item) => {
                      const Icon = item.icon;
                      const isActive = activeFeature === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => onChangeFeature(item.id)}
                          className={`flex w-full items-start justify-between gap-2 rounded-xl border px-3 py-2.5 text-left transition-colors cursor-pointer ${
                            isActive
                              ? 'border-[#ec4899] bg-[#ec4899]/15 text-white'
                              : 'border-[#2c2c2c] bg-[#1e1e1e]/80 text-[#d4d4d4] hover:border-[#ec4899]/60 hover:text-white'
                          }`}
                        >
                          <div className="flex min-w-0 items-start gap-2.5">
                            <Icon
                              className={`mt-0.5 h-4 w-4 shrink-0 ${
                                isActive ? 'text-[#ec4899]' : 'text-[#a8a8a8]'
                              }`}
                            />
                            <div className="min-w-0">
                              <p className="truncate text-xs font-bold">{item.title}</p>
                              <p className="truncate text-[10px] text-[#a8a8a8]">
                                {item.subtitle}
                              </p>
                            </div>
                          </div>
                          <span
                            className={`shrink-0 rounded px-1.5 py-0.5 font-mono text-[10px] font-bold tabular-nums ${
                              isActive
                                ? 'bg-[#ec4899] text-white'
                                : 'bg-[#2c2c2c] text-[#d4d4d4]'
                            }`}
                          >
                            {item.badge}
                          </span>
                        </button>
                      );
                    })}
                  </nav>
                </div>

                {/* Quick links to Cours, Examen Blanc & Tuteur IA */}
                <div className="mt-4 space-y-1.5 border-t border-[#2c2c2c] pt-3">
                  <p className="px-1 text-[10px] font-bold tracking-wider text-[#a8a8a8] uppercase">
                    Raccourcis CIA
                  </p>
                  <button
                    type="button"
                    onClick={() => onJumpToCourseSection('A1')}
                    className="flex w-full items-center justify-between rounded-lg border border-[#2c2c2c] bg-[#1e1e1e] px-2.5 py-2 text-xs font-semibold text-[#d4d4d4] transition-colors hover:border-[#ec4899] hover:text-white cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Award className="h-3.5 w-3.5 text-[#ec4899]" />
                      <span>Cours &amp; QCM (105)</span>
                    </span>
                  </button>
                  {nav && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        nav.goToExamenBlancCia(true);
                      }}
                      className="flex w-full items-center justify-between rounded-lg border border-[#2c2c2c] bg-[#1e1e1e] px-2.5 py-2 text-xs font-semibold text-[#d4d4d4] transition-colors hover:border-[#ec4899] hover:text-white cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-2">
                        <RotateCcw className="h-3.5 w-3.5 text-[#ec4899]" />
                        <span>Révision &amp; Tuteur IA (125 Q)</span>
                      </span>
                    </button>
                  )}
                </div>
              </aside>
            )}

            {/* Right Main Feature Stage */}
            <div
              ref={stageScrollRef}
              className={`min-h-0 overflow-y-auto p-4 sm:p-6 ${
                theme !== 'light' ? 'theme-dark bg-[#141414]/60' : 'bg-slate-50/70'
              }`}
            >
              <div className="mx-auto max-w-[1160px]">
                {activeFeature === 'mind-maps' && (
                  <CiaMindMapView
                    onJumpToEntry={(groupId, entryId) =>
                      onJumpToCourseSection(groupId, entryId)
                    }
                    onLaunchSectionQuiz={(sectionCode) => onLaunchSectionQuiz(sectionCode)}
                  />
                )}

                {activeFeature === 'diagnostic-quiz' && (
                  <CiaDiagnosticAndQuizView
                    initialSectionPreset={diagnosticSectionPreset}
                    onClearSectionPreset={onClearDiagnosticPreset}
                  />
                )}

                {activeFeature === 'flashcards' && <CiaFlashcardsView />}

                {activeFeature === 'vault-planner' && <CiaErrorVaultAndPlannerView />}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
