import React from 'react';

export function DataTable({ headers, rows }) {
  return (
    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14, fontFamily: 'var(--font-sans)' }}>
      <thead>
        <tr>
          {headers.map((h) => (
            <th key={h} scope="col" style={{ textAlign: 'left', padding: '10px 12px', background: 'var(--dark-accent)', color: 'var(--white)', fontWeight: 700, fontSize: 12, letterSpacing: '0.04em', textTransform: 'uppercase' }}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} style={{ borderBottom: '1px solid var(--gray-100)' }}>
            {row.map((cell, j) => (
              <td key={j} style={{ padding: 12, fontWeight: j === row.length - 1 ? 600 : 400, color: j === 0 ? 'var(--color-text)' : 'var(--color-text-muted)' }}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
