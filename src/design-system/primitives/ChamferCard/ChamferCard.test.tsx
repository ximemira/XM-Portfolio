import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ChamferCard } from './ChamferCard';

describe('ChamferCard', () => {
  it('renders its children', () => {
    render(<ChamferCard>Insight</ChamferCard>);
    expect(screen.getByText('Insight')).toBeInTheDocument();
  });

  it('has no hover feedback by default and a yellow one on request', () => {
    const { container, rerender } = render(<ChamferCard>A</ChamferCard>);
    expect(container.firstChild).toHaveClass('hover-none');
    rerender(<ChamferCard hover="yellow">A</ChamferCard>);
    expect(container.firstChild).toHaveClass('hover-yellow');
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
