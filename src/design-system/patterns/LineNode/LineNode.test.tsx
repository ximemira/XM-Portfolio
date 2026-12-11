import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LineNode } from './LineNode';

function inList(node: React.ReactNode) {
  return render(<ol>{node}</ol>);
}

describe('LineNode', () => {
  it('is a list item, a middle node by default', () => {
    inList(<LineNode value="40%" text="Faster" />);
    expect(screen.getByRole('listitem')).toHaveClass('middle');
  });

  it.each(['start', 'middle', 'end'] as const)('can be a %s node', (position) => {
    inList(<LineNode position={position} text="x" />);
    expect(screen.getByRole('listitem')).toHaveClass(position);
  });

  it('shows a key value with its text', () => {
    inList(<LineNode value="40%" text="Faster onboarding" />);
    expect(screen.getByRole('listitem')).toHaveTextContent('40%Faster onboarding');
  });

  it('shows a key value on its own', () => {
    inList(<LineNode value="300+" />);
    expect(screen.getByRole('listitem')).toHaveTextContent('300+');
    expect(screen.getByRole('listitem').querySelectorAll('p')).toHaveLength(1);
  });

  it('shows text on its own', () => {
    inList(<LineNode text="Adopted by 4 teams" />);
    expect(screen.getByText('Adopted by 4 teams')).toBeInTheDocument();
  });

  it('is just a diamond with no content', () => {
    inList(<LineNode position="end" />);
    const node = screen.getByRole('listitem');
    expect(node).toBeEmptyDOMElement();
    expect(node).toHaveClass('empty');
  });

  it('gives an end node with content a second diamond, and no other node', () => {
    const { container, rerender } = render(
      <ol>
        <LineNode position="end" value="10+ yrs" />
      </ol>,
    );
    expect(container.querySelectorAll('.endMarker')).toHaveLength(1);
    expect(container.querySelector('.endMarker')).toHaveAttribute('aria-hidden', 'true');
    rerender(
      <ol>
        <LineNode position="start" value="10+ yrs" />
        <LineNode position="middle" value="10+ yrs" />
      </ol>,
    );
    expect(container.querySelectorAll('.endMarker')).toHaveLength(0);
  });

  it('keeps a bare terminator as a single diamond', () => {
    const { container } = inList(<LineNode position="end" />);
    expect(container.querySelectorAll('.endMarker')).toHaveLength(0);
  });

  it('is white by default and can be ink', () => {
    const { rerender } = inList(<LineNode text="x" />);
    expect(screen.getByRole('listitem')).toHaveClass('tone-white');
    rerender(
      <ol>
        <LineNode text="x" tone="ink" />
      </ol>,
    );
    expect(screen.getByRole('listitem')).toHaveClass('tone-ink');
  });
});
