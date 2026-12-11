import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { HighlightFrame } from './HighlightFrame';

const box = { top: 10, left: 20, width: 30, height: 40 };

describe('HighlightFrame', () => {
  it('is hidden from assistive tech when it has no label', () => {
    const { container } = render(<HighlightFrame {...box} />);
    expect(container.firstChild).toHaveAttribute('aria-hidden', 'true');
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('becomes a labelled image when a label is given', () => {
    render(<HighlightFrame {...box} label="Progress timeline" />);
    expect(screen.getByRole('img', { name: 'Progress timeline' })).toBeInTheDocument();
  });

  it('passes position, size and tilt as CSS variables', () => {
    const { container } = render(<HighlightFrame {...box} rotate={-4} />);
    const el = container.firstChild as HTMLElement;
    expect(el.style.getPropertyValue('--hf-top')).toBe('10%');
    expect(el.style.getPropertyValue('--hf-width')).toBe('30%');
    expect(el.style.getPropertyValue('--hf-rotate')).toBe('-4deg');
  });
});
