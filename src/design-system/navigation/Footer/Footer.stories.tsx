import type { Meta, StoryObj } from '@storybook/react-vite';
import { Footer } from './Footer';

const meta = {
  title: 'Navigation/Footer',
  component: Footer,
  parameters: { layout: 'fullscreen' },
  args: {
    name: 'Ximena Miranda',
    tagline: 'UX designer and researcher.',
    columns: [
      {
        title: 'Work',
        links: [
          { label: 'Peak', href: '/work/peak/' },
          { label: 'Scriven', href: '/work/scriven/' },
          { label: 'Entre-Parcelles', href: '/work/entre-parcelles/' },
        ],
      },
      {
        title: 'Elsewhere',
        links: [
          { label: 'LinkedIn', href: 'https://www.linkedin.com/in/xmiranda-phd-ux' },
          { label: 'Email', href: 'mailto:ximemira@gmail.com' },
        ],
      },
    ],
    note: 'Built to WCAG 2.2 AA. Some case-study sections are under NDA and shared on request.',
  },
} satisfies Meta<typeof Footer>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Mint: Story = {};
export const White: Story = { args: { tone: 'white' } };
export const ThreeColumns: Story = {
  args: {
    columns: [
      { title: 'Work', links: [{ label: 'Peak', href: '/work/peak/' }] },
      { title: 'About', links: [{ label: 'Bio', href: '/about/' }] },
      { title: 'Elsewhere', links: [{ label: 'LinkedIn', href: 'https://www.linkedin.com/' }] },
    ],
  },
};
export const WithoutNote: Story = { args: { note: undefined, tagline: undefined } };
