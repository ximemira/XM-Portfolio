import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { IconBadge } from './IconBadge';

describe('IconBadge', () => {
  it('shows the caption and hides the icon from assistive tech', () => {
    const { container } = render(<IconBadge icon={<svg data-testid="icon" />} label="Research" />);
    expect(screen.getByText('Research')).toBeInTheDocument();
    expect(container.querySelector('[aria-hidden="true"]')).toContainElement(screen.getByTestId('icon'));
  });

  it('renders without a caption', () => {
    render(<IconBadge icon={<svg data-testid="icon" />} />);
    expect(screen.getByTestId('icon')).toBeInTheDocument();
  });
});
