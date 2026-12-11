import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Stack } from './Stack';

describe('Stack', () => {
  it('renders its children in order', () => {
    render(
      <Stack>
        <span>One</span>
        <span>Two</span>
      </Stack>,
    );
    expect(screen.getAllByText(/One|Two/).map((el) => el.textContent)).toEqual(['One', 'Two']);
  });

  it('maps its props to classes', () => {
    const { container } = render(
      <Stack direction="row" gap={3} align="baseline" wrap>
        x
      </Stack>,
    );
    expect(container.firstChild).toHaveClass('row', 'gap-3', 'align-baseline', 'wrap');
  });

  it('keeps list semantics when it is a list', () => {
    render(
      <Stack as="ul">
        <li>One</li>
        <li>Two</li>
      </Stack>,
    );
    expect(screen.getByRole('list')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
  });
});
