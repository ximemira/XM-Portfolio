import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Label } from './Label';

describe('Label', () => {
  it('keeps the text as written (CSS does the capitals, so screen readers do not spell it out)', () => {
    render(<Label>Impact</Label>);
    expect(screen.getByText('Impact')).toBeInTheDocument();
  });

  it('renders the requested element', () => {
    const { container } = render(<Label as="p">Aim</Label>);
    expect(container.querySelector('p')).toHaveTextContent('Aim');
  });
});
