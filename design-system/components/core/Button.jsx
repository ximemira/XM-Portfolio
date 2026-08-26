import React from 'react';

function chamfer(grow, cut) {
  const g = grow, c = cut;
  return `polygon(${c - g}px ${-g}px, calc(100% - ${c - g}px) ${-g}px, calc(100% + ${g}px) ${c - g}px, calc(100% + ${g}px) calc(100% - ${c - g}px), calc(100% - ${c - g}px) calc(100% + ${g}px), ${c - g}px calc(100% + ${g}px), ${-g}px calc(100% - ${c - g}px), ${-g}px ${c - g}px)`;
}

const VARIANTS = {
  primary: { background: 'var(--yellow)', color: 'var(--dark-text)', borderColor: 'var(--yellow)' },
  accent: { background: 'var(--mint)', color: 'var(--ink)', borderColor: 'var(--mint)' },
  secondary: { background: 'transparent', color: 'var(--ink)', borderColor: 'var(--ink)' },
};

const HOVER_PATTERNS = {
  primary: 'repeating-linear-gradient(45deg,var(--yellow) 0,var(--yellow) 1px,var(--white) 1px,var(--white) 8px)',
  accent: 'repeating-linear-gradient(45deg,var(--mint) 0,var(--mint) 1px,var(--white) 1px,var(--white) 8px)',
  secondary: 'repeating-linear-gradient(45deg,var(--ink) 0,var(--ink) 1px,var(--white) 1px,var(--white) 8px)',
};

export function Button({ variant = 'primary', children, onClick, disabled = false }) {
  const v = VARIANTS[variant] || VARIANTS.primary;
  const [isHovered, setIsHovered] = React.useState(false);
  const [isFocused, setIsFocused] = React.useState(false);
  const pattern = HOVER_PATTERNS[variant] || HOVER_PATTERNS.primary;
  const borderWidth = variant === 'secondary' ? 2 : 2;
  
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      style={{
        background: isHovered ? pattern : v.background,
        color: v.color,
        border: isHovered ? `${borderWidth}px solid ${v.borderColor}` : (variant === 'secondary' ? `2px solid ${v.borderColor}` : 'none'),
        outline: 'none',
        boxShadow: isFocused ? `0 0 0 1px var(--mint)` : 'none',
        clipPath: isFocused ? chamfer(1, 2) : chamfer(0, 2),
        fontFamily: 'var(--font-sans)',
        fontSize: 15,
        fontWeight: 700,
        padding: variant === 'secondary' ? '12px 26px' : '14px 28px',
        cursor: disabled ? 'not-allowed' : 'pointer',
        minHeight: 44,
        opacity: disabled ? 0.5 : 1,
      }}
    >
      {children}
    </button>
  );
}
