import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { RailSection } from './RailSection';

describe('RailSection', () => {
  it('is a labelled region named after the rail', () => {
    render(<RailSection name="Exploration">Content</RailSection>);
    expect(screen.getByRole('region', { name: 'Exploration' })).toBeInTheDocument();
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('hides the decorative rail from assistive tech', () => {
    render(
      <RailSection name="Testing" sub="05">
        Content
      </RailSection>,
    );
    const rail = screen.getByText('Testing').closest('[aria-hidden="true"]');
    expect(rail).not.toBeNull();
  });

  it('can be an anchor target for the Stepper', () => {
    render(
      <RailSection name="Definition" id="definition">
        Content
      </RailSection>,
    );
    expect(screen.getByRole('region', { name: 'Definition' })).toHaveAttribute('id', 'definition');
  });
});
