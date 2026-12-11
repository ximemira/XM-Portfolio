import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { NavBar } from './NavBar';

const props = {
  brand: { label: 'Ximena Miranda', href: '/' },
  links: [
    { label: 'Work', href: '/work/' },
    { label: 'About', href: '/about/' },
  ],
};

describe('NavBar', () => {
  it('has a banner, a named navigation, the brand link and every page link', () => {
    render(<NavBar {...props} />);
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ximena Miranda' })).toHaveAttribute('href', '/');
    expect(screen.getAllByRole('link')).toHaveLength(3);
  });

  it('marks only the link for the current page', () => {
    render(<NavBar {...props} currentHref="/work/" />);
    expect(screen.getByRole('link', { name: 'Work' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'About' })).not.toHaveAttribute('aria-current');
  });
});
