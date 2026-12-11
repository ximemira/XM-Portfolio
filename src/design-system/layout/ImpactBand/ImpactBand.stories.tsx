import type { Meta, StoryObj } from '@storybook/react-vite';
import { ImpactBand } from './ImpactBand';

const meta = {
  title: 'Layout/ImpactBand',
  component: ImpactBand,
  parameters: { layout: 'fullscreen' },
  args: {
    items: [
      'Completion rate up to 85% (N=25)',
      'Time on task down 50%',
      'Support tickets down 30% in 3 months',
      'Design system adopted by 4 teams',
    ],
  },
} satisfies Meta<typeof ImpactBand>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const FiveNodes: Story = {
  args: {
    items: ['85% completion (N=25)', '50% faster', '30% fewer tickets', '4 teams adopted', '1 shared framework'],
  },
};
export const CustomTitle: Story = { args: { title: 'Outcomes', level: 2 } };
