import type { Meta, StoryObj } from '@storybook/react-vite';
import { SummaryTable } from './SummaryTable';

const meta = {
  title: 'Patterns/SummaryTable',
  component: SummaryTable,
  args: {
    caption: 'Project summary',
    rows: [
      { key: 'Project', value: 'Sample project for a financial services client' },
      { key: 'My role', value: 'UX researcher and designer' },
      { key: 'Methods', value: 'Interviews, heuristic evaluation, usability testing' },
      { key: 'Tools', value: 'Figma, Mural, RStudio' },
    ],
  },
  parameters: { layout: 'padded' },
} satisfies Meta<typeof SummaryTable>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
export const OnMint: StoryObj<typeof meta> = { globals: { backgrounds: { value: 'mint' } } };
