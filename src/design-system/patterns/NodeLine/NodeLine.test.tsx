import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { NodeLine } from './NodeLine';

const position = (li: HTMLElement) => ['start', 'middle', 'end'].find((p) => li.classList.contains(p));

describe('NodeLine', () => {
  it('is an ordered list with one item per node, in order', () => {
    render(<NodeLine items={['One', 'Two', 'Three']} />);
    expect(screen.getByRole('list')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem').map((li) => li.textContent)).toEqual(['One', 'Two', 'Three']);
  });

  it('makes the first a start node, the last an end node and the rest middle nodes', () => {
    render(<NodeLine items={['One', 'Two', 'Three']} />);
    expect(screen.getAllByRole('listitem').map(position)).toEqual(['start', 'middle', 'end']);
  });

  it('can close the line with a bare diamond', () => {
    render(<NodeLine items={['One', 'Two']} terminator />);
    const items = screen.getAllByRole('listitem');
    expect(items.map(position)).toEqual(['start', 'middle', 'end']);
    expect(items[2]).toHaveClass('empty');
  });

  it('shows key values with text, key values alone, and text alone', () => {
    render(<NodeLine items={[{ value: '40%', text: 'Faster' }, { value: '300+' }, 'Adopted by 4 teams']} />);
    const items = screen.getAllByRole('listitem');
    expect(items[0]).toHaveTextContent('40%Faster');
    expect(items[1]).toHaveTextContent('300+');
    expect(items[2]).toHaveTextContent('Adopted by 4 teams');
  });

  it('gives the line and every diamond one tone: white by default, ink on request', () => {
    const { rerender } = render(<NodeLine items={['One', 'Two']} terminator />);
    expect(screen.getAllByRole('listitem').every((li) => li.classList.contains('tone-white'))).toBe(true);
    rerender(<NodeLine items={['One', 'Two']} terminator tone="ink" />);
    expect(screen.getAllByRole('listitem').every((li) => li.classList.contains('tone-ink'))).toBe(true);
  });
});
