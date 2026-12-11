import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ProjectCard } from './ProjectCard';

const props = {
  href: '/work/peak/',
  index: '01',
  title: 'Peak: KYC Forms Redesign',
  problem: '300+ forms drove errors.',
  impact: '40%',
  impactLabel: 'faster onboarding',
  image: '/peak.png',
  alt: 'KYC form screens',
};

describe('ProjectCard', () => {
  it('is one link, named by the title, to the case study', () => {
    render(<ProjectCard {...props} />);
    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveAccessibleName('Peak: KYC Forms Redesign');
    expect(links[0]).toHaveAttribute('href', '/work/peak/');
  });

  it('puts the title in a heading (level 3 by default, 2 on request)', () => {
    const { rerender } = render(<ProjectCard {...props} />);
    expect(screen.getByRole('heading', { level: 3 })).toBeInTheDocument();
    rerender(<ProjectCard {...props} level={2} />);
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
  });

  it('describes the still image and shows the problem and the number', () => {
    render(<ProjectCard {...props} />);
    expect(screen.getByRole('img', { name: 'KYC form screens' })).toBeInTheDocument();
    expect(screen.getByText('300+ forms drove errors.')).toBeInTheDocument();
    expect(screen.getByText('40%')).toBeInTheDocument();
    expect(screen.getByText('faster onboarding')).toBeInTheDocument();
  });

  it('keeps the animated image decorative', () => {
    const { container } = render(<ProjectCard {...props} motion="/peak.gif" />);
    const decorative = container.querySelector('img[aria-hidden="true"]');
    expect(decorative).toHaveAttribute('alt', '');
    expect(screen.getAllByRole('img')).toHaveLength(1);
  });

  it('does not announce the visual call to action as a second link', () => {
    render(<ProjectCard {...props} cta="Read it" />);
    expect(screen.queryByRole('link', { name: /Read it/ })).not.toBeInTheDocument();
  });
});
