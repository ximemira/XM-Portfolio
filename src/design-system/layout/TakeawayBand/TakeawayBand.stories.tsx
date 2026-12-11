import type { Meta, StoryObj } from '@storybook/react-vite';
import { TakeawayBand } from './TakeawayBand';

const meta = {
  title: 'Layout/TakeawayBand',
  component: TakeawayBand,
  parameters: { layout: 'fullscreen' },
  args: {
    items: [
      { lead: 'Test early with paper.', text: 'A five-minute paper test removed two screens before any code existed.' },
      { lead: 'Scaffold, do not simplify.', text: 'Users finished the long form once it was split into four phases.' },
      { lead: 'Bring evidence to compliance.', text: 'Follow-up testing turned a veto into a partnership.' },
      { lead: 'Write the rule once.', text: 'Four components replaced nineteen one-off variants.' },
    ],
  },
} satisfies Meta<typeof TakeawayBand>;
export default meta;

type Story = StoryObj<typeof meta>;

export const FourColumns: Story = {};
export const ThreeColumns: Story = {
  args: {
    items: [
      { lead: 'Test early.', text: 'Paper first.' },
      { lead: 'Scaffold.', text: 'Phases beat length.' },
      { lead: 'Write it once.', text: 'Components, not copies.' },
    ],
  },
};
