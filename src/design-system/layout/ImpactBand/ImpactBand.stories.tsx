import type { Meta, StoryObj } from '@storybook/react-vite';
import { ImpactBand } from './ImpactBand';

const meta = {
  title: 'Layout/ImpactBand',
  component: ImpactBand,
  parameters: { layout: 'fullscreen' },
  argTypes: {
    showTitle: { control: 'boolean' },
    terminator: { control: 'boolean' },
    titleSize: { control: 'inline-radio', options: ['h3', 'label'] },
    tone: { control: 'inline-radio', options: ['white', 'ink'] },
  },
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

/** Text only: the Overview section's "My impact" band. */
export const TextOnly: Story = {};

/** Key value and text: the landing page's "By the numbers" band, closed by a bare diamond. */
export const NumbersWithText: Story = {
  args: {
    title: 'By the numbers',
    titleSize: 'label',
    level: 2,
    terminator: true,
    items: [
      { value: '40%', text: 'Faster client onboarding (Peak Financial Group)' },
      { value: '80+', text: 'Component design system owned and maintained' },
      { value: '300+', text: 'Financial forms redesigned into one scalable system' },
      { value: '10+ yrs', text: 'Across design, research and creative fields, in 3 languages' },
    ],
  },
};

/** Key values alone. */
export const ValuesOnly: Story = {
  args: { items: [{ value: '40%' }, { value: '80+' }, { value: '300+' }, { value: '10+ yrs' }] },
};

/** Any mix of the three is allowed in one band. */
export const Mixed: Story = {
  args: { items: [{ value: '85%', text: 'Completion rate (N=25)' }, { value: '−50%' }, 'Design system adopted by 4 teams', { value: '3', text: 'Languages' }] },
};

/** Ink (black) line and diamonds. */
export const InkLine: Story = { args: { tone: 'ink' } };
export const WithoutTitle: Story = { args: { showTitle: false } };
export const CustomTitle: Story = { args: { title: 'Outcomes', level: 2 } };
