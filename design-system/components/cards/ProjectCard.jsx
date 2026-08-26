import React from 'react';

export function ProjectCard({ title, subtitle, tags = [], imageBackground = 'repeating-linear-gradient(135deg, rgba(63,238,176,0.35) 0 2px, #eafcf5 2px 14px)', imagePlaceholder = 'project image' }) {
  return (
    <div style={{ border: '1px solid var(--color-border-subtle)', clipPath: 'polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px)', overflow: 'hidden', display: 'flex', flexDirection: 'column', fontFamily: 'var(--font-sans)', maxWidth: 320 }}>
      <div style={{ height: 160, background: imageBackground, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'rgba(16,16,16,0.45)', fontFamily: 'monospace' }}>{imagePlaceholder}</div>
      </div>
      <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
        <h3 style={{ fontSize: 19, fontWeight: 800, margin: 0, letterSpacing: '-0.01em' }}>{title}</h3>
        <div style={{ fontSize: 14, color: 'var(--color-text-muted)', lineHeight: 1.5 }}>{subtitle}</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 'auto', paddingTop: 10 }}>
          {tags.map((tag) => (
            <div key={tag} style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase', background: 'var(--gray-100)', color: 'var(--dark-accent)', padding: '5px 10px', borderRadius: 2 }}>{tag}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
