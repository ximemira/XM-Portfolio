import type { Meta, StoryObj } from '@storybook/react-vite';
import { Container } from './Container';
import { Text } from '../../primitives/Text';

const meta = {
  title: 'Layout/Container',
  component: Container,
  parameters: { layout: 'fullscreen' },
  args: { children: <Text>Text starts exactly on the page margin, flush-left, on both sizes.</Text> },
} satisfies Meta<typeof Container>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Page: Story = {};
export const Content: Story = { args: { size: 'content' } };
export const OnMint: Story = { globals: { backgrounds: { value: 'mint' } } };
