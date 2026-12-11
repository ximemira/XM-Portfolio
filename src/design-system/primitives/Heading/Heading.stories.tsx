import type { Meta, StoryObj } from '@storybook/react-vite';
import { Heading } from './Heading';

const meta = {
  title: 'Primitives/Heading',
  component: Heading,
  args: { level: 2, children: 'Design choices aligned with available resources for best impact' },
  argTypes: { level: { control: 'inline-radio', options: [1, 2, 3, 4, 5, 6] } },
} satisfies Meta<typeof Heading>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Display: Story = { args: { level: 1, children: 'Ximena Miranda' } };
export const Hero: Story = { args: { level: 1, size: 'hero', children: 'Ximena Miranda' }, parameters: { layout: 'padded' } };
/** Level 2 in the outline, but styled like a display heading: level and size are independent. */
export const LevelAndSizeAreIndependent: Story = { args: { level: 2, size: 'display' } };
export const LabelSize: Story = { args: { level: 3, size: 'label', children: 'Critical insights' } };
export const FrenchTitle: Story = { args: { level: 2, lang: 'fr', children: 'Entre parcelles et portraits' } };
export const OnMint: Story = { globals: { backgrounds: { value: 'mint' } } };
export const OnYellow: Story = { globals: { backgrounds: { value: 'yellow' } } };
