import { useEffect, useRef, useState } from 'react';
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
  Terminal,
  Timer,
  TrendingUp,
  UserCheck,
  X,
} from 'lucide-react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { useScreenRecorder } from '../contexts/ScreenRecorderContext';
import { useTheme } from '../contexts/ThemeContext';
import {
  getSoftwareFeatureShowcase,
  OrbitIconKind,
  OrbitThemeTone,
  SoftwareFeatureSlide,
} from '../data/softwareFeaturesData';
import { SoftwareId, SUITE_SOFTWARES, SuiteSoftware } from '../data/suiteData';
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

const ORBIT_PALETTE: Record<
  OrbitThemeTone,
  {
    centerGlow: string;
    ringStroke: string;
    borderClass: string;
    accentDotClass: string;
    kickerClass: string;
    pillClass: string;
    codeClass: string;
    medallionGlow: string;
    orbitBorder: string;
  }
> = {
  sky: {
    centerGlow:
      'radial-gradient(circle at 50% 50%, rgba(56, 189, 248, 0.28), rgba(30, 64, 175, 0.12) 52%, transparent 72%)',
    ringStroke: 'rgba(56, 189, 248, 0.65)',
    borderClass: 'border-sky-200/90',
    accentDotClass: 'bg-sky-300 shadow-[0_0_10px_rgba(125,211,252,0.9)]',
    kickerClass: 'text-rose-400',
    pillClass: 'border-sky-400/30 bg-sky-500/10 text-sky-200',
    codeClass: 'text-sky-300 group-hover:text-sky-200',
    medallionGlow:
      '0 0 30px rgba(125, 211, 252, 0.38), inset 0 0 22px rgba(56, 189, 248, 0.24)',
    orbitBorder: 'border-sky-400/25 border-b-rose-400/55',
  },
  pink: {
    centerGlow:
      'radial-gradient(circle at 50% 50%, rgba(236, 72, 153, 0.26), rgba(56, 189, 248, 0.12) 52%, transparent 72%)',
    ringStroke: 'rgba(244, 114, 182, 0.65)',
    borderClass: 'border-pink-200/90',
    accentDotClass: 'bg-pink-300 shadow-[0_0_10px_rgba(249,168,212,0.9)]',
    kickerClass: 'text-pink-400',
    pillClass: 'border-pink-400/35 bg-pink-500/10 text-pink-200',
    codeClass: 'text-pink-300 group-hover:text-pink-200',
    medallionGlow:
      '0 0 30px rgba(244, 114, 182, 0.36), inset 0 0 22px rgba(236, 72, 153, 0.22)',
    orbitBorder: 'border-pink-400/25 border-b-sky-400/55',
  },
  emerald: {
    centerGlow:
      'radial-gradient(circle at 50% 50%, rgba(16, 185, 129, 0.26), rgba(14, 165, 233, 0.1) 52%, transparent 72%)',
    ringStroke: 'rgba(52, 211, 153, 0.62)',
    borderClass: 'border-emerald-200/90',
    accentDotClass: 'bg-emerald-300 shadow-[0_0_10px_rgba(110,231,183,0.9)]',
    kickerClass: 'text-emerald-400',
    pillClass: 'border-emerald-400/35 bg-emerald-500/10 text-emerald-200',
    codeClass: 'text-emerald-300 group-hover:text-emerald-200',
    medallionGlow:
      '0 0 30px rgba(52, 211, 153, 0.34), inset 0 0 22px rgba(16, 185, 129, 0.22)',
    orbitBorder: 'border-emerald-400/25 border-b-sky-400/55',
  },
  amber: {
    centerGlow:
      'radial-gradient(circle at 50% 50%, rgba(245, 158, 11, 0.26), rgba(236, 72, 153, 0.1) 52%, transparent 72%)',
    ringStroke: 'rgba(251, 191, 36, 0.62)',
    borderClass: 'border-amber-200/90',
    accentDotClass: 'bg-amber-300 shadow-[0_0_10px_rgba(252,211,77,0.9)]',
    kickerClass: 'text-amber-400',
    pillClass: 'border-amber-400/35 bg-amber-500/10 text-amber-200',
    codeClass: 'text-amber-300 group-hover:text-amber-200',
    medallionGlow:
      '0 0 30px rgba(251, 191, 36, 0.34), inset 0 0 22px rgba(245, 158, 11, 0.22)',
    orbitBorder: 'border-amber-400/25 border-b-rose-400/55',
  },
  violet: {
    centerGlow:
      'radial-gradient(circle at 50% 50%, rgba(139, 92, 246, 0.28), rgba(56, 189, 248, 0.12) 52%, transparent 72%)',
    ringStroke: 'rgba(167, 139, 250, 0.65)',
    borderClass: 'border-violet-200/90',
    accentDotClass: 'bg-violet-300 shadow-[0_0_10px_rgba(196,181,253,0.9)]',
    kickerClass: 'text-violet-300',
    pillClass: 'border-violet-400/35 bg-violet-500/10 text-violet-200',
    codeClass: 'text-violet-300 group-hover:text-violet-200',
    medallionGlow:
      '0 0 30px rgba(167, 139, 250, 0.36), inset 0 0 22px rgba(139, 92, 246, 0.24)',
    orbitBorder: 'border-violet-400/25 border-b-pink-400/55',
  },
  crimson: {
    centerGlow:
      'radial-gradient(circle at 50% 50%, rgba(244, 63, 94, 0.28), rgba(56, 189, 248, 0.1) 52%, transparent 72%)',
    ringStroke: 'rgba(251, 113, 133, 0.65)',
    borderClass: 'border-rose-200/90',
    accentDotClass: 'bg-rose-300 shadow-[0_0_10px_rgba(253,164,175,0.9)]',
    kickerClass: 'text-rose-400',
    pillClass: 'border-rose-400/35 bg-rose-500/10 text-rose-200',
    codeClass: 'text-rose-300 group-hover:text-rose-200',
    medallionGlow:
      '0 0 30px rgba(251, 113, 133, 0.36), inset 0 0 22px rgba(244, 63, 94, 0.24)',
    orbitBorder: 'border-rose-400/25 border-b-amber-400/55',
  },
};

function OrbitIcon({ iconType, className }: { iconType: OrbitIconKind; className?: string }) {
  const cls =
    className ??
    'h-11 w-11 text-white drop-shadow-[0_0_12px_rgba(186,230,253,0.75)]';
  switch (iconType) {
    case 'shield':
      return <ShieldCheck className={cls} strokeWidth={2} />;
    case 'layers':
      return <Layers className={cls} strokeWidth={2} />;
    case 'radar':
      return <Radar className={cls} strokeWidth={2} />;
    case 'award':
      return <Award className={cls} strokeWidth={2} />;
    case 'compass':
      return <Compass className={cls} strokeWidth={2} />;
    case 'spreadsheet':
      return <FileSpreadsheet className={cls} strokeWidth={2} />;
    case 'git-branch':
      return <GitBranch className={cls} strokeWidth={2} />;
    case 'database':
      return <Database className={cls} strokeWidth={2} />;
    case 'file-text':
      return <FileText className={cls} strokeWidth={2} />;
    case 'bar-chart':
      return <BarChart3 className={cls} strokeWidth={2} />;
    case 'file-check':
      return <FileCheck2 className={cls} strokeWidth={2} />;
    case 'building':
      return <Building2 className={cls} strokeWidth={2} />;
    case 'clipboard-list':
      return <ClipboardList className={cls} strokeWidth={2} />;
    case 'check-circle':
      return <CheckCircle2 className={cls} strokeWidth={2} />;
    case 'file-search':
      return <FileSearch className={cls} strokeWidth={2} />;
    case 'grid':
      return <Grid3X3 className={cls} strokeWidth={2} />;
    case 'alert-triangle':
      return <AlertTriangle className={cls} strokeWidth={2} />;
    case 'list-checks':
      return <ListChecks className={cls} strokeWidth={2} />;
    case 'network':
      return <Network className={cls} strokeWidth={2} />;
    case 'book-open':
      return <BookOpen className={cls} strokeWidth={2} />;
    case 'gauge':
      return <Gauge className={cls} strokeWidth={2} />;
    case 'brain':
      return <Brain className={cls} strokeWidth={2} />;
    case 'timer':
      return <Timer className={cls} strokeWidth={2} />;
    case 'sliders':
      return <SlidersHorizontal className={cls} strokeWidth={2} />;
    case 'scale':
      return <Scale className={cls} strokeWidth={2} />;
    case 'pie-chart':
      return <PieChartIcon className={cls} strokeWidth={2} />;
    case 'calculator':
      return <Calculator className={cls} strokeWidth={2} />;
    case 'folder-git':
      return <FolderGit2 className={cls} strokeWidth={2} />;
    case 'user-check':
      return <UserCheck className={cls} strokeWidth={2} />;
    case 'play-circle':
      return <PlayCircle className={cls} strokeWidth={2} />;
  }
}

function FeatureHeaderIcon({
  slide,
  fallbackOrbitIcon,
}: {
  slide: SoftwareFeatureSlide;
  fallbackOrbitIcon: OrbitIconKind;
}) {
  const iconKind = slide.visualPayload.orbit?.iconType ?? fallbackOrbitIcon;

  if (slide.visualPayload.orbit) {
    return (
      <span className="relative inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-sky-400/50 bg-[#0b1324] text-sky-300 shadow-[0_0_8px_rgba(56,189,248,0.35)]">
        <span className="eaudit-comet-orbit pointer-events-none absolute inset-[-2px] rounded-full border border-transparent border-t-[#ec4899]" />
        <OrbitIcon iconType={iconKind} className="h-3 w-3 text-sky-200" />
      </span>
    );
  }

  return (
    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#ec4899]/40 bg-[#ec4899]/10 text-[#ec4899]">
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
}

function DynamicFeatureOrbitVisual({
  orbit,
  paused,
  onTogglePause,
  canJumpToFeatureSlides,
  totalSlides,
  onJumpToSlide,
}: DynamicFeatureOrbitVisualProps) {
  const palette = ORBIT_PALETTE[orbit.accentTone ?? 'sky'];
  const leftSat = orbit.satelliteIcons?.[0];
  const rightSat = orbit.satelliteIcons?.[1];

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-[#2c2c2c] p-5 text-[#f5f5f5] shadow-inner ${
        paused ? 'eaudit-orbit-paused' : ''
      }`}
      style={{
        background:
          'radial-gradient(circle at 50% 45%, #111b2e 0%, #090c14 68%, #05070c 100%)',
      }}
    >
      {/* Subtle Starfield Specks */}
      {STARFIELD_POINTS.map((pt, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="pointer-events-none absolute rounded-full bg-rose-200"
          style={{
            left: pt.left,
            top: pt.top,
            width: `${pt.size}px`,
            height: `${pt.size}px`,
            opacity: pt.opacity,
          }}
        />
      ))}

      {/* Top Kicker & Headline */}
      <div className="relative z-10 flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <p className={`font-mono text-[10px] font-bold tracking-wider uppercase ${palette.kickerClass}`}>
            {orbit.sectionKicker}
          </p>
          <p className="text-sm font-bold leading-snug text-white sm:text-base">
            {orbit.headline}
          </p>
        </div>
        <span
          className={`shrink-0 rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold tabular-nums ${palette.pillClass}`}
        >
          {paused ? 'PAUSE' : 'ACTIF'}
        </span>
      </div>

      {/* Cosmic Multi-Icon Orbital Stage */}
      <div className="relative mx-auto my-3 flex h-60 w-full items-center justify-center sm:h-64">
        {/* Sweeping Red Equatorial Orbit Curve */}
        <svg
          aria-hidden="true"
          viewBox="0 0 420 140"
          className="pointer-events-none absolute inset-x-0 bottom-4 h-32 w-full opacity-85"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="eauditRedOrbit" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(220,38,38,0.15)" />
              <stop offset="30%" stopColor="rgba(220,38,38,0.85)" />
              <stop offset="50%" stopColor="rgba(244,63,94,0.95)" />
              <stop offset="70%" stopColor="rgba(220,38,38,0.85)" />
              <stop offset="100%" stopColor="rgba(220,38,38,0.15)" />
            </linearGradient>
          </defs>
          <ellipse
            cx="210"
            cy="72"
            rx="225"
            ry="44"
            fill="none"
            stroke="url(#eauditRedOrbit)"
            strokeWidth="1.6"
          />
        </svg>

        {/* Left Warm Amber Satellite Orb with Animated Feature Icon */}
        <div
          aria-hidden="true"
          className="eaudit-float-soft pointer-events-none absolute left-2 top-1/2 flex h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-amber-300/50 sm:left-6 sm:h-16 sm:w-16"
          style={{
            background:
              'radial-gradient(circle at 38% 35%, rgba(251, 191, 36, 0.28), rgba(180, 83, 9, 0.14) 65%, transparent)',
            boxShadow: '0 0 20px rgba(245, 158, 11, 0.22)',
          }}
        >
          <span className="eaudit-comet-orbit-reverse pointer-events-none absolute -inset-1 rounded-full border border-transparent border-t-amber-300/60" />
          {leftSat && (
            <OrbitIcon
              iconType={leftSat}
              className="h-5 w-5 text-amber-200/95 drop-shadow-[0_0_8px_rgba(251,191,36,0.65)] sm:h-6 sm:w-6"
            />
          )}
        </div>

        {/* Right Cool Indigo Satellite Orb with Animated Feature Icon */}
        <div
          aria-hidden="true"
          className="eaudit-float-soft pointer-events-none absolute right-6 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-indigo-300/45 sm:right-12 sm:h-14 sm:w-14"
          style={{
            background:
              'radial-gradient(circle at 60% 35%, rgba(129, 140, 248, 0.28), rgba(67, 56, 202, 0.14) 65%, transparent)',
            boxShadow: '0 0 20px rgba(99, 102, 241, 0.24)',
            animationDelay: '1.2s',
          }}
        >
          <span className="eaudit-comet-orbit pointer-events-none absolute -inset-1 rounded-full border border-transparent border-b-indigo-300/60" />
          {rightSat && (
            <OrbitIcon
              iconType={rightSat}
              className="h-4 w-4 text-indigo-100/95 drop-shadow-[0_0_8px_rgba(165,180,252,0.65)] sm:h-5 sm:w-5"
            />
          )}
        </div>

        {/* Ambient Center Halo Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-52 w-52 rounded-full"
          style={{ background: palette.centerGlow }}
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
              stroke={palette.ringStroke}
              strokeWidth="1.6"
              strokeDasharray="240 90 120 190"
              strokeLinecap="round"
            />
          </svg>
          <span
            className={`absolute top-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full ${palette.accentDotClass}`}
          />
        </div>

        {/* Counter-Rotating Hairline Accent Ring */}
        <div
          aria-hidden="true"
          className={`eaudit-comet-orbit-reverse pointer-events-none absolute h-44 w-44 rounded-full border sm:h-48 sm:w-48 ${palette.orbitBorder}`}
        />

        {/* Main Luminous Circular Medallion + Glowing White Icon */}
        <div
          className={`eaudit-float-soft relative z-10 flex h-36 w-36 flex-col items-center justify-center rounded-full border-[4px] text-center sm:h-40 sm:w-40 ${palette.borderClass}`}
          style={{
            background:
              'radial-gradient(circle at 50% 35%, #11223d 0%, #091324 72%, #070d19 100%)',
            boxShadow: palette.medallionGlow,
          }}
        >
          <OrbitIcon iconType={orbit.iconType} />
          <span className="mt-1.5 font-mono text-xs font-bold tracking-tight text-white tabular-nums">
            {orbit.centerLabel}
          </span>
          <span className="px-2 text-[10px] font-medium leading-tight text-sky-200/85">
            {orbit.centerSub}
          </span>
        </div>

        {/* Play / Pause Button on Right Edge */}
        <button
          type="button"
          onClick={onTogglePause}
          aria-label={paused ? 'Relancer l’animation de l’icône' : 'Mettre en pause l’animation'}
          title={paused ? 'Relancer l’animation' : 'Mettre en pause l’animation'}
          className="absolute right-0 top-1/2 z-20 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/75 text-white shadow-lg transition-colors hover:border-sky-300 hover:bg-[#111c30] cursor-pointer"
        >
          {paused ? (
            <Play className="h-4 w-4 translate-x-0.5 fill-white" />
          ) : (
            <Pause className="h-4 w-4 fill-white" />
          )}
        </button>
      </div>

      {/* 3 Interactive Feature Nodes below the Orbit */}
      <div className="relative z-10 grid grid-cols-1 gap-2 sm:grid-cols-3">
        {orbit.ringItems.map((node, idx) => {
          const targetSlide = idx + 1;
          const clickable = canJumpToFeatureSlides && targetSlide < totalSlides;
          if (clickable) {
            return (
              <button
                key={node.code}
                type="button"
                onClick={() => onJumpToSlide(targetSlide)}
                className="group rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-left transition-colors hover:border-sky-400/60 hover:bg-sky-500/10 cursor-pointer"
              >
                <p className={`font-mono text-[10px] font-bold ${palette.codeClass}`}>
                  {node.code} →
                </p>
                <p className="text-xs font-semibold text-white">{node.label}</p>
                <p className="mt-0.5 text-[11px] leading-snug text-slate-300">{node.detail}</p>
              </button>
            );
          }

          return (
            <div
              key={node.code}
              className="rounded-lg border border-white/10 bg-white/5 px-3 py-2"
            >
              <p className={`font-mono text-[10px] font-bold ${palette.codeClass}`}>
                {node.code}
              </p>
              <p className="text-xs font-semibold text-white">{node.label}</p>
              <p className="mt-0.5 text-[11px] leading-snug text-slate-300">{node.detail}</p>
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
  const { polarity } = useTheme();
  const isDark = polarity === 'dark';
  const {
    isFullscreen,
    toggleFullscreenManual,
    applyAutoFullscreenForView,
    registerFullscreenHost,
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
                <tr className="border-b border-[#2c2c2c] text-left text-[10px] text-[#a8a8a8]">
                  <th className="py-1.5 pr-2 font-medium">Axe / Entité</th>
                  {matrix.columns.map((col) => (
                    <th key={col} className="px-1 py-1.5 text-center font-medium">
                      {col}
                    </th>
                  ))}
                  <th className="py-1.5 pl-2 text-right font-medium">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2c2c2c]">
                {matrix.rows.map((row) => (
                  <tr key={row.label}>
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
      );
    }

    return null;
  };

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
                <div className="absolute right-0 top-full z-40 mt-1.5 w-72 overflow-hidden rounded-xl border border-[#2c2c2c] bg-[#1e1e1e] p-1.5 shadow-2xl">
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
              <div className="absolute right-0 top-full z-40 mt-1.5 w-80 overflow-hidden rounded-xl border border-[#2c2c2c] bg-[#1e1e1e] p-1.5 shadow-2xl">
                <p className="px-2.5 py-1.5 text-[10px] font-bold tracking-wider text-[#a8a8a8] uppercase">
                  Fonctionnalités · {software.shortName}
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
          className={`mx-auto grid w-full gap-1.5 ${isFullscreen ? 'max-w-full' : 'max-w-5xl'}`}
          style={{ gridTemplateColumns: `repeat(${slides.length}, minmax(0, 1fr))` }}
        >
          {slides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setStepIdx(idx)}
              title={`Étape ${idx + 1} : ${s.stepTitle}`}
              aria-label={`Aller à la fonctionnalité ${idx + 1} : ${s.stepTitle}`}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                idx === safeStep
                  ? 'bg-[#e5e5e5] shadow-[0_0_8px_rgba(255,255,255,0.45)]'
                  : idx < safeStep
                    ? 'bg-[#a8a8a8]/70'
                    : 'bg-[#2c2c2c] hover:bg-[#3a3a3a]'
              }`}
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
                <FeatureHeaderIcon slide={currentSlide} fallbackOrbitIcon={fallbackOrbitIcon} />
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
                      className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                        isDark ? 'text-sky-400' : 'text-sky-700'
                      }`}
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
