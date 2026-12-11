import type { Meta, StoryObj } from '@storybook/react-vite';
import { HighlightFrame } from './HighlightFrame';
import peak from '../../../assets/projects/peak.png?url';

const meta = {
  title: 'Media/HighlightFrame',
  component: HighlightFrame,
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <div style={{ position: 'relative', width: 'min(100%, 640px)' }}>
        <img src={peak} alt="Redesigned KYC form with a progress timeline" style={{ width: '100%' }} />
        <Story />
      </div>
    ),
  ],
  args: { top: 8, left: 6, width: 40, height: 22 },
} satisfies Meta<typeof HighlightFrame>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Decorative: Story = {};
export const Labelled: Story = { args: { label: 'Progress timeline', rotate: -4 } };
export const Straight: Story = { args: { rotate: 0, top: 40, left: 30, width: 35, height: 30 } };
