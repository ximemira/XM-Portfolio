import type { Meta, StoryObj } from '@storybook/react-vite';
import { RailSection } from './RailSection';
import { Container } from '../Container';
import { Heading } from '../../primitives/Heading';
import { Text } from '../../primitives/Text';

const body = (
  <Container>
    <Heading level={3}>Benchmark: nobody scaffolds the first task.</Heading>
    <Text>Section content sits to the right of the rail, on the page grid.</Text>
  </Container>
);

const meta = {
  title: 'Layout/RailSection',
  component: RailSection,
  parameters: { layout: 'fullscreen' },
  args: { name: 'Exploration', children: body },
} satisfies Meta<typeof RailSection>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Yellow: Story = {};
export const WithSubLabel: Story = { args: { name: 'Overview', sub: '01' } };
export const MintRail: Story = { args: { name: 'Brand identity', tone: 'mint' } };
export const MintGround: Story = { args: { name: 'Testing', ground: 'mint' } };
export const MintGroundYellowRail: Story = { args: { name: 'Impact', ground: 'mint', sub: '06' } };
