import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ProjectCard } from './ProjectCard';

const props = {
  href: '/work/peak/',
  index: '01',
  title: 'Peak: KYC Forms Redesign',
  problem: '300+ forms drove errors.',
  impact: '40%',
  impactLabel: 'Faster onboarding',
  image: '/peak.png',
  alt: 'KYC form screens',
};

describe('ProjectCard', () => {
  it('has one link for keyboard and screen readers: the title', () => {
    render(<ProjectCard {...props} />);
    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveAccessibleName('Peak: KYC Forms Redesign');
    expect(links[0]).toHaveAttribute('href', '/work/peak/');
  });

  it('makes the whole card clickable with a hidden cover link that is not a tab stop', () => {
    const { container } = render(<ProjectCard {...props} />);
    const cover = container.querySelector('a[aria-hidden="true"]');
    expect(cover).toHaveAttribute('href', '/work/peak/');
    expect(cover).toHaveAttribute('tabindex', '-1');
  });

  it('puts the title in a heading (level 3 by default, 2 on request)', () => {
    const { rerender } = render(<ProjectCard {...props} />);
    expect(screen.getByRole('heading', { level: 3 })).toBeInTheDocument();
    rerender(<ProjectCard {...props} level={2} />);
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
  });

  it('shows every part by default', () => {
    render(<ProjectCard {...props} />);
    expect(screen.getByRole('img', { name: 'KYC form screens' })).toBeInTheDocument();
    expect(screen.getByText('01')).toBeInTheDocument();
    expect(screen.getByText('300+ forms drove errors.')).toBeInTheDocument();
    expect(screen.getByText('40%')).toBeInTheDocument();
    expect(screen.getByText('Faster onboarding')).toBeInTheDocument();
    expect(screen.getByText(/View case study/)).toBeInTheDocument();
  });

  it.each([
    ['showImage', () => screen.queryByRole('img')],
    ['showIndex', () => screen.queryByText('01')],
    ['showProblem', () => screen.queryByText('300+ forms drove errors.')],
    ['showImpact', () => screen.queryByText('40%')],
    ['showCta', () => screen.queryByText(/View case study/)],
  ] as const)('hides a part with %s={false} and keeps the rest', (flag, find) => {
    render(<ProjectCard {...props} {...{ [flag]: false }} />);
    expect(find()).not.toBeInTheDocument();
    expect(screen.getByRole('heading')).toBeInTheDocument();
  });

  it('keeps the animated image decorative, and can switch it off', () => {
    const { container, rerender } = render(<ProjectCard {...props} motion="/peak.gif" />);
    expect(container.querySelector('img[aria-hidden="true"]')).toHaveAttribute('alt', '');
    expect(screen.getAllByRole('img')).toHaveLength(1);
    rerender(<ProjectCard {...props} motion="/peak.gif" showMotion={false} />);
    expect(container.querySelector('img[aria-hidden="true"]')).toBeNull();
  });

  it('is a hover group, so the image and the arrow react together', () => {
    render(<ProjectCard {...props} />);
    expect(screen.getByRole('article')).toHaveAttribute('data-hover-group');
  });

  it('can be stacked', () => {
    render(<ProjectCard {...props} layout="stacked" />);
    expect(screen.getByRole('article')).toHaveClass('stacked');
  });
});
