import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SkipLink } from './SkipLink';

describe('SkipLink', () => {
  it('links to the main landmark by default', () => {
    render(<SkipLink />);
    expect(screen.getByRole('link', { name: 'Skip to main content' })).toHaveAttribute('href', '#main');
  });

  it('accepts another target', () => {
    render(<SkipLink targetId="case-study">Skip to case study</SkipLink>);
    expect(screen.getByRole('link')).toHaveAttribute('href', '#case-study');
  });

});
