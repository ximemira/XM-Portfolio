import type { Meta, StoryObj } from '@storybook/react-vite';
import { NavLink } from './NavLink';

const meta = {
  title: 'Navigation/NavLink',
  component: NavLink,
  args: { href: '/work/', children: 'Work' },
} satisfies Meta<typeof NavLink>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Current: Story = { args: { current: true } };
export const OnMint: Story = { globals: { backgrounds: { value: 'mint' } } };
export const CurrentOnYellow: Story = { args: { current: true }, globals: { backgrounds: { value: 'yellow' } } };
