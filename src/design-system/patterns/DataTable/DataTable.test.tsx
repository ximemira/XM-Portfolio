import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DataTable } from './DataTable';

const props = {
  caption: 'Heuristic scores',
  headers: ['Heuristic', 'Score'],
  rows: [
    ['Error prevention', '4.00'],
    ['Visibility', '2.25'],
  ],
} as const;

describe('DataTable', () => {
  it('is a table named by its caption, inside a focusable scroll region', () => {
    render(<DataTable {...props} />);
    expect(screen.getByRole('table', { name: 'Heuristic scores' })).toBeInTheDocument();
    const region = screen.getByRole('region', { name: 'Heuristic scores' });
    expect(region).toHaveAttribute('tabindex', '0');
  });

  it('has column headers and, by default, row headers', () => {
    render(<DataTable {...props} />);
    expect(screen.getAllByRole('columnheader')).toHaveLength(2);
    expect(screen.getByRole('rowheader', { name: 'Error prevention' })).toBeInTheDocument();
  });

  it('can use plain cells in the first column', () => {
    render(<DataTable {...props} rowHeaders={false} />);
    expect(screen.queryAllByRole('rowheader')).toHaveLength(0);
    expect(within(screen.getAllByRole('row')[1]!).getAllByRole('cell')).toHaveLength(2);
  });
});
