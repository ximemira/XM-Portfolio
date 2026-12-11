import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Text } from './Text';

describe('Text', () => {
  it('renders a paragraph by default', () => {
    const { container } = render(<Text>Hello</Text>);
    expect(container.querySelector('p')).toHaveTextContent('Hello');
  });

  it('can render inline as a span', () => {
    const { container } = render(<Text as="span">Inline</Text>);
    expect(container.querySelector('span')).toHaveTextContent('Inline');
  });

  it('marks the language of foreign passages', () => {
    render(<Text lang="es">Hola</Text>);
    expect(screen.getByText('Hola')).toHaveAttribute('lang', 'es');
  });

  it('can be heavy', () => {
    render(<Text strong>Figma</Text>);
    expect(screen.getByText('Figma')).toHaveClass('strong');
  });
});
