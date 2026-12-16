import React, { useId } from 'react';

interface LogoShootingStarProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const LOGO_SRC = '/assets/aistudio/logo_e4805bde.png';

const LogoShootingStar: React.FC<LogoShootingStarProps> = ({ size = 'sm', className = '' }) => {
  const uid = useId().replace(/:/g, '');
  const gradId = `eaudit-comet-${uid}`;
  const isXl = size === 'xl';
  const isLg = size === 'lg';
  const isMd = size === 'md';
  const boxSizeClass = isXl ? 'w-36 h-36' : isLg ? 'w-24 h-24' : isMd ? 'w-16 h-16' : 'w-10 h-10';
  const ringWidth = isXl ? '1.3' : isLg ? '1.5' : isMd ? '1.8' : '2';
  const arcWidth = isXl ? '2.8' : isLg ? '3' : isMd ? '3.5' : '4';

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 ${boxSizeClass} ${className}`}
    >
      <svg
        viewBox="0 0 100 100"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full eaudit-comet-orbit"
        style={{ filter: 'drop-shadow(0 0 4px var(--theme-accent, #f59e0b))' }}
      >
        <defs>
          <linearGradient id={gradId} x1="5" y1="50" x2="50" y2="5" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--theme-accent-hover, #ea580c)" stopOpacity="0" />
            <stop offset="50%" stopColor="var(--theme-accent, #f59e0b)" stopOpacity="0.45" />
            <stop offset="88%" stopColor="var(--theme-accent, #fde047)" stopOpacity="0.95" />
            <stop offset="100%" stopColor="var(--theme-surface, #ffffff)" stopOpacity="1" />
          </linearGradient>
        </defs>
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke="var(--theme-accent, #f59e0b)"
          strokeOpacity="0.24"
          strokeWidth={ringWidth}
        />
        <path
          d="M 5 50 A 45 45 0 0 1 50 5"
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth={arcWidth}
          strokeLinecap="round"
        />
        <circle
          cx="50"
          cy="5"
          r={isXl ? '4.2' : isLg ? '4.8' : isMd ? '5.4' : '6'}
          fill="var(--theme-accent, #fbbf24)"
          fillOpacity="0.55"
        />
        <circle
          cx="50"
          cy="5"
          r={isXl ? '2.1' : isLg ? '2.4' : isMd ? '2.8' : '3.2'}
          fill="#ffffff"
        />
      </svg>

      {isXl ? (
        <img
          src={LOGO_SRC}
          alt="E-audit"
          referrerPolicy="no-referrer"
          className="relative z-10 w-24 h-24 rounded-full shadow-lg object-cover p-1.5 border"
          style={{
            backgroundColor: 'var(--theme-surface, #ffffff)',
            borderColor: 'var(--theme-accent-soft-border, #e2e8f0)',
          }}
        />
      ) : isLg ? (
        <img
          src={LOGO_SRC}
          alt="E-audit"
          referrerPolicy="no-referrer"
          className="relative z-10 w-16 h-16 rounded-full shadow-sm object-cover p-1 border"
          style={{
            backgroundColor: 'var(--theme-surface, #ffffff)',
            borderColor: 'var(--theme-accent-soft-border, #e2e8f0)',
          }}
        />
      ) : isMd ? (
        <img
          src={LOGO_SRC}
          alt="E-audit"
          referrerPolicy="no-referrer"
          className="relative z-10 w-11 h-11 rounded-full shadow-sm object-cover p-0.5 border"
          style={{
            backgroundColor: 'var(--theme-surface, #ffffff)',
            borderColor: 'var(--theme-accent-soft-border, #e2e8f0)',
          }}
        />
      ) : (
        <img
          src={LOGO_SRC}
          alt="E-audit"
          referrerPolicy="no-referrer"
          className="relative z-10 w-7 h-7 rounded-full object-cover border p-0.5"
          style={{
            backgroundColor: 'var(--theme-surface, #ffffff)',
            borderColor: 'var(--theme-accent-soft-border, #e2e8f0)',
          }}
        />
      )}
    </div>
  );
};

export default LogoShootingStar;
