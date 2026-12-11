import type { Meta, StoryObj } from '@storybook/react-vite';
import { StatTile } from './StatTile';

const meta = {
  title: 'Patterns/StatTile',
  component: StatTile,
  args: { value: '85%', label: 'Completion rate' },
} satisfies Meta<typeof StatTile>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Yellow: Story = {};
export const Mint: Story = { args: { tone: 'mint', value: '+0.8', label: 'Aesthetic appeal' } };
export const Tint: Story = { args: { tone: 'tint', value: '3.2/5', label: 'Overall engagement' } };
export const NoBox: Story = { args: { tone: 'none', value: '40%', label: 'Faster onboarding' } };
/** Label beside the number in small caps: the form used inside a ProjectCard. */
export const Inline: Story = { args: { tone: 'none', layout: 'inline', value: '<24 hrs', label: 'Research to shipped tool' } };
export const InlineOnMint: Story = { args: { tone: 'none', layout: 'inline', value: '80%', label: 'Unassisted completion' }, globals: { backgrounds: { value: 'mint' } } };
/** A key value on its own, no label. */
export const ValueOnly: Story = { args: { tone: 'none', label: undefined, value: '300+' } };
export const Row: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 24 }}>
      <StatTile value="85%" label="Completion rate" />
      <StatTile value="3.2/5" label="Engagement" tone="tint" />
      <StatTile value="N=25" label="Participants" tone="mint" />
    </div>
  ),
  parameters: { layout: 'padded' },
};
