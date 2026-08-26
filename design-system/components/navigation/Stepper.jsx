import React from 'react';

export function Stepper({ steps, activeIndex = 0, onChange }) {
  return (
    <div style={{ display: 'flex', border: '1px solid var(--color-border-subtle)', clipPath: 'polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px)', overflow: 'hidden', fontFamily: 'var(--font-sans)' }}>
      {steps.map((label, i) => {
        const active = i === activeIndex;
        return (
          <button
            key={label}
            onClick={() => onChange && onChange(i)}
            aria-current={active}
            style={{
              flex: 1,
              border: 'none',
              borderRight: i < steps.length - 1 ? '1px solid var(--color-border-subtle)' : 'none',
              background: active ? 'var(--mint)' : 'var(--white)',
              color: active ? '#000000' : 'var(--ink)',
              padding: '16px 12px',
              cursor: 'pointer',
              textAlign: 'left',
              minHeight: 44,
            }}
          >
            <div style={{ fontSize: 11, fontWeight: 800, opacity: 0.6 }}>{String(i + 1).padStart(2, '0')}</div>
            <div style={{ fontSize: 13, fontWeight: 700, marginTop: 2 }}>{label}</div>
          </button>
        );
      })}
    </div>
  );
}
