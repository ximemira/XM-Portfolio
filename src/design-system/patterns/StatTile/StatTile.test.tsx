import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StatTile } from './StatTile';

describe('StatTile', () => {
  it('reads as the number followed by its label', () => {
    const { container } = render(<StatTile value="85%" label="Completion rate" />);
    expect(container).toHaveTextContent('85%Completion rate');
    expect(screen.getByText('85%')).toBeInTheDocument();
  });

  it('can drop the box and put the label beside the number', () => {
    const { container } = render(<StatTile value="40%" label="Faster onboarding" tone="none" layout="inline" />);
    expect(container.firstChild).toHaveClass('none');
    expect(container).toHaveTextContent('40%Faster onboarding');
  });

  it('can show the number alone', () => {
    const { container } = render(<StatTile value="300+" tone="none" />);
    expect(container).toHaveTextContent('300+');
    expect(container.querySelectorAll('p')).toHaveLength(1);
  });
});
