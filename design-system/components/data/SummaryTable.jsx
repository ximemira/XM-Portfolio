import React from 'react';

export function SummaryTable({ rows }) {
  return (
    <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0 2px', fontSize: 16, fontFamily: 'var(--font-sans)' }}>
      <tbody>
        {rows.map((row) => (
          <tr key={row.key} style={{ background: 'var(--yellow)' }}>
            <th scope="row" style={{ textAlign: 'left', fontWeight: 600, color: 'var(--ink)', padding: '20px 28px', width: '26%', verticalAlign: 'top' }}>{row.key}</th>
            <td style={{ textAlign: 'left', fontWeight: 400, color: 'var(--ink)', padding: '20px 28px', lineHeight: 1.5 }}>{row.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
