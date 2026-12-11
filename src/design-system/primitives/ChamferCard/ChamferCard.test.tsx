import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ChamferCard } from './ChamferCard';

describe('ChamferCard', () => {
  it('renders its children', () => {
    render(<ChamferCard>Insight</ChamferCard>);
    expect(screen.getByText('Insight')).toBeInTheDocument();
  });

  it('can be a list item or an article', () => {
    const { container, rerender } = render(<ChamferCard as="article">A</ChamferCard>);
    expect(container.querySelector('article')).not.toBeNull();
    rerender(
      <ul>
        <ChamferCard as="li">B</ChamferCard>
      </ul>,
    );
    expect(screen.getByRole('listitem')).toHaveTextContent('B');
  });
});
