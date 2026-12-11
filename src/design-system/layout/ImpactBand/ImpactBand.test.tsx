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

  it('passes the tone to every node', () => {
    render(<ImpactBand items={['One', 'Two']} tone="ink" />);
    expect(screen.getAllByRole('listitem').every((li) => li.classList.contains('tone-ink'))).toBe(true);
  });

  it('makes the first item a start node, the last an end node and the rest middle nodes', () => {
    render(<ImpactBand items={['One', 'Two', 'Three']} />);
    const items = screen.getAllByRole('listitem');
    expect(items.map((li) => ['start', 'middle', 'end'].find((p) => li.classList.contains(p)))).toEqual(['start', 'middle', 'end']);
  });

  it('can close the line with a bare diamond', () => {
    render(<ImpactBand items={['One', 'Two']} terminator />);
    const items = screen.getAllByRole('listitem');
    expect(items).toHaveLength(3);
    expect(items[1]).toHaveClass('middle');
    expect(items[2]).toHaveClass('end', 'empty');
  });

  it('shows key values with text, key values alone, and text alone', () => {
    render(<ImpactBand items={[{ value: '40%', text: 'Faster onboarding' }, { value: '300+' }, 'Adopted by 4 teams']} />);
    const items = screen.getAllByRole('listitem');
    expect(items[0]).toHaveTextContent('40%Faster onboarding');
    expect(items[1]).toHaveTextContent('300+');
    expect(items[2]).toHaveTextContent('Adopted by 4 teams');
  });

  it('accepts a title, a heading level, and can hide the title but keep the name', () => {
    const { rerender } = render(<ImpactBand title="Outcomes" level={2} items={['One']} />);
    expect(screen.getByRole('heading', { level: 2, name: 'Outcomes' })).toBeInTheDocument();
    rerender(<ImpactBand title="Outcomes" showTitle={false} items={['One']} />);
    expect(screen.queryByRole('heading')).not.toBeInTheDocument();
    expect(screen.getByRole('region', { name: 'Outcomes' })).toBeInTheDocument();
  });
});
