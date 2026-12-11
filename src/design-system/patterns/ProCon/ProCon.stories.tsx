import type { Meta, StoryObj } from '@storybook/react-vite';
import { ProCon } from './ProCon';

const meta = {
  title: 'Patterns/ProCon',
  component: ProCon,
  args: {
    pros: ['Shows the full flow on one screen', 'Works offline'],
    cons: ['No export to CSV', 'Search ignores accents'],
  },
  parameters: { layout: 'padded' },
} satisfies Meta<typeof ProCon>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const OnlyPros: Story = { args: { cons: [] } };
export const OnlyCons: Story = { args: { pros: [] } };
/** On tint, the surface a comparison panel sits on. */
export const OnTint: Story = { decorators: [(Story) => <div style={{ background: 'var(--mint-tint)', padding: 24 }}><Story /></div>] };
