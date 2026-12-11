import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DiamondList } from './DiamondList';

describe('DiamondList', () => {
  it('is a list with one item per entry', () => {
    render(<DiamondList items={['One', 'Two', 'Three']} />);
    const list = screen.getByRole('list');
    expect(within(list).getAllByRole('listitem')).toHaveLength(3);
  });

  it('renders bold lead-ins', () => {
    render(<DiamondList items={[{ lead: 'Research.', text: 'Twelve interviews.' }]} />);
    expect(screen.getByText('Research.').tagName).toBe('STRONG');
    expect(screen.getByRole('listitem')).toHaveTextContent('Research. Twelve interviews.');
  });

  it('switches to an ordered list', () => {
    const { container } = render(<DiamondList ordered items={['First', 'Second']} />);
    expect(container.querySelector('ol')).not.toBeNull();
  });
});
