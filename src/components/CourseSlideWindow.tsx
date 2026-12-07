import { ReactNode, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Film,
  Maximize2,
  Minimize2,
  PanelLeftClose,
  PanelLeftOpen,
  Radio,
  Save,
  Settings,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useGeminiLive } from '../contexts/GeminiLiveContext';
import { useScreenRecorder } from '../contexts/ScreenRecorderContext';
import { ChapterId } from '../data/suiteData';

export interface CourseSlideItem {
  id: string;
  title: string;
  subtitle: string;
  content: ReactNode;
  wideContent?: boolean;
  compactHeader?: boolean;
  keepMounted?: boolean;
}

export interface SlideSoftwareShortcut {
  id: string;
  label: string;
  shortLabel: string;
  onOpenHero: () => void;
  onOpenDemo: () => void;
}

interface CourseSlideWindowProps {
  isOpen: boolean;
  chapterNumber: string;
  chapterTitle: string;
  slides: CourseSlideItem[];
  activeSlideIndex: number;
  onChangeSlide: (index: number) => void;
  onClose: () => void;
  nextChapterLabel?: string;
  onGoNextChapter?: () => void;
  softwareShortcuts?: SlideSoftwareShortcut[];
  chapterId: ChapterId;
  isCompleted: boolean;
  onMarkCompleted: (id: ChapterId) => void;
  badgeText?: string;
}

const SOMMAIRE_COLLAPSED_STORAGE_KEY = 'eaudit_slide_sommaire_collapsed_v1';

export function CourseSlideWindow({
  isOpen,
  chapterNumber,
  chapterTitle,
  slides,
  activeSlideIndex,
  onChangeSlide,
  onClose,
  nextChapterLabel,
  onGoNextChapter,
  softwareShortcuts,
  chapterId,
  isCompleted,
  onMarkCompleted,
  badgeText,
}: CourseSlideWindowProps) {
  const {
    fullscreenAuto,
    toggleFullscreenAuto,
    isFullscreen,
    toggleFullscreenManual,
    applyAutoFullscreenForView,
    registerFullscreenHost,
    recorderEnabled,
    status,
    elapsedSec,
    stopAndSaveRecording,
    videos,
    setLibraryOpen,
    switchSettings,
    setSettingsModalOpen,
  } = useScreenRecorder();
  const { liveEnabled, toggleLiveEnabled } = useGeminiLive();
  const modalHostRef = useRef<HTMLDivElement | null>(null);
  const toolsMenuRef = useRef<HTMLDivElement | null>(null);
  const [toolsMenuOpen, setToolsMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(SOMMAIRE_COLLAPSED_STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  });

  const toggleSidebarCollapsed = () => {
    setSidebarCollapsed((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(SOMMAIRE_COLLAPSED_STORAGE_KEY, next ? '1' : '0');
      } catch {
        // Ignore storage error
      }
      return next;
    });
  };

  const safeIndex = Math.min(Math.max(activeSlideIndex, 0), Math.max(slides.length - 1, 0));
  const currentSlide = slides[safeIndex];
  const isCompactWide = Boolean(currentSlide?.wideContent);
  const isCompactChrome = Boolean(currentSlide?.wideContent || currentSlide?.compactHeader);
  const hasPrev = safeIndex > 0;
  const hasNext = safeIndex < slides.length - 1;

  useEffect(() => {
    setToolsMenuOpen(false);
  }, [safeIndex, isOpen]);

  useEffect(() => {
    if (!toolsMenuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (toolsMenuRef.current && !toolsMenuRef.current.contains(e.target as Node)) {
        setToolsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [toolsMenuOpen]);

  useEffect(() => {
    if (isOpen) {
      applyAutoFullscreenForView();
      registerFullscreenHost(modalHostRef.current);
    } else {
      registerFullscreenHost(null);
    }
    return () => {
      registerFullscreenHost(null);
    };
  }, [isOpen, applyAutoFullscreenForView, registerFullscreenHost]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT';
      if (e.key === 'Escape') {
        if (toolsMenuOpen) {
          setToolsMenuOpen(false);
        } else {
          onClose();
        }
      } else if (!isTyping && e.key === 'ArrowLeft' && hasPrev) {
        e.preventDefault();
        onChangeSlide(safeIndex - 1);
      } else if (!isTyping && e.key === 'ArrowRight' && hasNext) {
        e.preventDefault();
        onChangeSlide(safeIndex + 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, hasPrev, hasNext, safeIndex, onChangeSlide, onClose, toolsMenuOpen]);

  if (!isOpen || !currentSlide) return null;

  return (
    <div
      ref={modalHostRef}
      className={`fixed inset-0 z-40 flex items-center justify-center bg-slate-950/50 backdrop-blur-[3px] ${
        isFullscreen ? 'p-0' : isCompactWide ? 'p-1 sm:p-2' : 'p-2 sm:p-4 lg:p-6'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label={`${chapterTitle} — ${currentSlide.title}`}
      onClick={onClose}
    >
      {/* Left Floating Directional Arrow (mode fenêtré uniquement) */}
      {!isFullscreen && (
        <button
          type="button"
          disabled={!hasPrev}
          onClick={(e) => {
            e.stopPropagation();
            if (hasPrev) onChangeSlide(safeIndex - 1);
          }}
          aria-label="Slide précédente"
          className={`mr-2 hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all lg:inline-flex ${
            hasPrev
              ? 'border-slate-200 bg-white text-slate-900 shadow-[0_12px_30px_-6px_rgba(15,23,42,0.45)] hover:scale-105 hover:border-[#8B0000] hover:text-[#8B0000]'
              : 'cursor-not-allowed border-slate-200/40 bg-white/50 text-slate-300 shadow-sm'
          }`}
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
      )}

      {/* Large Elevated Presentation Window with Strong Drop Shadow */}
      <div
        className={`flex flex-col overflow-hidden bg-white transition-all ${
          isFullscreen
            ? 'h-dvh w-screen max-w-none rounded-none border-0'
            : isCompactWide
              ? 'h-[96vh] w-full max-w-[98vw] rounded-2xl border border-slate-200/90 shadow-[0_38px_95px_-15px_rgba(15,23,42,0.65),0_18px_40px_-10px_rgba(15,23,42,0.35)] ring-1 ring-slate-900/10'
              : 'h-[92vh] w-full max-w-[96vw] rounded-2xl border border-slate-200/90 shadow-[0_38px_95px_-15px_rgba(15,23,42,0.65),0_18px_40px_-10px_rgba(15,23,42,0.35)] ring-1 ring-slate-900/10 xl:max-w-[1340px]'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header of Elevated Window */}
        <div
          className={`flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white ${
            isCompactChrome ? 'px-3 py-1.5 sm:px-4' : 'px-6 py-4 sm:px-8'
          }`}
        >
          <div className={`flex min-w-0 ${isCompactChrome ? 'items-center gap-2.5' : 'items-start gap-3'}`}>
            {slides.length > 1 && (
              <button
                type="button"
                onClick={toggleSidebarCollapsed}
                aria-expanded={!sidebarCollapsed}
                aria-label={
                  sidebarCollapsed
                    ? 'Afficher le sommaire du cours'
                    : 'Replier le sommaire du cours'
                }
                title={
                  sidebarCollapsed
                    ? 'Afficher le sommaire du cours'
                    : 'Replier le sommaire du cours'
                }
                className={`inline-flex items-center gap-1.5 rounded-lg border font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isCompactChrome ? 'px-2 py-1 text-[11px]' : 'mt-0.5 px-2.5 py-2 text-xs'
                } ${
                  sidebarCollapsed
                    ? 'border-[#8B0000] bg-rose-50 text-[#8B0000] hover:bg-rose-100/70'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#8B0000] hover:text-[#8B0000]'
                }`}
              >
                {sidebarCollapsed ? (
                  <PanelLeftOpen className={isCompactChrome ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
                ) : (
                  <PanelLeftClose className={isCompactChrome ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
                )}
                <span className="hidden sm:inline">
                  {sidebarCollapsed ? 'Sommaire' : ''}
                </span>
              </button>
            )}
            <div className="min-w-0">
              {!isCompactChrome && (
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-mono font-semibold text-[#8B0000] tabular-nums">
                    {badgeText ?? `Chapitre ${chapterNumber}`}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate font-medium text-slate-700">{chapterTitle}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono font-semibold text-slate-800 tabular-nums">
                    Slide {safeIndex + 1} / {slides.length}
                  </span>
                </div>
              )}
              <h2
                className={`truncate font-bold text-slate-900 ${
                  isCompactChrome
                    ? 'text-sm sm:text-base leading-tight'
                    : 'mt-1 text-xl sm:text-2xl'
                }`}
              >
                {currentSlide.title}
              </h2>
              {currentSlide.subtitle?.trim() && (
                <p className="mt-0.5 truncate text-xs text-slate-600 sm:text-sm">
                  {currentSlide.subtitle}
                </p>
              )}
            </div>
          </div>

          {isCompactChrome ? (
            <div className="flex items-center gap-1.5">
              {switchSettings.screenRecorder.visible &&
                recorderEnabled &&
                (status === 'recording' || status === 'paused') && (
                  <button
                    type="button"
                    onClick={() => void stopAndSaveRecording()}
                    title="Arrêter et sauvegarder l'enregistrement vidéo"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#8B0000] px-2.5 py-1.5 text-[11px] font-bold text-white transition-colors hover:bg-[#700000] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Save className="h-3 w-3" />
                    <span className="tabular-nums">
                      REC {String(Math.floor(elapsedSec / 60)).padStart(2, '0')}:
                      {String(elapsedSec % 60).padStart(2, '0')}
                    </span>
                  </button>
                )}

              <div ref={toolsMenuRef} className="relative">
                <button
                  type="button"
                  aria-haspopup="menu"
                  aria-expanded={toolsMenuOpen}
                  onClick={() => setToolsMenuOpen((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    toolsMenuOpen || liveEnabled
                      ? 'border-[#8B0000] bg-rose-50 text-[#8B0000]'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#8B0000] hover:text-[#8B0000]'
                  }`}
                >
                  <SlidersHorizontal className="h-3.5 w-3.5 text-[#8B0000]" />
                  <span>Outils</span>
                  {(liveEnabled || isFullscreen) && (
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#8B0000]" />
                  )}
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${
                      toolsMenuOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {toolsMenuOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 top-full z-50 mt-1.5 w-64 rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl ring-1 ring-slate-900/10"
                  >
                    {switchSettings.geminiLive.visible && (
                      <button
                        type="button"
                        role="switch"
                        aria-checked={liveEnabled}
                        onClick={toggleLiveEnabled}
                        className="flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#8B0000] cursor-pointer"
                      >
                        <span className="inline-flex items-center gap-2">
                          <Radio className="h-3.5 w-3.5 text-[#8B0000]" />
                          <span>Live Gemini</span>
                        </span>
                        <span
                          className={`relative inline-flex h-4 w-7 shrink-0 items-center rounded-full transition-colors ${
                            liveEnabled ? 'bg-[#8B0000]' : 'bg-slate-300'
                          }`}
                        >
                          <span
                            className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                              liveEnabled ? 'translate-x-3.5' : 'translate-x-0.5'
                            }`}
                          />
                        </span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setToolsMenuOpen(false);
                        setSettingsModalOpen(true);
                      }}
                      className="flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#8B0000] cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Settings className="h-3.5 w-3.5 text-[#8B0000]" />
                        <span>Paramètres</span>
                      </span>
                    </button>

                    {switchSettings.screenRecorder.visible && (
                      <button
                        type="button"
                        onClick={() => {
                          setToolsMenuOpen(false);
                          setLibraryOpen(true);
                        }}
                        className="flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#8B0000] cursor-pointer"
                      >
                        <span className="inline-flex items-center gap-2">
                          <Film className="h-3.5 w-3.5 text-[#8B0000]" />
                          <span>Vidéos</span>
                        </span>
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-600 tabular-nums">
                          {videos.length}
                        </span>
                      </button>
                    )}

                    {switchSettings.screenRecorder.visible &&
                      recorderEnabled &&
                      (status === 'recording' || status === 'paused') && (
                        <button
                          type="button"
                          onClick={() => {
                            setToolsMenuOpen(false);
                            void stopAndSaveRecording();
                          }}
                          className="flex w-full items-center justify-between gap-2 rounded-lg bg-[#8B0000] px-2.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#700000] cursor-pointer"
                        >
                          <span className="inline-flex items-center gap-2">
                            <Save className="h-3.5 w-3.5" />
                            <span>Sauvegarder REC</span>
                          </span>
                          <span className="font-mono text-[11px] tabular-nums">
                            {String(Math.floor(elapsedSec / 60)).padStart(2, '0')}:
                            {String(elapsedSec % 60).padStart(2, '0')}
                          </span>
                        </button>
                      )}

                    {switchSettings.fullscreenAuto.visible && (
                      <label className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50">
                        <input
                          type="checkbox"
                          checked={fullscreenAuto}
                          onChange={toggleFullscreenAuto}
                          className="sr-only"
                        />
                        <span>Plein écran Auto</span>
                        <span
                          className={`relative inline-flex h-4 w-7 shrink-0 items-center rounded-full transition-colors ${
                            fullscreenAuto ? 'bg-[#8B0000]' : 'bg-slate-300'
                          }`}
                        >
                          <span
                            className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                              fullscreenAuto ? 'translate-x-3.5' : 'translate-x-0.5'
                            }`}
                          />
                        </span>
                      </label>
                    )}

                    {switchSettings.fullscreenManual.visible && (
                      <button
                        type="button"
                        role="switch"
                        aria-checked={isFullscreen}
                        onClick={() => {
                          toggleFullscreenManual();
                          setToolsMenuOpen(false);
                        }}
                        className="flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#8B0000] cursor-pointer"
                      >
                        <span className="inline-flex items-center gap-2">
                          {isFullscreen ? (
                            <Minimize2 className="h-3.5 w-3.5 text-[#8B0000]" />
                          ) : (
                            <Maximize2 className="h-3.5 w-3.5 text-[#8B0000]" />
                          )}
                          <span>{isFullscreen ? 'Mode normal' : 'Plein écran'}</span>
                        </span>
                      </button>
                    )}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 shadow-xs transition-colors hover:bg-slate-100 hover:text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
                <span>Fermer</span>
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              {switchSettings.geminiLive.visible && (
                <button
                  type="button"
                  role="switch"
                  aria-checked={liveEnabled}
                  onClick={toggleLiveEnabled}
                  title="Activer ou désactiver la discussion vocale en direct avec Gemini (désactivée par défaut)"
                  className={`inline-flex items-center gap-2 rounded-lg border px-2.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    liveEnabled
                      ? 'border-[#8B0000] bg-rose-50 text-[#8B0000]'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#8B0000] hover:text-[#8B0000]'
                  }`}
                >
                  <span
                    className={`relative inline-flex h-4 w-7 shrink-0 items-center rounded-full transition-colors ${
                      liveEnabled ? 'bg-[#8B0000]' : 'bg-slate-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                        liveEnabled ? 'translate-x-3.5' : 'translate-x-0.5'
                      }`}
                    />
                  </span>
                  <Radio className="h-3.5 w-3.5 text-[#8B0000]" />
                  <span>Live Gemini</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setSettingsModalOpen(true)}
                title="Paramètres des switchs"
                aria-label="Paramètres des switchs"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-[#8B0000] hover:text-[#8B0000] whitespace-nowrap shrink-0"
              >
                <Settings className="h-3.5 w-3.5 text-[#8B0000]" />
                <span>Paramètres</span>
              </button>

              {switchSettings.screenRecorder.visible &&
                recorderEnabled &&
                (status === 'recording' || status === 'paused') && (
                  <button
                    type="button"
                    onClick={() => void stopAndSaveRecording()}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#8B0000] px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-[#700000] whitespace-nowrap shrink-0"
                  >
                    <Save className="h-3.5 w-3.5" />
                    <span>
                      REC {String(Math.floor(elapsedSec / 60)).padStart(2, '0')}:
                      {String(elapsedSec % 60).padStart(2, '0')} · Sauvegarder
                    </span>
                  </button>
                )}

              {switchSettings.screenRecorder.visible && (
                <button
                  type="button"
                  onClick={() => setLibraryOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-[#8B0000] hover:text-[#8B0000] whitespace-nowrap shrink-0"
                >
                  <Film className="h-3.5 w-3.5 text-[#8B0000]" />
                  <span>Vidéos ({videos.length})</span>
                </button>
              )}

              {switchSettings.fullscreenAuto.visible && (
                <label
                  title="Activer ou désactiver le passage automatique en plein écran"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-[#8B0000] whitespace-nowrap shrink-0"
                >
                  <input
                    type="checkbox"
                    checked={fullscreenAuto}
                    onChange={toggleFullscreenAuto}
                    className="sr-only"
                  />
                  <span
                    className={`relative inline-flex h-4 w-7 shrink-0 items-center rounded-full transition-colors ${
                      fullscreenAuto ? 'bg-[#8B0000]' : 'bg-slate-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                        fullscreenAuto ? 'translate-x-3.5' : 'translate-x-0.5'
                      }`}
                    />
                  </span>
                  <span>Auto</span>
                </label>
              )}

              {switchSettings.fullscreenManual.visible && (
                <button
                  type="button"
                  role="switch"
                  aria-checked={isFullscreen}
                  onClick={toggleFullscreenManual}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    isFullscreen
                      ? 'border-[#8B0000] bg-rose-50 text-[#8B0000]'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-[#8B0000]'
                  }`}
                >
                  {isFullscreen ? (
                    <Minimize2 className="h-3.5 w-3.5" />
                  ) : (
                    <Maximize2 className="h-3.5 w-3.5" />
                  )}
                  <span>{isFullscreen ? 'Mode normal' : 'Plein écran'}</span>
                </button>
              )}

              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-xs transition-colors hover:bg-slate-100 hover:text-slate-900 whitespace-nowrap shrink-0"
              >
                <X className="h-4 w-4" />
                <span>Fermer</span>
              </button>
            </div>
          )}
        </div>

        {/* Body: Collapsible Left Vertical Sidebar Menu (like chatbot history sidebar) + Spacious Scrollable Viewport */}
        <div className="flex min-h-0 flex-1 flex-col md:flex-row">
          {slides.length > 1 && (
            <aside
              aria-label="Navigation des slides du cours"
              aria-hidden={sidebarCollapsed}
              className={`shrink-0 overflow-hidden bg-white transition-all duration-200 ease-out ${
                sidebarCollapsed
                  ? 'max-h-0 border-b-0 p-0 opacity-0 md:max-h-none md:w-0 md:border-r-0 md:p-0 pointer-events-none'
                  : 'max-h-44 w-full overflow-y-auto border-b border-slate-200 p-3 opacity-100 md:max-h-none md:w-64 md:border-r md:border-b-0 lg:w-72'
              }`}
            >
              <div className="flex items-center justify-between gap-2 px-2.5 py-1.5">
                <p className="text-xs font-semibold text-slate-500 whitespace-nowrap">
                  Sommaire du cours
                </p>
                <button
                  type="button"
                  onClick={toggleSidebarCollapsed}
                  aria-label="Replier le sommaire du cours"
                  title="Replier le sommaire du cours"
                  className="rounded-md p-1 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 cursor-pointer shrink-0"
                >
                  <PanelLeftClose className="h-4 w-4" />
                </button>
              </div>
              <nav className="mt-1 space-y-1">
                {slides.map((slide, idx) => {
                  const isActive = idx === safeIndex;
                  const numLabel = String(idx + 1).padStart(2, '0');
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => onChangeSlide(idx)}
                      className={`flex w-full items-start gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors ${
                        isActive
                          ? 'bg-rose-50 font-semibold text-[#8B0000]'
                          : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      <span
                        className={`mt-0.5 shrink-0 font-mono text-[11px] font-bold tabular-nums ${
                          isActive ? 'text-[#8B0000]' : 'text-slate-400'
                        }`}
                      >
                        {numLabel}
                      </span>
                      <span className="text-xs leading-snug">{slide.title}</span>
                    </button>
                  );
                })}
              </nav>

              {softwareShortcuts && softwareShortcuts.length > 0 && (
                <div className="mt-3 border-t border-slate-200 pt-2.5">
                  <p className="px-2.5 pb-1 text-[11px] font-semibold text-slate-500">
                    Logiciels · Hero &amp; Démos
                  </p>
                  <div className="space-y-1">
                    {softwareShortcuts.map((sw, idx) => (
                      <div
                        key={sw.id}
                        className="flex items-center justify-between gap-1.5 rounded-lg px-2 py-1 transition-colors hover:bg-slate-50"
                      >
                        <button
                          type="button"
                          onClick={sw.onOpenHero}
                          title={`Ouvrir la page d'accueil Hero : ${sw.label}`}
                          className="flex min-w-0 flex-1 items-center gap-2 py-0.5 text-left text-xs font-medium text-slate-700 transition-colors hover:text-[#8B0000] cursor-pointer"
                        >
                          <span className="shrink-0 font-mono text-[10px] font-bold text-slate-400 tabular-nums">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="truncate">{sw.label}</span>
                        </button>
                        <button
                          type="button"
                          onClick={sw.onOpenDemo}
                          title={`Parcourir la démo ${sw.label}`}
                          className="inline-flex shrink-0 items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[10px] font-semibold text-[#8B0000] transition-colors hover:border-[#8B0000] hover:bg-rose-50 whitespace-nowrap cursor-pointer"
                        >
                          <span>Parcourir</span>
                          <ArrowRight className="h-2.5 w-2.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          )}

          {/* Active Single Slide Viewport (Generously Padded & Centered or Full-Width for Atelier Chat) */}
          <div
            className={`flex-1 bg-[#F8FAFC] ${
              currentSlide.wideContent
                ? 'flex min-h-0 flex-col overflow-y-auto p-2 sm:p-2.5 lg:overflow-hidden'
                : 'overflow-y-auto p-6 sm:p-8 lg:p-10'
            }`}
          >
            <div
              className={
                currentSlide.wideContent
                  ? 'mx-auto flex h-full min-h-0 w-full max-w-none flex-1 flex-col'
                  : `mx-auto ${isFullscreen ? 'max-w-6xl' : 'max-w-4xl'}`
              }
            >
              {slides.some((s) => s.keepMounted)
                ? slides.map((s, idx) =>
                    s.keepMounted || idx === safeIndex ? (
                      <div
                        key={s.id}
                        className={
                          idx === safeIndex
                            ? s.wideContent
                              ? 'flex h-full min-h-0 flex-1 flex-col'
                              : ''
                            : 'hidden'
                        }
                      >
                        {s.content}
                      </div>
                    ) : null
                  )
                : currentSlide.content}
            </div>
          </div>
        </div>

        {/* Bottom Directional Controls Bar */}
        <div
          className={`flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-white ${
            isCompactChrome ? 'px-4 py-1.5 sm:px-5' : 'px-6 py-4 sm:px-8'
          }`}
        >
          <button
            type="button"
            disabled={!hasPrev}
            onClick={() => hasPrev && onChangeSlide(safeIndex - 1)}
            className={`inline-flex items-center gap-2 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              isCompactChrome ? 'px-3 py-1.5' : 'px-4 py-2'
            } ${
              hasPrev
                ? 'border-slate-200 bg-white text-slate-800 shadow-xs hover:bg-slate-50'
                : 'cursor-not-allowed border-slate-100 bg-slate-50 text-slate-300'
            }`}
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Précédent</span>
          </button>

          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="font-mono font-semibold text-slate-800 tabular-nums">
              Slide {safeIndex + 1} sur {slides.length}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            {hasNext ? (
              <button
                type="button"
                onClick={() => onChangeSlide(safeIndex + 1)}
                className={`inline-flex items-center gap-2 rounded-lg bg-[#8B0000] text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#700000] whitespace-nowrap shrink-0 ${
                  isCompactChrome ? 'px-4 py-1.5' : 'px-5 py-2'
                }`}
              >
                <span>Suivant</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <>
                {chapterId !== 'sommaire' &&
                  !isCompleted &&
                  !(softwareShortcuts && softwareShortcuts.length > 0) && (
                    <button
                      type="button"
                      onClick={() => onMarkCompleted(chapterId)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 whitespace-nowrap shrink-0"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      <span>Valider le chapitre</span>
                    </button>
                  )}
                {softwareShortcuts && softwareShortcuts.length > 0 ? (
                  <div className="flex flex-wrap items-center justify-end gap-1.5">
                    {softwareShortcuts.map((sw) => (
                      <button
                        key={sw.id}
                        type="button"
                        onClick={sw.onOpenDemo}
                        title={`Parcourir la démo : ${sw.label}`}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-800 transition-colors hover:border-[#8B0000] hover:bg-rose-50 hover:text-[#8B0000] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>{sw.shortLabel}</span>
                        <ArrowRight className="h-3 w-3 text-[#8B0000]" />
                      </button>
                    ))}
                  </div>
                ) : (
                  nextChapterLabel &&
                  onGoNextChapter && (
                    <button
                      type="button"
                      onClick={() => {
                        if (chapterId !== 'sommaire') onMarkCompleted(chapterId);
                        onGoNextChapter();
                      }}
                      className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#8B0000] whitespace-nowrap shrink-0"
                    >
                      <span>{nextChapterLabel}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  )
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Right Floating Directional Arrow (mode fenêtré uniquement) */}
      {!isFullscreen && (
        <button
          type="button"
          disabled={!hasNext && !(softwareShortcuts && softwareShortcuts.length > 0)}
          onClick={(e) => {
            e.stopPropagation();
            if (hasNext) {
              onChangeSlide(safeIndex + 1);
            } else if (softwareShortcuts && softwareShortcuts.length > 0) {
              softwareShortcuts[0].onOpenDemo();
            }
          }}
          title={
            hasNext
              ? 'Slide suivante'
              : softwareShortcuts && softwareShortcuts.length > 0
                ? `Parcourir la démo : ${softwareShortcuts[0].label}`
                : undefined
          }
          aria-label={
            hasNext
              ? 'Slide suivante'
              : softwareShortcuts && softwareShortcuts.length > 0
                ? `Parcourir la démo ${softwareShortcuts[0].label}`
                : 'Slide suivante'
          }
          className={`ml-3 hidden h-13 w-13 shrink-0 items-center justify-center rounded-full border transition-all lg:inline-flex ${
            hasNext || (softwareShortcuts && softwareShortcuts.length > 0)
              ? 'border-slate-200 bg-white text-slate-900 shadow-[0_12px_30px_-6px_rgba(15,23,42,0.45)] hover:scale-105 hover:border-[#8B0000] hover:text-[#8B0000] cursor-pointer'
              : 'cursor-not-allowed border-slate-200/40 bg-white/50 text-slate-300 shadow-sm'
          }`}
        >
          <ChevronRight className="h-7 w-7" />
        </button>
      )}
    </div>
  );
}
