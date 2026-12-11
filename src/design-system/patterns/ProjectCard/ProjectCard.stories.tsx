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
    (Story, { args }) => (
      <div style={{ width: 'min(100%, 860px)', height: args.layout === 'stacked' ? 'auto' : 640 }}>
        <Story />
      </div>
    ),
  ],
  // Every part has a switch in the Controls panel: turn parts on and off to see the card at each level of detail.
  argTypes: {
    showImage: { control: 'boolean' },
    showMotion: { control: 'boolean' },
    showIndex: { control: 'boolean' },
    showProblem: { control: 'boolean' },
    showImpact: { control: 'boolean' },
    showCta: { control: 'boolean' },
    layout: { control: 'inline-radio', options: ['overlay', 'stacked'] },
  },
  args: {
    href: '/work/scriven/',
    index: '03',
    title: 'Scriven 2026 — Event Vendor Discovery Tool',
    problem: "Event programs show what, when, and where — never help attendees decide what's worth their time or money.",
    impact: '<24 hrs',
    impactLabel: 'Research to shipped tool',
    cta: 'View case study',
    image: scrivenStill,
    alt: 'Scriven 2026 vendor floor plan progressive web app',
    motion: scrivenMotion,
    showImage: true,
    showMotion: true,
    showIndex: true,
    showProblem: true,
    showImpact: true,
    showCta: true,
    layout: 'overlay',
  },
} satisfies Meta<typeof ProjectCard>;
export default meta;

type Story = StoryObj<typeof meta>;

/** The landing page card: everything on. Hover or tab to it to see the zoom, the GIF and the arrow nudge. */
export const Full: Story = {};

/** Title only: for a dense list. */
export const TitleOnly: Story = {
  args: { showIndex: false, showProblem: false, showImpact: false, showCta: false },
};

export const WithoutProblem: Story = { args: { showProblem: false } };
export const WithoutImpact: Story = { args: { showImpact: false } };
export const WithoutCta: Story = { args: { showCta: false } };
export const StillImageOnly: Story = { args: { showMotion: false } };

/** No image: the caption card alone, for text-only entries. */
export const NoImage: Story = { args: { showImage: false }, decorators: [(Story) => <div style={{ width: 'min(100%, 560px)' }}><Story /></div>] };

/** Image above, caption below: for lists and "related work". */
export const Stacked: Story = {
  args: { layout: 'stacked', href: '/work/peak/', index: '01', title: 'Peak Financial Group — KYC Forms Redesign', problem: '300+ forms drove errors, support calls, and compliance friction across a $13B asset management business.', impact: '40%', impactLabel: 'Faster client onboarding', image: peak, alt: 'Peak Financial Group KYC form redesign screens', motion: undefined },
};

export const StackedTitleOnly: Story = {
  args: { ...Stacked.args, showIndex: false, showProblem: false, showImpact: false, showCta: false },
};

export const FrenchTitle: Story = {
  args: { href: '/work/from-paper-to-web/', index: '04', title: 'From Paper to Web — Livre défi de design', lang: 'fr', impact: '12', impactLabel: 'Chapters shipped responsive', image: paperToWeb, alt: 'From Paper to Web responsive editorial site chapter covers', motion: undefined },
};
