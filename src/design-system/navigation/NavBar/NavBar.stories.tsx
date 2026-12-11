import type { Meta, StoryObj } from '@storybook/react-vite';
import { NavBar } from './NavBar';

const meta = {
  title: 'Navigation/NavBar',
  component: NavBar,
  parameters: { layout: 'fullscreen' },
  args: {
    brand: { label: 'Ximena Miranda', href: '/' },
    links: [
      { label: 'Work', href: '/work/' },
      { label: 'About', href: '/about/' },
      { label: 'Contact', href: '/contact/' },
    ],
  },
} satisfies Meta<typeof NavBar>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const CurrentPage: Story = { args: { currentHref: '/work/' } };
export const OnMint: Story = { args: { currentHref: '/about/' }, globals: { backgrounds: { value: 'mint' } } };
