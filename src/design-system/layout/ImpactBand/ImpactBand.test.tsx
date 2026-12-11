import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ImpactBand } from './ImpactBand';

describe('ImpactBand', () => {
  it('lists every item in order under a heading', () => {
    render(<ImpactBand items={['One', 'Two', 'Three']} />);
    expect(screen.getByRole('heading', { level: 3, name: 'My impact' })).toBeInTheDocument();
    const items = within(screen.getByRole('list')).getAllByRole('listitem');
    expect(items.map((li) => li.textContent)).toEqual(['One', 'Two', 'Three']);
  });

  it('accepts a title and a heading level', () => {
    render(<ImpactBand title="Outcomes" level={2} items={['One']} />);
    expect(screen.getByRole('heading', { level: 2, name: 'Outcomes' })).toBeInTheDocument();
  });
});
