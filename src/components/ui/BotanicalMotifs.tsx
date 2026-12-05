import React from 'react';

interface MotifProps {
  className?: string;
}

export const BotanicalBranchSvg: React.FC<MotifProps> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 280 260"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M34 238C64 176 118 118 228 48"
      stroke="var(--color-secondary-sage)"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M78 172C54 152 46 124 58 98C86 106 104 134 94 166"
      fill="var(--color-bg-accent-tint)"
      stroke="var(--color-secondary-sage)"
      strokeWidth="1.75"
    />
    <path
      d="M126 128C104 102 104 68 122 44C146 60 154 94 138 122"
      fill="var(--color-bg-sage-tint)"
      stroke="var(--color-secondary-sage)"
      strokeWidth="1.75"
    />
    <path
      d="M108 144C144 138 182 152 204 178C174 186 138 174 114 150"
      fill="var(--color-bg-accent-tint)"
      stroke="var(--color-secondary-sage)"
      strokeWidth="1.75"
    />
    <path
      d="M170 88C162 60 174 34 202 22C212 48 202 76 176 92"
      fill="var(--color-bg-tint)"
      stroke="var(--color-primary)"
      strokeWidth="1.5"
      strokeOpacity="0.65"
    />
    <path
      d="M168 94C198 86 230 94 252 114C224 128 192 122 170 100"
      fill="var(--color-bg-sage-tint)"
      stroke="var(--color-secondary-sage)"
      strokeWidth="1.5"
    />
    <circle cx="228" cy="48" r="4" fill="var(--color-primary)" />
    <circle cx="58" cy="98" r="2.5" fill="var(--color-secondary-sage)" />
    <circle cx="252" cy="114" r="2.5" fill="var(--color-secondary-sage)" />
  </svg>
);

export const MonogramMark: React.FC<{ size?: 'sm' | 'lg'; className?: string }> = ({
  size = 'sm',
  className = '',
}) => {
  const dimensions = size === 'lg' ? 68 : 38;
  return (
    <span
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: dimensions,
        height: dimensions,
        borderRadius: size === 'lg' ? '18px' : '10px',
        backgroundColor: 'var(--color-primary)',
        color: 'var(--color-on-primary)',
        fontFamily: 'var(--font-heading)',
        fontWeight: 800,
        fontSize: size === 'lg' ? '1.5rem' : '0.9375rem',
        letterSpacing: '-0.03em',
        position: 'relative',
        overflow: 'hidden',
        flexShrink: 0,
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 40 40"
        fill="none"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      >
        <path
          d="M32 6C22 7 15 14 12 24C21 22 29 15 32 6Z"
          fill="var(--color-accent)"
          fillOpacity="0.28"
        />
      </svg>
      <span style={{ position: 'relative', zIndex: 1 }}>DA</span>
    </span>
  );
};
