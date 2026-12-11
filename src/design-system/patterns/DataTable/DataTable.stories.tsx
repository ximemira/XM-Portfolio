import type { Meta, StoryObj } from '@storybook/react-vite';
import { DataTable } from './DataTable';

const meta = {
  title: 'Patterns/DataTable',
  component: DataTable,
  args: {
    caption: 'Sample heuristic scores',
    headers: ['Heuristic', 'Benchmark', 'Redesign', 'Change'],
    rows: [
      ['Visibility of system status', '2.25', '4.25', '+2.00'],
      ['Error prevention', '3.75', '4.00', '+0.25'],
      ['Recognition over recall', '2.75', '4.50', '+1.75'],
    ],
  },
  parameters: { layout: 'padded' },
} satisfies Meta<typeof DataTable>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const EmphasisedResult: Story = { args: { emphasizeLastColumn: true } };
export const VisibleCaption: Story = { args: { captionVisible: true } };
export const OnTint: Story = { decorators: [(Story) => <div style={{ background: 'var(--mint-tint)', padding: 24 }}><Story /></div>] };
