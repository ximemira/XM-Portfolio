import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Container } from './Container';

describe('Container', () => {
  it('renders its children', () => {
    render(<Container>Hello</Container>);
    expect(screen.getByText('Hello')).toBeInTheDocument();
  });

  it('uses the page size by default and the capped size on request', () => {
    const { rerender } = render(<Container>Hello</Container>);
    expect(screen.getByText('Hello')).toHaveClass('page');
    rerender(<Container size="content">Hello</Container>);
    expect(screen.getByText('Hello')).toHaveClass('content');
  });
});
