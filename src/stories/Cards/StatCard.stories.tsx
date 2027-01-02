import type { Meta, StoryObj } from '@storybook/react-vite';
import { Grid, StatCard, StatCardDescription, StatCardTitle, StatCardValue } from '@/index';

const meta = {
  title: 'UI/Cards/Stat Card',
  component: StatCard,
  subcomponents: { StatCardValue, StatCardTitle, StatCardDescription },
  tags: ['autodocs'],
  parameters: { a11y: { test: 'todo' } },
  argTypes: { asChild: { control: false } },
  args: { size: 'lg' },
  render: (args) => (
    <StatCard {...args}>
      <StatCardValue>39%</StatCardValue>
      <StatCardTitle>Example: homes with solar power</StatCardTitle>
      <StatCardDescription>In the villages of the project</StatCardDescription>
    </StatCard>
  ),
} satisfies Meta<typeof StatCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

const STATS = [
  { value: '120', title: 'Example: clinics', description: 'With electricity all day' },
  { value: '45', title: 'Example: schools', description: 'With a water point' },
  { value: '8K', title: 'Example: farmers', description: 'With training in the last year' },
];

/** Use a `Grid` for some numbers that belong together. Keep the text short, so that people can compare them. */
export const InGrid: Story = {
  render: () => (
    <Grid>
      {STATS.map(({ value, title, description }) => (
        <StatCard key={title}>
          <StatCardValue>{value}</StatCardValue>
          <StatCardTitle>{title}</StatCardTitle>
          <StatCardDescription>{description}</StatCardDescription>
        </StatCard>
      ))}
    </Grid>
  ),
};

/** Use `none` on both parts if the number should not change on hover. */
export const WithoutHover: Story = {
  args: { hoverColor: 'none' },
  render: (args) => (
    <StatCard {...args}>
      <StatCardValue hoverColor='none'>17</StatCardValue>
      <StatCardTitle>Sustainable Development Goals</StatCardTitle>
      <StatCardDescription>Agreed by all UN Member States in 2015</StatCardDescription>
    </StatCard>
  ),
};

/** Use `asChild` with a link inside to make the whole card one link. Say in the text where it goes, because every card changes on hover. */
export const WholeCardIsLink: Story = {
  render: (args) => (
    <StatCard {...args} asChild>
      <a href='https://www.undp.org/'>
        <StatCardValue>120</StatCardValue>
        <StatCardTitle>Example: clinics</StatCardTitle>
        <StatCardDescription>See all clinics with electricity</StatCardDescription>
      </a>
    </StatCard>
  ),
};
