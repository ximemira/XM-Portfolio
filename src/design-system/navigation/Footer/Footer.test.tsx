import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Footer } from './Footer';

const columns = [
  { title: 'Work', links: [{ label: 'Peak', href: '/work/peak/' }] },
  { title: 'Elsewhere', links: [{ label: 'LinkedIn', href: 'https://www.linkedin.com/' }] },
];

describe('Footer', () => {
  it('is a contentinfo landmark with the name', () => {
    render(<Footer name="Ximena Miranda" columns={columns} />);
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    expect(screen.getByText('Ximena Miranda')).toBeInTheDocument();
  });

  it('renders each column as a named navigation with its links', () => {
    render(<Footer name="Ximena Miranda" columns={columns} />);
    expect(screen.getByRole('navigation', { name: 'Work' })).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Elsewhere' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Peak' })).toHaveAttribute('href', '/work/peak/');
  });

  it('shows the note only when given', () => {
    const { rerender } = render(<Footer name="X" columns={columns} note="Small print" />);
    expect(screen.getByText('Small print')).toBeInTheDocument();
    rerender(<Footer name="X" columns={columns} />);
    expect(screen.queryByText('Small print')).not.toBeInTheDocument();
  });
});
