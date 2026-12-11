import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Heading } from './Heading';

describe('Heading', () => {
  it('renders the semantic level it is given', () => {
    render(<Heading level={3}>Findings</Heading>);
    expect(screen.getByRole('heading', { level: 3, name: 'Findings' })).toBeInTheDocument();
  });

  it('keeps level and visual size independent', () => {
    render(
      <Heading level={2} size="display">
        Big but level two
      </Heading>,
    );
    const heading = screen.getByRole('heading', { level: 2 });
    expect(heading.className).toContain('display');
  });

  it('marks the language of foreign titles', () => {
    render(
      <Heading level={2} lang="fr">
        Entre parcelles et portraits
      </Heading>,
    );
    expect(screen.getByRole('heading')).toHaveAttribute('lang', 'fr');
  });
});
