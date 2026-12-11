import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { NavLink } from './NavLink';

describe('NavLink', () => {
  it('is a plain link when it is not the current page', () => {
    render(<NavLink href="/work/">Work</NavLink>);
    expect(screen.getByRole('link', { name: 'Work' })).not.toHaveAttribute('aria-current');
  });

  it('marks the current page for assistive tech', () => {
    render(
      <NavLink href="/work/" current>
        Work
      </NavLink>,
    );
    expect(screen.getByRole('link', { name: 'Work' })).toHaveAttribute('aria-current', 'page');
  });
});
