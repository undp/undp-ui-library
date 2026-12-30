import type { Meta, StoryObj } from '@storybook/react-vite';
import { Container, Grid, GridItem, H4, P } from '@/index';

const TOPICS = [
  { title: 'Climate', text: 'Plans for hotter summers.' },
  { title: 'Energy', text: 'Solar power for clinics.' },
  { title: 'Governance', text: 'Fair and open elections.' },
  { title: 'Nature', text: 'Forests, rivers and coasts.' },
];

const box = ({ title, text }: (typeof TOPICS)[number]) => (
  <Container key={title} backgroundColor='surface'>
    <H4>{title}</H4>
    <P marginBottom='none'>{text}</P>
  </Container>
);

const meta: Meta<typeof Grid> = {
  title: 'Components/Grid',
  component: Grid,
  subcomponents: { GridItem },
  tags: ['autodocs'],
  argTypes: { noOfCol: { control: 'object' } },
  args: { noOfCol: { base: 1, sm: 2, md: 3 } },
  render: (args) => <Grid {...args}>{TOPICS.map(box)}</Grid>,
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use a `GridItem` with `noOfColSpan` for an item that is more important than the others. */
export const WideItem: Story = {
  args: { noOfCol: { base: 1, md: 3 }, gap: '32px' },
  render: (args) => (
    <Grid {...args}>
      <GridItem noOfColSpan={{ base: 1, md: 2 }}>{box(TOPICS[0])}</GridItem>
      {box(TOPICS[1])}
    </Grid>
  ),
};
