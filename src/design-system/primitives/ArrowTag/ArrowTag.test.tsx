import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ArrowTag } from './ArrowTag';

describe('ArrowTag', () => {
  it('renders its text as plain inline text (not interactive)', () => {
    render(<ArrowTag>Figma</ArrowTag>);
    expect(screen.getByText('Figma')).toBeInTheDocument();
    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('applies the requested tone', () => {
    render(<ArrowTag tone="mint">Tool</ArrowTag>);
    expect(screen.getByText('Tool').className).toContain('mint');
  });

  it('can add a decorative arrow', () => {
    const { container } = render(<ArrowTag arrow>View case study</ArrowTag>);
    expect(container.querySelector('[aria-hidden="true"]')).toHaveTextContent('→');
  });
});
