import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EyebrowHeadline } from './EyebrowHeadline';

describe('EyebrowHeadline', () => {
  it('renders the headline as a level 2 heading by default', () => {
    render(<EyebrowHeadline topic="Onboarding" headline="Scaffolding cut time by half." />);
    expect(screen.getByRole('heading', { level: 2, name: 'Scaffolding cut time by half.' })).toBeInTheDocument();
  });

  it('can be the page opener (level 1)', () => {
    render(<EyebrowHeadline level={1} topic="Onboarding" headline="How might we help?" />);
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
  });

  it('shows the case label before the topic, and omits it when absent', () => {
    const { rerender } = render(<EyebrowHeadline caseLabel="Case study 1/3" topic="Peak" headline="H" />);
    expect(screen.getByText(/Case study 1\/3/)).toBeInTheDocument();
    rerender(<EyebrowHeadline topic="Peak" headline="H" />);
    expect(screen.queryByText(/Case study/)).not.toBeInTheDocument();
  });
});
