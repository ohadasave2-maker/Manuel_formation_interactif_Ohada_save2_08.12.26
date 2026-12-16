import { useEffect, useId, useRef, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Award,
  BarChart3,
  BookOpen,
  Brain,
  Building2,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Compass,
  Database,
  FileCheck2,
  FileSearch,
  FileSpreadsheet,
  FileText,
  FolderGit2,
  Gauge,
  GitBranch,
  Grid3X3,
  Layers,
  ListChecks,
  Maximize2,
  Minimize2,
  Network,
  Pause,
  PieChart as PieChartIcon,
  Play,
  PlayCircle,
  Radar,
  Scale,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Terminal,
  Timer,
  TrendingUp,
  UserCheck,
  X,
} from 'lucide-react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { useAppNavigation } from '../contexts/AppNavigationContext';
import { useScreenRecorder } from '../contexts/ScreenRecorderContext';
import { ThemeDefinition, useTheme } from '../contexts/ThemeContext';
import {
  getSoftwareFeatureShowcase,
  OrbitIconKind,
  SoftwareFeatureSlide,
} from '../data/softwareFeaturesData';
import { SoftwareId, SUITE_SOFTWARES, SuiteSoftware } from '../data/suiteData';
import { PageNavigationTabs } from './PageNavigationTabs';
import type { LightboxAsset } from './ScreenshotViewerModal';

interface SoftwareFeaturesModalProps {
  isOpen: boolean;
  onClose: () => void;
  software: SuiteSoftware;
  initialSlideIndex?: number;
  onSelectSoftware?: (id: SoftwareId) => void;
  onOpenLightbox: (asset: LightboxAsset) => void;
  onOpenAtelier: () => void;
}

type ThemeVars = ThemeDefinition['vars'];

function hexWithAlpha(hexOrColor: string, alpha: number): string {
  const normalized = hexOrColor.replace('#', '').trim();
  if (/^[0-9a-fA-F]{6}$/.test(normalized)) {
    const r = parseInt(normalized.slice(0, 2), 16);
    const g = parseInt(normalized.slice(2, 4), 16);
    const b = parseInt(normalized.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  return hexOrColor;
}

const STARFIELD_POINTS = [
  { left: '10%', top: '16%', size: 2, opacity: 0.45 },
  { left: '22%', top: '32%', size: 1.5, opacity: 0.35 },
  { left: '37%', top: '13%', size: 2, opacity: 0.4 },
  { left: '66%', top: '18%', size: 1.5, opacity: 0.5 },
  { left: '80%', top: '26%', size: 2, opacity: 0.38 },
  { left: '89%', top: '44%', size: 1.5, opacity: 0.45 },
  { left: '15%', top: '74%', size: 1.5, opacity: 0.4 },
  { left: '75%', top: '79%', size: 2, opacity: 0.45 },
  { left: '50%', top: '87%', size: 1.5, opacity: 0.3 },
];

function OrbitIcon({
  iconType,
  className,
  style,
}: {
  iconType: OrbitIconKind;
  className?: string;
  style?: React.CSSProperties;
}) {
  const cls = className ?? 'h-11 w-11';
  switch (iconType) {
    case 'shield':
      return <ShieldCheck className={cls} style={style} strokeWidth={2} />;
    case 'layers':
      return <Layers className={cls} style={style} strokeWidth={2} />;
    case 'radar':
      return <Radar className={cls} style={style} strokeWidth={2} />;
    case 'award':
      return <Award className={cls} style={style} strokeWidth={2} />;
    case 'compass':
      return <Compass className={cls} style={style} strokeWidth={2} />;
    case 'spreadsheet':
      return <FileSpreadsheet className={cls} style={style} strokeWidth={2} />;
    case 'git-branch':
      return <GitBranch className={cls} style={style} strokeWidth={2} />;
    case 'database':
      return <Database className={cls} style={style} strokeWidth={2} />;
    case 'file-text':
      return <FileText className={cls} style={style} strokeWidth={2} />;
    case 'bar-chart':
      return <BarChart3 className={cls} style={style} strokeWidth={2} />;
    case 'file-check':
      return <FileCheck2 className={cls} style={style} strokeWidth={2} />;
    case 'building':
      return <Building2 className={cls} style={style} strokeWidth={2} />;
    case 'clipboard-list':
      return <ClipboardList className={cls} style={style} strokeWidth={2} />;
    case 'check-circle':
      return <CheckCircle2 className={cls} style={style} strokeWidth={2} />;
    case 'file-search':
      return <FileSearch className={cls} style={style} strokeWidth={2} />;
    case 'grid':
      return <Grid3X3 className={cls} style={style} strokeWidth={2} />;
    case 'alert-triangle':
      return <AlertTriangle className={cls} style={style} strokeWidth={2} />;
    case 'list-checks':
      return <ListChecks className={cls} style={style} strokeWidth={2} />;
    case 'network':
      return <Network className={cls} style={style} strokeWidth={2} />;
    case 'book-open':
      return <BookOpen className={cls} style={style} strokeWidth={2} />;
    case 'gauge':
      return <Gauge className={cls} style={style} strokeWidth={2} />;
    case 'brain':
      return <Brain className={cls} style={style} strokeWidth={2} />;
    case 'timer':
      return <Timer className={cls} style={style} strokeWidth={2} />;
    case 'sliders':
      return <SlidersHorizontal className={cls} style={style} strokeWidth={2} />;
    case 'scale':
      return <Scale className={cls} style={style} strokeWidth={2} />;
    case 'pie-chart':
      return <PieChartIcon className={cls} style={style} strokeWidth={2} />;
    case 'calculator':
      return <Calculator className={cls} style={style} strokeWidth={2} />;
    case 'folder-git':
      return <FolderGit2 className={cls} style={style} strokeWidth={2} />;
    case 'user-check':
      return <UserCheck className={cls} style={style} strokeWidth={2} />;
    case 'play-circle':
      return <PlayCircle className={cls} style={style} strokeWidth={2} />;
  }
}

function FeatureHeaderIcon({
  slide,
  fallbackOrbitIcon,
  themeVars,
  isDark,
}: {
  slide: SoftwareFeatureSlide;
  fallbackOrbitIcon: OrbitIconKind;
  themeVars: ThemeVars;
  isDark: boolean;
}) {
  const iconKind = slide.visualPayload.orbit?.iconType ?? fallbackOrbitIcon;

  if (slide.visualPayload.orbit) {
    return (
      <span
        className="relative inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border"
        style={{
          backgroundColor: themeVars.accentSoft,
          borderColor: themeVars.accentSoftBorder,
          color: themeVars.accent,
          boxShadow: `0 0 10px ${hexWithAlpha(themeVars.accent, isDark ? 0.32 : 0.18)}`,
        }}
      >
        <span
          className="eaudit-comet-orbit pointer-events-none absolute inset-[-2px] rounded-full border border-transparent"
          style={{
            borderTopColor: themeVars.accent,
            borderRightColor: hexWithAlpha(themeVars.accent, 0.38),
          }}
        />
        <OrbitIcon iconType={iconKind} className="h-3 w-3" style={{ color: themeVars.accent }} />
      </span>
    );
  }

  return (
    <span
      className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border"
      style={{
        backgroundColor: themeVars.accentSoft,
        borderColor: themeVars.accentSoftBorder,
        color: themeVars.accent,
      }}
    >
      <Activity className="h-3 w-3" />
    </span>
  );
}

function getMatrixToneClass(tone: 'critical' | 'warn' | 'good' | 'info' | 'neutral'): string {
  switch (tone) {
    case 'critical':
      return 'bg-[#dc2626] text-white border border-red-400/30';
    case 'warn':
      return 'bg-[#d97706] text-white border border-amber-400/30';
    case 'good':
      return 'bg-[#16a34a] text-white border border-emerald-400/30';
    case 'info':
      return 'bg-[#0284c7] text-white border border-sky-400/30';
    case 'neutral':
    default:
      return 'bg-[#262626] text-[#a8a8a8] border border-[#3a3a3a]';
  }
}

function getKpiAccentClass(
  accent: 'pink' | 'emerald' | 'sky' | 'amber' | undefined,
  isDark: boolean
): string {
  switch (accent) {
    case 'emerald':
      return isDark ? 'text-emerald-400' : 'text-emerald-700';
    case 'sky':
      return isDark ? 'text-sky-400' : 'text-sky-700';
    case 'amber':
      return isDark ? 'text-amber-400' : 'text-amber-700';
    case 'pink':
    default:
      return 'text-[#ec4899]';
  }
}

function getGuideLabelClass(cls: string, isDark: boolean): string {
  if (isDark) return cls;
  if (cls.includes('emerald')) return 'text-emerald-700';
  if (cls.includes('sky')) return 'text-sky-700';
  if (cls.includes('amber')) return 'text-amber-700';
  if (cls.includes('rose')) return 'text-rose-700';
  return cls;
}

interface DynamicFeatureOrbitVisualProps {
  orbit: NonNullable<SoftwareFeatureSlide['visualPayload']['orbit']>;
  paused: boolean;
  onTogglePause: () => void;
  canJumpToFeatureSlides: boolean;
  totalSlides: number;
  onJumpToSlide: (slideIndex: number) => void;
  themeVars: ThemeVars;
  isDark: boolean;
}

function DynamicFeatureOrbitVisual({
  orbit,
  paused,
  onTogglePause,
  canJumpToFeatureSlides,
  totalSlides,
  onJumpToSlide,
  themeVars,
  isDark,
}: DynamicFeatureOrbitVisualProps) {
  const gradUid = useId().replace(/:/g, '');
  const eqGradId = `eauditOrbitEq-${gradUid}`;
  const leftSat = orbit.satelliteIcons?.[0];
  const rightSat = orbit.satelliteIcons?.[1];

  const toneAlphaFactor =
    orbit.accentTone === 'pink' || orbit.accentTone === 'crimson'
      ? 1
      : orbit.accentTone === 'violet' || orbit.accentTone === 'emerald'
        ? 0.92
        : 0.85;

  const stageBackground = isDark
    ? `radial-gradient(circle at 50% 44%, ${themeVars.surface} 0%, ${themeVars.subsurface} 60%, ${themeVars.bg} 100%)`
    : `radial-gradient(circle at 50% 44%, ${themeVars.surface} 0%, ${themeVars.subsurface} 66%, ${themeVars.subsurfaceMuted} 100%)`;

  const medallionBg = isDark
    ? `radial-gradient(circle at 50% 34%, ${themeVars.surface} 0%, ${themeVars.subsurfaceMuted} 74%, ${themeVars.bg} 100%)`
    : `radial-gradient(circle at 50% 30%, ${themeVars.accentBtnBg} 0%, ${themeVars.accentBtnHover} 88%)`;

  const medallionShadow = isDark
    ? `0 0 28px ${hexWithAlpha(themeVars.accent, 0.34 * toneAlphaFactor)}, inset 0 0 22px ${hexWithAlpha(themeVars.accent, 0.18)}`
    : `0 0 0 2px ${themeVars.accentSoftBorder}, 0 12px 26px ${hexWithAlpha(themeVars.accent, 0.28)}`;

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border p-5 shadow-inner ${
        paused ? 'eaudit-orbit-paused' : ''
      }`}
      style={{
        background: stageBackground,
        borderColor: themeVars.border,
        color: themeVars.text,
      }}
    >
      {/* Subtle Theme-Harmonized Atmospheric Specks */}
      {STARFIELD_POINTS.map((pt, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="pointer-events-none absolute rounded-full"
          style={{
            left: pt.left,
            top: pt.top,
            width: `${pt.size}px`,
            height: `${pt.size}px`,
            backgroundColor: i % 2 === 0 ? themeVars.accent : themeVars.textSubtle,
            opacity: isDark ? pt.opacity : pt.opacity * 0.65,
          }}
        />
      ))}

      {/* Top Kicker & Headline */}
      <div className="relative z-10 flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <p
            className="font-mono text-[10px] font-bold tracking-wider uppercase"
            style={{ color: themeVars.accent }}
          >
            {orbit.sectionKicker}
          </p>
          <p
            className="text-sm font-bold leading-snug sm:text-base"
            style={{ color: themeVars.text }}
          >
            {orbit.headline}
          </p>
        </div>
        <span
          className="shrink-0 rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold tabular-nums"
          style={{
            backgroundColor: paused ? themeVars.subsurfaceMuted : themeVars.accentSoft,
            borderColor: paused ? themeVars.borderStrong : themeVars.accentSoftBorder,
            color: paused ? themeVars.textMuted : themeVars.accent,
          }}
        >
          {paused ? 'PAUSE' : 'ACTIF'}
        </span>
      </div>

      {/* Theme-Compatible Multi-Icon Orbital Stage */}
      <div className="relative mx-auto my-3 flex h-60 w-full items-center justify-center sm:h-64">
        {/* Sweeping Equatorial Orbit Curve tinted with Active Theme Accent */}
        <svg
          aria-hidden="true"
          viewBox="0 0 420 140"
          className="pointer-events-none absolute inset-x-0 bottom-4 h-32 w-full opacity-85"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id={eqGradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={hexWithAlpha(themeVars.accent, 0.1)} />
              <stop offset="30%" stopColor={hexWithAlpha(themeVars.accent, 0.7)} />
              <stop offset="50%" stopColor={themeVars.accent} />
              <stop offset="70%" stopColor={hexWithAlpha(themeVars.accent, 0.7)} />
              <stop offset="100%" stopColor={hexWithAlpha(themeVars.accent, 0.1)} />
            </linearGradient>
          </defs>
          <ellipse
            cx="210"
            cy="72"
            rx="225"
            ry="44"
            fill="none"
            stroke={`url(#${eqGradId})`}
            strokeWidth="1.6"
          />
        </svg>

        {/* Left Satellite Orb with Animated Feature Icon */}
        <div
          aria-hidden="true"
          className="eaudit-float-soft pointer-events-none absolute left-2 top-1/2 flex h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border sm:left-6 sm:h-16 sm:w-16"
          style={{
            background: `radial-gradient(circle at 38% 35%, ${hexWithAlpha(
              themeVars.accent,
              isDark ? 0.24 : 0.15
            )}, ${themeVars.surface} 80%)`,
            borderColor: themeVars.accentSoftBorder,
            boxShadow: `0 0 18px ${hexWithAlpha(themeVars.accent, isDark ? 0.25 : 0.16)}`,
          }}
        >
          <span
            className="eaudit-comet-orbit-reverse pointer-events-none absolute -inset-1 rounded-full border border-transparent"
            style={{
              borderTopColor: themeVars.accent,
              borderLeftColor: hexWithAlpha(themeVars.accent, 0.32),
            }}
          />
          {leftSat && (
            <OrbitIcon
              iconType={leftSat}
              className="h-5 w-5 sm:h-6 sm:w-6"
              style={{
                color: isDark ? themeVars.text : themeVars.accent,
                filter: `drop-shadow(0 0 6px ${hexWithAlpha(themeVars.accent, isDark ? 0.55 : 0.25)})`,
              }}
            />
          )}
        </div>

        {/* Right Satellite Orb with Animated Feature Icon */}
        <div
          aria-hidden="true"
          className="eaudit-float-soft pointer-events-none absolute right-6 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border sm:right-12 sm:h-14 sm:w-14"
          style={{
            background: `radial-gradient(circle at 60% 35%, ${hexWithAlpha(
              themeVars.accentHover,
              isDark ? 0.22 : 0.13
            )}, ${themeVars.surface} 80%)`,
            borderColor: themeVars.borderStrong,
            boxShadow: `0 0 16px ${hexWithAlpha(themeVars.accent, isDark ? 0.2 : 0.12)}`,
            animationDelay: '1.2s',
          }}
        >
          <span
            className="eaudit-comet-orbit pointer-events-none absolute -inset-1 rounded-full border border-transparent"
            style={{
              borderBottomColor: themeVars.accent,
              borderRightColor: hexWithAlpha(themeVars.accent, 0.32),
            }}
          />
          {rightSat && (
            <OrbitIcon
              iconType={rightSat}
              className="h-4 w-4 sm:h-5 sm:w-5"
              style={{
                color: isDark ? themeVars.textSecondary : themeVars.accentHover,
                filter: `drop-shadow(0 0 5px ${hexWithAlpha(themeVars.accent, isDark ? 0.45 : 0.2)})`,
              }}
            />
          )}
        </div>

        {/* Ambient Center Halo Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-52 w-52 rounded-full"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${hexWithAlpha(
              themeVars.accent,
              isDark ? 0.24 : 0.15
            )}, ${hexWithAlpha(themeVars.accent, 0.05)} 54%, transparent 74%)`,
          }}
        />

        {/* Outer Rotating Segmented Ring + Glowing Tracer Dot */}
        <div
          aria-hidden="true"
          className="eaudit-comet-orbit pointer-events-none absolute flex h-52 w-52 items-center justify-center sm:h-56 sm:w-56"
        >
          <svg viewBox="0 0 220 220" className="h-full w-full">
            <circle
              cx="110"
              cy="110"
              r="102"
              fill="none"
              stroke={hexWithAlpha(themeVars.accent, isDark ? 0.68 : 0.55)}
              strokeWidth="1.6"
              strokeDasharray="240 90 120 190"
              strokeLinecap="round"
            />
          </svg>
          <span
            className="absolute top-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full"
            style={{
              backgroundColor: themeVars.accent,
              boxShadow: `0 0 10px ${hexWithAlpha(themeVars.accent, 0.85)}`,
            }}
          />
        </div>

        {/* Counter-Rotating Hairline Accent Ring */}
        <div
          aria-hidden="true"
          className="eaudit-comet-orbit-reverse pointer-events-none absolute h-44 w-44 rounded-full border sm:h-48 sm:w-48"
          style={{
            borderColor: hexWithAlpha(themeVars.borderStrong, 0.72),
            borderBottomColor: themeVars.accent,
            borderTopColor: hexWithAlpha(themeVars.accent, 0.35),
          }}
        />

        {/* Main Circular Medallion + Theme-Adapted Icon */}
        <div
          className="eaudit-float-soft relative z-10 flex h-36 w-36 flex-col items-center justify-center rounded-full border-[4px] text-center sm:h-40 sm:w-40"
          style={{
            background: medallionBg,
            borderColor: isDark ? themeVars.accent : themeVars.surface,
            boxShadow: medallionShadow,
          }}
        >
          <OrbitIcon
            iconType={orbit.iconType}
            className="h-11 w-11"
            style={{
              color: isDark ? themeVars.text : themeVars.accentBtnText,
              filter: isDark
                ? `drop-shadow(0 0 10px ${hexWithAlpha(themeVars.accent, 0.65)})`
                : 'drop-shadow(0 0 8px rgba(255, 255, 255, 0.4))',
            }}
          />
          <span
            className="mt-1.5 font-mono text-xs font-bold tracking-tight tabular-nums"
            style={{ color: isDark ? themeVars.text : themeVars.accentBtnText }}
          >
            {orbit.centerLabel}
          </span>
          <span
            className="px-2 text-[10px] font-medium leading-tight"
            style={{
              color: isDark ? themeVars.accent : 'rgba(255, 255, 255, 0.88)',
            }}
          >
            {orbit.centerSub}
          </span>
        </div>

        {/* Play / Pause Button on Right Edge */}
        <button
          type="button"
          onClick={onTogglePause}
          aria-label={paused ? 'Relancer l’animation de l’icône' : 'Mettre en pause l’animation'}
          title={paused ? 'Relancer l’animation' : 'Mettre en pause l’animation'}
          className="absolute right-0 top-1/2 z-20 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border shadow-lg transition-colors hover:border-[#ec4899] cursor-pointer"
          style={{
            backgroundColor: themeVars.surface,
            borderColor: themeVars.borderStrong,
            color: themeVars.accent,
          }}
        >
          {paused ? (
            <Play className="h-4 w-4 translate-x-0.5 fill-current" />
          ) : (
            <Pause className="h-4 w-4 fill-current" />
          )}
        </button>
      </div>

      {/* 3 Interactive Feature Nodes below the Orbit */}
      <div className="relative z-10 grid grid-cols-1 gap-2 sm:grid-cols-3">
        {orbit.ringItems.map((node, idx) => {
          const targetSlide = idx + 1;
          const clickable = canJumpToFeatureSlides && targetSlide < totalSlides;
          const cardBg = isDark ? 'rgba(255, 255, 255, 0.04)' : themeVars.surface;
          if (clickable) {
            return (
              <button
                key={node.code}
                type="button"
                onClick={() => onJumpToSlide(targetSlide)}
                className="group rounded-lg border px-3 py-2 text-left transition-colors hover:border-[#ec4899] cursor-pointer"
                style={{
                  backgroundColor: cardBg,
                  borderColor: themeVars.border,
                }}
              >
                <p
                  className="font-mono text-[10px] font-bold"
                  style={{ color: themeVars.accent }}
                >
                  {node.code} →
                </p>
                <p className="text-xs font-semibold" style={{ color: themeVars.text }}>
                  {node.label}
                </p>
                <p
                  className="mt-0.5 text-[11px] leading-snug"
                  style={{ color: themeVars.textSecondary }}
                >
                  {node.detail}
                </p>
              </button>
            );
          }

          return (
            <div
              key={node.code}
              className="rounded-lg border px-3 py-2"
              style={{
                backgroundColor: cardBg,
                borderColor: themeVars.border,
              }}
            >
              <p className="font-mono text-[10px] font-bold" style={{ color: themeVars.accent }}>
                {node.code}
              </p>
              <p className="text-xs font-semibold" style={{ color: themeVars.text }}>
                {node.label}
              </p>
              <p
                className="mt-0.5 text-[11px] leading-snug"
                style={{ color: themeVars.textSecondary }}
              >
                {node.detail}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function SoftwareFeaturesModal({
  isOpen,
  onClose,
  software,
  initialSlideIndex = 0,
  onSelectSoftware,
  onOpenLightbox,
  onOpenAtelier,
}: SoftwareFeaturesModalProps) {
  const { polarity, themeDef } = useTheme();
  const isDark = polarity === 'dark';
  const themeVars = themeDef.vars;
  const nav = useAppNavigation();
  const {
    isFullscreen,
    toggleFullscreenManual,
    applyAutoFullscreenForView,
    registerFullscreenHost,
    setSettingsModalOpen,
  } = useScreenRecorder();

  const showcase = getSoftwareFeatureShowcase(software.id);
  const slides = showcase.slides;

  const [stepIdx, setStepIdx] = useState(initialSlideIndex);
  const [menuOpen, setMenuOpen] = useState(false);
  const [softwareMenuOpen, setSoftwareMenuOpen] = useState(false);
  const [orbitPaused, setOrbitPaused] = useState(false);

  const hostRef = useRef<HTMLDivElement | null>(null);
  const rightScrollRef = useRef<HTMLDivElement | null>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      setStepIdx(Math.max(0, Math.min(slides.length - 1, initialSlideIndex)));
      applyAutoFullscreenForView();
      if (hostRef.current) {
        registerFullscreenHost(hostRef.current);
      }
      return () => {
        registerFullscreenHost(null);
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      registerFullscreenHost(null);
      setMenuOpen(false);
      setSoftwareMenuOpen(false);
    }
    return undefined;
  }, [isOpen, initialSlideIndex, slides.length, applyAutoFullscreenForView, registerFullscreenHost]);

  useEffect(() => {
    setStepIdx(0);
    setMenuOpen(false);
    setSoftwareMenuOpen(false);
    setOrbitPaused(false);
  }, [software.id]);

  useEffect(() => {
    if (rightScrollRef.current) {
      rightScrollRef.current.scrollTop = 0;
    }
  }, [stepIdx]);

  const safeStep = Math.max(0, Math.min(slides.length - 1, stepIdx));
  const currentSlide: SoftwareFeatureSlide | undefined = slides[safeStep];
  const fallbackOrbitIcon: OrbitIconKind =
    slides[0]?.visualPayload.orbit?.iconType ?? 'shield';

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (menuOpen) {
          setMenuOpen(false);
        } else if (softwareMenuOpen) {
          setSoftwareMenuOpen(false);
        } else {
          onClose();
        }
      } else if (e.key === 'ArrowRight' && safeStep < slides.length - 1) {
        e.preventDefault();
        setStepIdx(safeStep + 1);
      } else if (e.key === 'ArrowLeft' && safeStep > 0) {
        e.preventDefault();
        setStepIdx(safeStep - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, safeStep, slides.length, menuOpen, softwareMenuOpen, onClose]);

  if (!isOpen || !currentSlide) return null;

  const handleToggleFullscreen = () => {
    if (hostRef.current) {
      registerFullscreenHost(hostRef.current);
    }
    toggleFullscreenManual();
  };

  const renderLeftVisual = (slide: SoftwareFeatureSlide) => {
    const payload = slide.visualPayload;
    if (payload.orbit) {
      return (
        <DynamicFeatureOrbitVisual
          orbit={payload.orbit}
          paused={orbitPaused}
          onTogglePause={() => setOrbitPaused((prev) => !prev)}
          canJumpToFeatureSlides={slide.visualType === 'kpi-grid'}
          totalSlides={slides.length}
          onJumpToSlide={(idx) => setStepIdx(idx)}
          themeVars={themeVars}
          isDark={isDark}
        />
      );
    }
    return null;
  };

  const renderExecutiveVisuals = (slide: SoftwareFeatureSlide) => {
    const payload = slide.visualPayload;

    if (slide.visualType === 'kpi-grid' && payload.kpis) {
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {payload.kpis.map((item) => (
              <div
                key={item.label}
                className={`rounded-xl border p-3.5 ${
                  isDark ? 'border-[#2c2c2c] bg-[#141414]/80' : 'border-slate-200 bg-white'
                }`}
              >
                <p className="text-[11px] font-medium text-[#a8a8a8]">{item.label}</p>
                <p
                  className={`mt-1 text-xl font-bold tracking-tight tabular-nums ${getKpiAccentClass(
                    item.accent,
                    isDark
                  )}`}
                >
                  {item.value}
                </p>
                <p className="mt-0.5 text-[11px] text-[#a8a8a8]">{item.sublabel}</p>
              </div>
            ))}
          </div>

          <div
            className={`rounded-xl border p-3.5 space-y-2 ${
              isDark ? 'border-[#2c2c2c] bg-[#141414]/80' : 'border-slate-200 bg-white'
            }`}
          >
            <p className="font-mono text-[10px] font-bold tracking-wider text-[#ec4899] uppercase">
              POSITIONNEMENT DANS LA SUITE E-AUDIT
            </p>
            <p className="text-xs leading-relaxed text-[#d4d4d4]">{software.objet}</p>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#2c2c2c] pt-2 text-[11px]">
              <span className="font-mono text-[#a8a8a8]">{software.menuDemarrerLabel}</span>
              <span
                className={`font-semibold ${isDark ? 'text-emerald-400' : 'text-emerald-700'}`}
              >
                {software.normes}
              </span>
            </div>
          </div>
        </div>
      );
    }

    if (slide.visualType === 'donut-breakdown' && payload.donut) {
      const donut = payload.donut;
      const total = donut.segments.reduce((acc, s) => acc + s.value, 0);
      return (
        <div
          className={`rounded-xl border p-4 space-y-3 ${
            isDark ? 'border-[#2c2c2c] bg-[#141414]/80' : 'border-slate-200 bg-white'
          }`}
        >
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <p className="text-xs font-bold text-[#f5f5f5]">{donut.title}</p>
              <p className="text-[11px] text-[#a8a8a8]">{donut.subtitle}</p>
            </div>
            <span className="font-mono text-[10px] text-[#a8a8a8]">{donut.rightSummary}</span>
          </div>

          <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-12">
            <div className="relative h-40 sm:col-span-5">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={donut.segments}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={60}
                    paddingAngle={2}
                    stroke={isDark ? '#141414' : '#ffffff'}
                    strokeWidth={2}
                  >
                    {donut.segments.map((seg) => (
                      <Cell key={seg.name} fill={seg.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: isDark ? '#1e1e1e' : '#ffffff',
                      borderColor: isDark ? '#2c2c2c' : '#e2e8f0',
                      borderRadius: '0.5rem',
                      fontSize: '11px',
                      color: isDark ? '#f5f5f5' : '#0f172a',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-sm font-bold text-[#f5f5f5] tabular-nums">
                  {donut.centerValue}
                </span>
                <span className="text-[9px] text-[#a8a8a8]">{donut.centerCaption}</span>
              </div>
            </div>

            <div className="space-y-1.5 sm:col-span-7">
              {donut.segments.map((seg) => {
                const pct = total > 0 ? Math.round((seg.value / total) * 100) : 0;
                return (
                  <div
                    key={seg.name}
                    className={`flex items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 text-[11px] ${
                      isDark
                        ? 'border-[#2c2c2c] bg-[#1e1e1e]'
                        : 'border-slate-200 bg-slate-50'
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <span
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: seg.color }}
                      />
                      <span className="truncate font-medium text-[#d4d4d4]">{seg.name}</span>
                    </span>
                    <span className="font-mono text-[10px] font-bold text-[#f5f5f5] tabular-nums shrink-0">
                      {seg.value} ({seg.detail || `${pct}%`})
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      );
    }

    if (slide.visualType === 'matrix-preview' && payload.matrix) {
      const matrix = payload.matrix;
      return (
        <div
          className={`rounded-xl border p-4 space-y-2.5 ${
            isDark ? 'border-[#2c2c2c] bg-[#141414]/80' : 'border-slate-200 bg-white'
          }`}
        >
          <div>
            <p className="text-xs font-bold text-[#f5f5f5]">{matrix.title}</p>
            <p className="text-[11px] text-[#a8a8a8]">{matrix.subtitle}</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[11px]">
              <thead>
                <tr
                  className="border-b text-left text-[10px] text-[#a8a8a8]"
                  style={{ borderColor: themeVars.border }}
                >
                  <th className="py-1.5 pr-2 font-medium">Axe / Entité</th>
                  {matrix.columns.map((col) => (
                    <th key={col} className="px-1 py-1.5 text-center font-medium">
                      {col}
                    </th>
                  ))}
                  <th className="py-1.5 pl-2 text-right font-medium">Statut</th>
                </tr>
              </thead>
              <tbody>
                {matrix.rows.map((row, rowIdx) => (
                  <tr
                    key={row.label}
                    className={rowIdx > 0 ? 'border-t' : ''}
                    style={rowIdx > 0 ? { borderColor: themeVars.border } : undefined}
                  >
                    <td className="py-2 pr-2 font-semibold text-[#f5f5f5] whitespace-nowrap">
                      {row.label}
                    </td>
                    {row.cells.map((cell, idx) => (
                      <td key={idx} className="px-1 py-1.5">
                        <div
                          className={`rounded-md px-1.5 py-1 text-center text-[10px] font-bold tabular-nums whitespace-nowrap ${getMatrixToneClass(
                            cell.tone
                          )}`}
                        >
                          {cell.text}
                        </div>
                      </td>
                    ))}
                    <td className="py-2 pl-2 text-right font-mono text-[10px] font-bold text-[#d4d4d4] tabular-nums whitespace-nowrap">
                      {row.total}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    }

    if (slide.visualType === 'workflow-steps' && payload.workflow) {
      const wf = payload.workflow;
      return (
        <div
          className={`rounded-xl border p-4 space-y-2.5 ${
            isDark ? 'border-[#2c2c2c] bg-[#141414]/80' : 'border-slate-200 bg-white'
          }`}
        >
          <div>
            <p className="text-xs font-bold text-[#f5f5f5]">{wf.title}</p>
            <p className="text-[11px] text-[#a8a8a8]">{wf.subtitle}</p>
          </div>

          <div className="rounded-lg border border-[#2c2c2c] bg-[#0d0d0d] px-3 py-1.5 font-mono text-[10px] text-emerald-400">
            {wf.commandExample}
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {wf.steps.map((st) => (
              <div
                key={st.step}
                className={`flex items-start gap-2.5 rounded-lg border p-2.5 ${
                  isDark ? 'border-[#2c2c2c] bg-[#1e1e1e]' : 'border-slate-200 bg-slate-50'
                }`}
              >
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded bg-[#ec4899]/15 font-mono text-[10px] font-bold text-[#ec4899] tabular-nums">
                  {st.step}
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-[#f5f5f5]">{st.title}</p>
                  <p className="mt-0.5 text-[10px] leading-snug text-[#a8a8a8]">{st.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (slide.visualType === 'deliverable-preview' && payload.deliverable) {
      const deliv = payload.deliverable;
      return (
        <div
          className={`rounded-xl border p-4 space-y-2.5 ${
            isDark ? 'border-[#2c2c2c] bg-[#141414]/80' : 'border-slate-200 bg-white'
          }`}
        >
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <p className="text-xs font-bold text-[#f5f5f5]">{deliv.title}</p>
              <p className="text-[11px] text-[#a8a8a8]">{deliv.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  title: `${software.name} — Exemple de livrable`,
                  subtitle: software.normes,
                  imagePath: software.sampleImage,
                  caption: deliv.caption,
                  commandUsed: deliv.commandUsed,
                })
              }
              className="inline-flex items-center gap-1 rounded-lg border border-[#2c2c2c] bg-[#1e1e1e] px-2.5 py-1 text-[10px] font-semibold text-[#ec4899] hover:border-[#ec4899] cursor-pointer whitespace-nowrap shrink-0"
            >
              <Maximize2 className="h-3 w-3" />
              <span>Agrandir</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() =>
              onOpenLightbox({
                title: `${software.name} — Exemple de livrable`,
                subtitle: software.normes,
                imagePath: software.sampleImage,
                caption: deliv.caption,
                commandUsed: deliv.commandUsed,
              })
            }
            className="block w-full overflow-hidden rounded-lg border border-[#2c2c2c] bg-white cursor-pointer"
          >
            <img
              src={software.sampleImage}
              alt={`Livrable réel ${software.name}`}
              referrerPolicy="no-referrer"
              className="max-h-44 w-full object-contain object-top"
            />
          </button>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[10px]">
            <span className="font-mono text-[#a8a8a8]">{deliv.formats.join(' · ')}</span>
            <div className="flex flex-wrap items-center gap-2">
              {software.id === 'e-cia-exam' && nav && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    if (slide.id === 'ci-mes-notes') {
                      nav.goToNotes();
                    } else {
                      nav.goToDashboardCia();
                    }
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#ec4899]/50 bg-[#ec4899]/15 px-2.5 py-1 text-[10px] font-bold text-[#ec4899] hover:bg-[#ec4899]/25 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <BarChart3 className="h-3 w-3" />
                  <span>
                    {slide.id === 'ci-mes-notes' ? 'Ouvrir Mes Notes' : 'Ouvrir Dashboard CIA'}
                  </span>
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenAtelier();
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#ec4899] px-2.5 py-1 text-[10px] font-bold text-white hover:bg-[#db2777] cursor-pointer whitespace-nowrap shrink-0"
              >
                <Terminal className="h-3 w-3" />
                <span>Tester dans l’Atelier</span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    return null;
  };

  const getCiaDirectAction = (slideId: string): { label: string; run: () => void } | null => {
    if (software.id !== 'e-cia-exam' || !nav) return null;
    switch (slideId) {
      case 'ci-overview':
      case 'ci-cours-qcm':
        return {
          label: 'Ouvrir Cours & QCM FR',
          run: () => nav.goToExamenCia('statique', true, 'cours-qcm'),
        };
      case 'ci-modelisations-3d':
        return {
          label: 'Voir Modélisations 3D',
          run: () => nav.goToExamenCia('statique', true, 'cours-qcm'),
        };
      case 'ci-elearning-audio':
        return {
          label: 'Ouvrir Audio E-learning',
          run: () => nav.goToExamenCia('statique', true, 'cours-qcm'),
        };
      case 'ci-mode-dynamique-n8n':
        return {
          label: 'Ouvrir Mode Dynamique n8n',
          run: () => nav.goToExamenCia('dynamique', true),
        };
      case 'ci-video-login':
        return {
          label: 'Ouvrir Vidéos (Page Login)',
          run: () => nav.goToExamenCia('statique', true, 'video-login'),
        };
      case 'ci-mindmaps':
        return {
          label: 'Ouvrir Mind Maps (A–D)',
          run: () => nav.goToExamenCia('statique', true, 'mind-maps'),
        };
      case 'ci-diagnostic-30q':
        return {
          label: 'Lancer Diagnostic (30 Q)',
          run: () => nav.goToExamenCia('statique', true, 'diagnostic-quiz'),
        };
      case 'ci-smart-quiz':
        return {
          label: 'Ouvrir Smart Quiz Builder',
          run: () => nav.goToExamenCia('statique', true, 'diagnostic-quiz'),
        };
      case 'ci-readyscore':
        return {
          label: 'Voir mon ReadySCORE /750',
          run: () => nav.goToDashboardCia(),
        };
      case 'ci-ai-tutor':
        return {
          label: 'Tester Tuteur IA (Quiz)',
          run: () => nav.goToExamenCia('statique', true, 'diagnostic-quiz'),
        };
      case 'ci-flashcards-sm2':
        return {
          label: 'Ouvrir Flashcards SM-2',
          run: () => nav.goToExamenCia('statique', true, 'flashcards'),
        };
      case 'ci-error-vault':
        return {
          label: 'Ouvrir Carnet d’erreurs',
          run: () => nav.goToExamenCia('statique', true, 'vault-planner'),
        };
      case 'ci-study-planner':
        return {
          label: 'Ouvrir Study Planner',
          run: () => nav.goToExamenCia('statique', true, 'vault-planner'),
        };
      case 'ci-examen-blanc':
        return {
          label: 'Lancer Examen Blanc (125 Q)',
          run: () => nav.goToExamenBlancCia(true),
        };
      case 'ci-pre-submission':
        return {
          label: 'Voir Simulateur & Pré-revue',
          run: () => nav.goToExamenBlancCia(true),
        };
      case 'ci-dashboard-cia':
      case 'ci-toolbox-chrono':
        return {
          label:
            slideId === 'ci-toolbox-chrono'
              ? 'Ouvrir Toolbox & Chrono CIA'
              : 'Ouvrir Dashboard CIA',
          run: () => nav.goToDashboardCia(),
        };
      case 'ci-switch-settings':
        return {
          label: 'Ouvrir Paramètres Switchs',
          run: () => setSettingsModalOpen(true),
        };
      case 'ci-mes-notes':
        return {
          label: 'Ouvrir Mes Notes',
          run: () => nav.goToNotes(),
        };
      default:
        return null;
    }
  };

  const ciaDirectAction = getCiaDirectAction(currentSlide.id);

  return (
    <div
      ref={hostRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Fonctionnalités et avantages — ${software.name}`}
      className={`fixed inset-0 z-[70] flex h-dvh w-screen max-w-full flex-col overflow-hidden bg-[#141414] text-[#f5f5f5] ${
        !isDark ? 'theme-light-overlay' : ''
      }`}
    >
      {/* Top Header Bar */}
      <header className="flex w-full min-w-0 shrink-0 flex-wrap items-center justify-between gap-2.5 border-b border-[#2c2c2c] bg-[#141414] px-3 py-2.5 sm:px-6">
        <div className="flex items-center gap-3 min-w-0">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[#2c2c2c] bg-[#262626] font-mono text-xs font-bold text-[#f5f5f5]">
            {showcase.monogram}
          </div>
          <div className="min-w-0">
            <h2 className="truncate text-sm font-bold text-[#f5f5f5] sm:text-base">
              Fonctionnalités · {software.name}
            </h2>
            <p className="truncate text-[11px] text-[#a8a8a8]">{showcase.subheadline}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0 max-w-full">
          {/* Global Navigation Menu */}
          <PageNavigationTabs
            variant="overlay"
            compact
            alignMenu="right"
            onNavigate={onClose}
            tabs={[
              {
                id: `software-features:${software.id}`,
                label: `Features · ${software.shortName}`,
                icon: <Layers className="h-3 w-3" />,
                active: true,
              },
            ]}
          />

          {/* Switch between suite softwares */}
          {onSelectSoftware && (
            <div className="relative">
              <button
                type="button"
                aria-expanded={softwareMenuOpen}
                onClick={() => {
                  setSoftwareMenuOpen((prev) => !prev);
                  setMenuOpen(false);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#2c2c2c] bg-[#1e1e1e] px-3 py-1.5 text-xs font-semibold text-[#f5f5f5] transition-colors hover:border-[#ec4899] cursor-pointer whitespace-nowrap"
              >
                <span>Logiciel : {software.shortName}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 opacity-70 transition-transform ${
                    softwareMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {softwareMenuOpen && (
                <div className="absolute right-0 top-full z-40 mt-1.5 w-72 max-h-[70vh] overflow-y-auto rounded-xl border border-[#2c2c2c] bg-[#1e1e1e] p-1.5 shadow-2xl">
                  <p className="px-2.5 py-1.5 text-[10px] font-bold tracking-wider text-[#a8a8a8] uppercase">
                    Changer de logiciel ({SUITE_SOFTWARES.length})
                  </p>
                  <div className="space-y-0.5">
                    {SUITE_SOFTWARES.map((item) => {
                      const active = item.id === software.id;
                      const itemShowcase = getSoftwareFeatureShowcase(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            onSelectSoftware(item.id);
                            setSoftwareMenuOpen(false);
                          }}
                          className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#ec4899]/15 font-bold text-[#ec4899]'
                              : 'text-[#d4d4d4] hover:bg-[#262626] hover:text-white'
                          }`}
                        >
                          <span className="font-mono text-[10px] opacity-80">
                            {itemShowcase.monogram}
                          </span>
                          <span className="truncate">{item.shortName}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Sliding Feature Selector Menu */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={menuOpen}
              onClick={() => {
                setMenuOpen((prev) => !prev);
                setSoftwareMenuOpen(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#2c2c2c] bg-[#1e1e1e] px-3 py-1.5 text-xs font-semibold text-[#f5f5f5] transition-colors hover:border-[#ec4899] cursor-pointer whitespace-nowrap"
            >
              <Layers className="h-3.5 w-3.5 text-[#ec4899]" />
              <span className="tabular-nums">
                Menu fonctionnalités ({safeStep + 1}/{slides.length})
              </span>
              <ChevronDown
                className={`h-3.5 w-3.5 opacity-70 transition-transform ${
                  menuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {menuOpen && (
              <div className="absolute right-0 top-full z-40 mt-1.5 w-80 sm:w-96 max-h-[70vh] overflow-y-auto rounded-xl border border-[#2c2c2c] bg-[#1e1e1e] p-1.5 shadow-2xl">
                <p className="px-2.5 py-1.5 text-[10px] font-bold tracking-wider text-[#a8a8a8] uppercase">
                  Fonctionnalités · {software.shortName} ({slides.length})
                </p>
                <div className="space-y-0.5">
                  {slides.map((s, idx) => {
                    const active = idx === safeStep;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => {
                          setStepIdx(idx);
                          setMenuOpen(false);
                        }}
                        className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#ec4899]/15 font-bold text-[#ec4899]'
                            : 'text-[#d4d4d4] hover:bg-[#262626] hover:text-white'
                        }`}
                      >
                        <span className="font-mono text-[10px] opacity-75 tabular-nums">
                          #{idx + 1}
                        </span>
                        <span className="truncate">{s.stepTitle}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleToggleFullscreen}
            aria-pressed={isFullscreen}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#2c2c2c] bg-[#1e1e1e] px-3 py-1.5 text-xs font-semibold text-[#f5f5f5] transition-colors hover:border-[#ec4899] cursor-pointer whitespace-nowrap"
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5 text-[#ec4899]" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5 text-[#ec4899]" />
            )}
            <span>{isFullscreen ? 'Mode normal' : 'Plein écran'}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#2c2c2c] bg-[#1e1e1e] px-3 py-1.5 text-xs font-semibold text-[#f5f5f5] transition-colors hover:border-[#ec4899] cursor-pointer whitespace-nowrap"
          >
            <X className="h-3.5 w-3.5" />
            <span>Fermer</span>
          </button>
        </div>
      </header>

      {/* Segmented Carousel Progress Bar */}
      <div className="w-full min-w-0 shrink-0 px-3 pt-2.5 pb-1.5 sm:px-6">
        <div
          className={`mx-auto grid w-full ${slides.length > 10 ? 'gap-1' : 'gap-1.5'} ${
            isFullscreen ? 'max-w-full' : 'max-w-5xl'
          }`}
          style={{ gridTemplateColumns: `repeat(${slides.length}, minmax(0, 1fr))` }}
        >
          {slides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setStepIdx(idx)}
              title={`Étape ${idx + 1} : ${s.stepTitle}`}
              aria-label={`Aller à la fonctionnalité ${idx + 1} : ${s.stepTitle}`}
              className="h-1.5 rounded-full transition-all cursor-pointer"
              style={{
                backgroundColor:
                  idx === safeStep
                    ? themeVars.accent
                    : idx < safeStep
                      ? themeVars.textSubtle
                      : themeVars.borderStrong,
                boxShadow:
                  idx === safeStep
                    ? `0 0 8px ${hexWithAlpha(themeVars.accent, isDark ? 0.55 : 0.35)}`
                    : undefined,
              }}
            />
          ))}
        </div>
        <p className="mt-1.5 truncate text-center font-mono text-xs text-[#a8a8a8] tabular-nums">
          Fonctionnalité {safeStep + 1} sur {slides.length} · {currentSlide.stepTitle}
        </p>
      </div>

      {/* Main Split Card Stage with Left/Right Carousel Buttons */}
      <div
        className={`relative flex min-h-0 w-full min-w-0 flex-1 items-center justify-center overflow-hidden ${
          isFullscreen ? 'px-2 py-2 sm:px-4' : 'px-3 py-2 sm:px-8 lg:px-10'
        }`}
      >
        <button
          type="button"
          disabled={safeStep === 0}
          onClick={() => setStepIdx(Math.max(0, safeStep - 1))}
          aria-label="Fonctionnalité précédente"
          className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#2c2c2c] bg-[#1e1e1e] text-[#f5f5f5] transition-colors hover:border-[#ec4899] disabled:opacity-30 sm:inline-flex cursor-pointer mr-2 lg:mr-3"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div
          className={`flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-2xl border border-[#2c2c2c] bg-[#1e1e1e] shadow-2xl lg:grid lg:grid-cols-[minmax(0,1.06fr)_minmax(0,0.94fr)] ${
            isFullscreen ? 'max-w-none' : 'max-w-[1340px]'
          }`}
        >
          {/* Left Pane: Animated Cosmic Icon Scene for Every Software & Feature */}
          <div className="flex min-h-0 min-w-0 flex-col border-b border-[#2c2c2c] bg-[#141414]/60 p-4 sm:p-5 lg:border-r lg:border-b-0 overflow-y-auto overflow-x-hidden">
            <div className="mb-3 flex items-center justify-between gap-2 text-[11px] font-mono tracking-wider text-[#a8a8a8] uppercase">
              <span className="inline-flex items-center gap-2 min-w-0">
                <FeatureHeaderIcon
                  slide={currentSlide}
                  fallbackOrbitIcon={fallbackOrbitIcon}
                  themeVars={themeVars}
                  isDark={isDark}
                />
                <span className="truncate">{currentSlide.visualHeaderLabel}</span>
              </span>
              <span className="tabular-nums shrink-0">
                #{safeStep + 1}/{slides.length}
              </span>
            </div>

            <div className="my-auto space-y-4">
              {renderLeftVisual(currentSlide)}

              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#2c2c2c] bg-[#1e1e1e] px-3.5 py-2.5 text-[11px]">
                <span className="font-mono text-[#d4d4d4] truncate">{software.commandPrefix}</span>
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  {ciaDirectAction && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        ciaDirectAction.run();
                      }}
                      className="inline-flex items-center gap-1 font-semibold text-[#ec4899] hover:underline cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Sparkles className="h-3 w-3" />
                      <span>{ciaDirectAction.label}</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenAtelier();
                    }}
                    className="inline-flex items-center gap-1 font-semibold text-[#ec4899] hover:underline cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Terminal className="h-3 w-3" />
                    <span>Ouvrir dans l’Atelier</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Pane: Vue Exécutive, Visualisations, Caractéristiques, Avantages & Guides */}
          <div
            ref={rightScrollRef}
            className="min-h-0 min-w-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain p-5 space-y-4 sm:p-6"
          >
            <div>
              <p className="font-mono text-[11px] font-bold tracking-wider text-[#ec4899] uppercase">
                {currentSlide.eyebrow}
              </p>
              <h3 className="mt-1 text-xl font-bold tracking-tight text-[#f5f5f5] sm:text-2xl">
                {currentSlide.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#d4d4d4]">
                {currentSlide.summary}
              </p>
            </div>

            {/* Données / Tableaux / Livrables intégrés dans Vue Exécutive */}
            {renderExecutiveVisuals(currentSlide)}

            {/* Caractéristiques techniques */}
            <div className="rounded-xl border border-[#2c2c2c] bg-[#141414]/60 p-4">
              <p className="font-mono text-[11px] font-bold tracking-wider text-[#a8a8a8] uppercase">
                CARACTÉRISTIQUES TECHNIQUES
              </p>
              <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#d4d4d4]">
                {currentSlide.caracteristiques.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0"
                      style={{ color: themeVars.accent }}
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Avantages & Gains opérationnels */}
            <div
              className={`rounded-xl border p-4 ${
                isDark
                  ? 'border-emerald-500/30 bg-emerald-950/20'
                  : 'border-emerald-200 bg-emerald-50/70'
              }`}
            >
              <p
                className={`flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-wider uppercase ${
                  isDark ? 'text-emerald-400' : 'text-emerald-700'
                }`}
              >
                <TrendingUp className="h-3.5 w-3.5" />
                <span>AVANTAGES &amp; GAINS OPÉRATIONNELS</span>
              </p>
              <ul
                className={`mt-2.5 space-y-2 text-xs leading-relaxed ${
                  isDark ? 'text-[#e5e5e5]' : 'text-slate-800'
                }`}
              >
                {currentSlide.avantages.map((adv) => (
                  <li key={adv} className="flex items-start gap-2">
                    <span
                      className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                        isDark ? 'bg-emerald-400' : 'bg-emerald-700'
                      }`}
                    />
                    <span>{adv}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Repères pratiques */}
            <div className="space-y-2.5">
              <p className="font-mono text-[11px] font-bold tracking-wider text-[#a8a8a8] uppercase">
                REPÈRES D’UTILISATION &amp; IMPACT TERRAIN
              </p>
              <div className="space-y-2.5">
                {currentSlide.guides.map((guide) => (
                  <div
                    key={guide.title}
                    className="rounded-xl border border-[#2c2c2c] bg-[#141414]/60 p-3.5"
                  >
                    <p
                      className={`flex items-center gap-2 text-xs font-bold ${getGuideLabelClass(
                        guide.labelColorClass,
                        isDark
                      )}`}
                    >
                      <span
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: guide.dotColor }}
                      />
                      <span>{guide.title}</span>
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#d4d4d4]">
                      {guide.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <button
          type="button"
          disabled={safeStep >= slides.length - 1}
          onClick={() => setStepIdx(Math.min(slides.length - 1, safeStep + 1))}
          aria-label="Fonctionnalité suivante"
          className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#2c2c2c] bg-[#1e1e1e] text-[#f5f5f5] transition-colors hover:border-[#ec4899] disabled:opacity-30 sm:inline-flex cursor-pointer ml-2 lg:ml-3"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Bottom Footer Bar */}
      <footer className="flex w-full min-w-0 shrink-0 items-center justify-between gap-2 border-t border-[#2c2c2c] bg-[#141414] px-3 py-2.5 sm:px-6">
        <button
          type="button"
          disabled={safeStep === 0}
          onClick={() => setStepIdx(Math.max(0, safeStep - 1))}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#2c2c2c] bg-[#1e1e1e] px-3.5 py-2 text-xs font-semibold text-[#f5f5f5] transition-colors hover:border-[#ec4899] disabled:opacity-35 cursor-pointer whitespace-nowrap"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          <span>Précédent</span>
        </button>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={handleToggleFullscreen}
            aria-pressed={isFullscreen}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#2c2c2c] bg-[#1e1e1e] px-3 py-2 text-xs font-semibold text-[#f5f5f5] transition-colors hover:border-[#ec4899] cursor-pointer whitespace-nowrap"
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5 text-[#ec4899]" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5 text-[#ec4899]" />
            )}
            <span>{isFullscreen ? 'Mode normal' : 'Plein écran'}</span>
          </button>

          <button
            type="button"
            disabled={safeStep >= slides.length - 1}
            onClick={() => setStepIdx(Math.min(slides.length - 1, safeStep + 1))}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#ec4899] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#db2777] disabled:opacity-35 cursor-pointer whitespace-nowrap"
          >
            <span>Suivant</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </footer>
    </div>
  );
}
