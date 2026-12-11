import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Figure } from './Figure';

describe('Figure', () => {
  it('is a figure with a described image', () => {
    render(<Figure src="/a.png" alt="Paper prototype of the nav" />);
    expect(screen.getByRole('figure')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Paper prototype of the nav' })).toHaveAttribute('src', '/a.png');
  });

  it('shows the caption only when given, in the figcaption', () => {
    const { rerender } = render(<Figure src="/a.png" alt="Paper prototype" />);
    expect(screen.queryByText('Tested with 5 readers.')).not.toBeInTheDocument();
    rerender(<Figure src="/a.png" alt="Paper prototype" caption="Tested with 5 readers." />);
    expect(screen.getByText('Tested with 5 readers.').closest('figcaption')).not.toBeNull();
  });

  it('is true colour by default and duotone on request', () => {
    const { container, rerender } = render(<Figure src="/a.png" alt="x" />);
    expect(container.querySelector('.treatment-none')).not.toBeNull();
    rerender(<Figure src="/a.png" alt="x" treatment="duotone" />);
    expect(container.querySelector('.treatment-duotone')).not.toBeNull();
  });

  it('maps the ratio to a frame class, and fill to a covering frame', () => {
    const { container, rerender } = render(<Figure src="/a.png" alt="x" ratio="4/3" />);
    expect(container.querySelector('.ratio-4-3')).not.toBeNull();
    rerender(<Figure src="/a.png" alt="x" ratio="fill" />);
    expect(container.querySelector('.ratio-4-3')).toBeNull();
    expect(container.querySelector('figure')).toHaveClass('fill');
  });

  it('keeps the animated image decorative', () => {
    const { container } = render(<Figure src="/a.png" alt="Still" motion="/a.gif" />);
    expect(container.querySelector('img[aria-hidden="true"]')).toHaveAttribute('alt', '');
    expect(screen.getAllByRole('img')).toHaveLength(1);
  });
});
