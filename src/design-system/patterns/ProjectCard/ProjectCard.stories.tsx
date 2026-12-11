import type { Meta, StoryObj } from '@storybook/react-vite';
import { ProjectCard } from './ProjectCard';
import peak from '../../../assets/projects/peak.png?url';
import scrivenStill from '../../../assets/projects/scriven-still.png?url';
import scrivenMotion from '../../../assets/projects/scriven.gif?url';
import paperToWeb from '../../../assets/projects/paper-to-web.png?url';

const meta = {
  title: 'Patterns/ProjectCard',
  component: ProjectCard,
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story) => (
      <div style={{ width: 'min(100%, 860px)', height: 640 }}>
        <Story />
      </div>
    ),
  ],
  args: {
    href: '/work/peak/',
    index: '01',
    title: 'Peak Financial Group — KYC Forms Redesign',
    problem: '300+ forms drove errors, support calls, and compliance friction across a $13B asset management business.',
    impact: '40%',
    impactLabel: 'faster client onboarding',
    image: peak,
    alt: 'Peak Financial Group KYC form redesign screens',
  },
} satisfies Meta<typeof ProjectCard>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** The animated GIF fades in on hover and keyboard focus. Hidden under reduced motion. */
export const WithMotion: Story = {
  args: {
    href: '/work/scriven/',
    index: '03',
    title: 'Scriven 2026 — Event Vendor Discovery Tool',
    problem: "Event programs show what, when, and where — never help attendees decide what's worth their time or money.",
    impact: '<24 hrs',
    impactLabel: 'research to shipped tool',
    image: scrivenStill,
    motion: scrivenMotion,
    alt: 'Scriven 2026 vendor floor plan progressive web app',
  },
};

export const LongText: Story = {
  args: {
    href: '/work/from-paper-to-web/',
    index: '04',
    title: 'From Paper to Web — Livre défi de design',
    lang: 'fr',
    problem: 'A conference proceedings book rebuilt as a responsive editorial site, focused on readability, metadata access, and multimedia integration.',
    impact: '12',
    impactLabel: 'chapters shipped responsive',
    image: paperToWeb,
    alt: 'From Paper to Web responsive editorial site chapter covers',
  },
};
