import type { Meta, StoryObj } from '@storybook/react-vite';
import { Grid, GridItem } from './Grid';
import { Container } from '../Container';
import { Heading } from '../../primitives/Heading';
import { Text } from '../../primitives/Text';

const meta = {
  title: 'Layout/Grid',
  component: Grid,
  parameters: { layout: 'fullscreen' },
  args: { children: null },
} satisfies Meta<typeof Grid>;
export default meta;

type Story = StoryObj<typeof meta>;

/** Unequal split: the heavy element (type) takes 7 columns, the supporting text 5. */
export const SevenFive: Story = {
  render: (args) => (
    <Container>
      <Grid {...args}>
        <GridItem span={7}>
          <Heading level={2}>Findings state conclusions, not topics.</Heading>
        </GridItem>
        <GridItem span={5}>
          <Text>Supporting text sits on the right five columns and stays flush-left.</Text>
        </GridItem>
      </Grid>
    </Container>
  ),
};

/** `start` leaves an empty column: white space is structure. */
export const EmptyColumnLeft: Story = {
  render: (args) => (
    <Container>
      <Grid {...args}>
        <GridItem span={8} start={3}>
          <Text>This block starts on column 3, so two columns stay empty on the left.</Text>
        </GridItem>
      </Grid>
    </Container>
  ),
};

export const ThreeColumns: Story = {
  render: (args) => (
    <Container>
      <Grid {...args}>
        {['Background', 'Problem', 'Aim'].map((t) => (
          <GridItem key={t} span={4}>
            <Heading level={3}>{t}</Heading>
            <Text>One short paragraph.</Text>
          </GridItem>
        ))}
      </Grid>
    </Container>
  ),
};

export const OnMint: Story = {
  ...SevenFive,
  globals: { backgrounds: { value: 'mint' } },
};
