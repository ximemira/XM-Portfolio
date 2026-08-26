import React from 'react';

export function IconBadge({ icon, label, background = 'mint', size = 64 }) {
  const bg = background === 'yellow' ? 'var(--yellow)' : 'var(--mint)';
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, width: size + 24, fontFamily: 'var(--font-sans)' }}>
      <div style={{ width: size, height: size, borderRadius: '50%', background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <img src={icon} alt="" style={{ width: size * 0.44, height: size * 0.44 }} />
      </div>
      {label && <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--color-text-muted)', textAlign: 'center' }}>{label}</div>}
    </div>
  );
}
