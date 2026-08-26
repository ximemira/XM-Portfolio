import React, { useState } from 'react';

export function NdaGate({ title = 'Gated content', description, password, onUnlock }) {
  const [value, setValue] = useState('');
  const [error, setError] = useState(false);

  const submit = () => {
    if (password && value === password) {
      setError(false);
      onUnlock && onUnlock();
    } else {
      setError(true);
    }
  };

  return (
    <div style={{ maxWidth: 420, border: '1px solid var(--gray-200)', clipPath: 'polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px)', padding: 32, textAlign: 'center', fontFamily: 'var(--font-sans)' }}>
      <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--dark-accent)', marginBottom: 10 }}>{title}</div>
      <p style={{ fontSize: 14, color: 'var(--gray-500)', lineHeight: 1.5, margin: '0 0 20px' }}>{description}</p>
      <div style={{ display: 'flex', gap: 8 }}>
        <input
          type="password"
          placeholder="Password"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          style={{ flex: 1, border: error ? '1px solid #c0392b' : '1px solid #ccc', clipPath: 'polygon(2px 0, calc(100% - 2px) 0, 100% 2px, 100% calc(100% - 2px), calc(100% - 2px) 100%, 2px 100%, 0 calc(100% - 2px), 0 2px)', padding: 12, fontSize: 14, minHeight: 44 }}
        />
        <button onClick={submit} style={{ background: 'var(--ink)', color: 'var(--white)', border: 'none', fontWeight: 700, padding: '0 20px', clipPath: 'polygon(2px 0, calc(100% - 2px) 0, 100% 2px, 100% calc(100% - 2px), calc(100% - 2px) 100%, 2px 100%, 0 calc(100% - 2px), 0 2px)', cursor: 'pointer', minHeight: 44 }}>Unlock</button>
      </div>
    </div>
  );
}
