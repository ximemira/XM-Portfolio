import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Link } from './Link';

describe('Link', () => {
  it('renders a link to the href', () => {
    render(<Link href="/work/">Work</Link>);
    expect(screen.getByRole('link', { name: 'Work' })).toHaveAttribute('href', '/work/');
  });

  it('announces external links and protects the opener', () => {
    render(
      <Link href="https://example.com" external>
        Example
      </Link>,
    );
    const link = screen.getByRole('link', { name: 'Example, opens in a new tab' });
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });
});
