import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TakeawayBand } from './TakeawayBand';

const items = [
  { lead: 'Test early.', text: 'Paper first.' },
  { lead: 'Scaffold.', text: 'Phases beat length.' },
  { lead: 'Write it once.', text: 'Components, not copies.' },
];

describe('TakeawayBand', () => {
  it('renders the title as a level 2 heading and one list item per takeaway', () => {
    render(<TakeawayBand items={items} />);
    expect(screen.getByRole('heading', { level: 2, name: 'Key takeaways' })).toBeInTheDocument();
    expect(within(screen.getByRole('list')).getAllByRole('listitem')).toHaveLength(3);
  });

  it('shows the lead before its sentence', () => {
    render(<TakeawayBand items={items} />);
    const first = screen.getAllByRole('listitem')[0];
    expect(first.textContent).toBe('Test early.Paper first.');
  });
});
