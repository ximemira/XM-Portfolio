import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { InsightList } from './InsightList';

const items = [
  { lead: 'Context first', text: 'People need words before diagrams.' },
  { lead: 'Own the miss', text: 'Report failures with the successes.' },
];

describe('InsightList', () => {
  it('is a labelled region named by its title heading', () => {
    render(<InsightList title="Critical insights" items={items} />);
    const region = screen.getByRole('region', { name: 'Critical insights' });
    expect(region).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Critical insights' })).toBeInTheDocument();
  });

  it('respects the requested heading level', () => {
    render(<InsightList title="Build insights" headingLevel={2} items={items} />);
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
  });

  it('reads each item as "concept: lesson" for screen readers', () => {
    render(<InsightList title="Insights" items={items} />);
    expect(screen.getAllByRole('listitem')[0]).toHaveTextContent('Context first: People need words before diagrams.');
  });
});
