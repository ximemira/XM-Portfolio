import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Stepper } from './Stepper';

const steps = [
  { label: 'Overview', href: '#overview' },
  { label: 'Exploration', href: '#exploration' },
  { label: 'Impact', href: '#impact' },
];

describe('Stepper', () => {
  it('is a named navigation landmark with one link per step', () => {
    render(<Stepper steps={steps} />);
    expect(screen.getByRole('navigation', { name: 'Case study sections' })).toBeInTheDocument();
    expect(screen.getAllByRole('link')).toHaveLength(3);
  });

  it('marks only the active step with aria-current="step"', () => {
    render(<Stepper steps={steps} activeIndex={1} />);
    const links = screen.getAllByRole('link');
    expect(links[0]).not.toHaveAttribute('aria-current');
    expect(links[1]).toHaveAttribute('aria-current', 'step');
    expect(links[2]).not.toHaveAttribute('aria-current');
  });

  it('moves focus with the arrow keys, Home and End, and stops at the ends', async () => {
    const user = userEvent.setup();
    render(<Stepper steps={steps} />);
    const [first, second, last] = screen.getAllByRole('link');
    first.focus();
    await user.keyboard('{ArrowRight}');
    expect(second).toHaveFocus();
    await user.keyboard('{End}');
    expect(last).toHaveFocus();
    await user.keyboard('{ArrowRight}');
    expect(last).toHaveFocus();
    await user.keyboard('{Home}');
    expect(first).toHaveFocus();
    await user.keyboard('{ArrowLeft}');
    expect(first).toHaveFocus();
  });
});
