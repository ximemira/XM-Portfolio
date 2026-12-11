import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TimelineNode } from './TimelineNode';

function inList(node: React.ReactNode) {
  return render(<ol>{node}</ol>);
}

describe('TimelineNode', () => {
  it('is a list item, a middle node by default', () => {
    inList(<TimelineNode value="40%" text="Faster" />);
    expect(screen.getByRole('listitem')).toHaveClass('middle');
  });

  it.each(['start', 'middle', 'end'] as const)('can be a %s node', (position) => {
    inList(<TimelineNode position={position} text="x" />);
    expect(screen.getByRole('listitem')).toHaveClass(position);
  });

  it('shows a key value with its text', () => {
    inList(<TimelineNode value="40%" text="Faster onboarding" />);
    expect(screen.getByRole('listitem')).toHaveTextContent('40%Faster onboarding');
  });

  it('shows a key value on its own', () => {
    inList(<TimelineNode value="300+" />);
    expect(screen.getByRole('listitem')).toHaveTextContent('300+');
    expect(screen.getByRole('listitem').querySelectorAll('p')).toHaveLength(1);
  });

  it('shows text on its own', () => {
    inList(<TimelineNode text="Adopted by 4 teams" />);
    expect(screen.getByText('Adopted by 4 teams')).toBeInTheDocument();
  });

  it('is just a diamond with no content', () => {
    inList(<TimelineNode position="end" />);
    const node = screen.getByRole('listitem');
    expect(node).toBeEmptyDOMElement();
    expect(node).toHaveClass('empty');
  });
});
