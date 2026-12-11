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
});
