import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StatTile } from './StatTile';

describe('StatTile', () => {
  it('reads as the number followed by its label', () => {
    const { container } = render(<StatTile value="85%" label="Completion rate" />);
    expect(container).toHaveTextContent('85%Completion rate');
    expect(screen.getByText('85%')).toBeInTheDocument();
  });
});
