import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DuotoneImage } from './DuotoneImage';

describe('DuotoneImage', () => {
  it('is a figure with a described image', () => {
    render(<DuotoneImage src="/a.png" alt="Paper prototype of the nav" />);
    expect(screen.getByRole('figure')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Paper prototype of the nav' })).toHaveAttribute('src', '/a.png');
  });

  it('shows the caption only when given, and puts it in the figcaption', () => {
    const { rerender } = render(<DuotoneImage src="/a.png" alt="Paper prototype" />);
    expect(screen.queryByText('Tested with 5 readers.')).not.toBeInTheDocument();
    rerender(<DuotoneImage src="/a.png" alt="Paper prototype" caption="Tested with 5 readers." />);
    expect(screen.getByText('Tested with 5 readers.').closest('figcaption')).not.toBeNull();
  });

  it('maps the ratio to a frame class', () => {
    const { container } = render(<DuotoneImage src="/a.png" alt="x" ratio="4/3" />);
    expect(container.querySelector('.ratio-4-3')).not.toBeNull();
  });
});
