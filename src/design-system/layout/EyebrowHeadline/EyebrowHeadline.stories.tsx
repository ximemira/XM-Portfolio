import type { Meta, StoryObj } from '@storybook/react-vite';
import { EyebrowHeadline } from './EyebrowHeadline';

const meta = {
  title: 'Layout/EyebrowHeadline',
  component: EyebrowHeadline,
  args: {
    caseLabel: 'Case study 2/3',
    topic: 'Onboarding redesign',
    headline: 'Scaffolding the form cut completion time by half.',
  },
} satisfies Meta<typeof EyebrowHeadline>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const PageOpener: Story = { args: { level: 1, headline: 'How might we help new users finish onboarding?' } };
export const WithoutCaseLabel: Story = { args: { caseLabel: undefined } };
export const French: Story = {
  args: { caseLabel: 'Étude de cas 1/3', topic: 'Entre-Parcelles', headline: 'Comment partager un jardin sans se connaître ?', lang: 'fr', level: 1 },
};
export const OnMint: Story = { globals: { backgrounds: { value: 'mint' } } };
export const OnYellow: Story = { globals: { backgrounds: { value: 'yellow' } } };
