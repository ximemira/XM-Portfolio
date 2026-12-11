import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SummaryTable } from './SummaryTable';

const rows = [
  { key: 'My role', value: 'UX researcher' },
  { key: 'Tools', value: 'Figma' },
];

describe('SummaryTable', () => {
  it('is a table named by its caption', () => {
    render(<SummaryTable caption="Project summary" rows={rows} />);
    expect(screen.getByRole('table', { name: 'Project summary' })).toBeInTheDocument();
  });

  it('uses row headers so each value is read with its key', () => {
    render(<SummaryTable caption="Project summary" rows={rows} />);
    expect(screen.getByRole('rowheader', { name: 'My role' })).toBeInTheDocument();
    expect(screen.getByRole('cell', { name: 'Figma' })).toBeInTheDocument();
  });
});
