import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  StatsPanel,
  StatsPanelCard,
  StatsPanelCardDescription,
  StatsPanelCardTitle,
  StatsPanelCardValue,
} from '@/index';

const STATS = [
  { value: '120', title: 'Example: clinics', description: 'With electricity all day' },
  { value: '45', title: 'Example: schools', description: 'With a water point' },
  { value: '8K', title: 'Example: farmers', description: 'With training in the last year' },
  { value: '39%', title: 'Example: homes', description: 'With solar power' },
];

const meta: Meta<typeof StatsPanel> = {
  title: 'UI/Stat Card Panel',
  component: StatsPanel,
  subcomponents: {
    StatsPanelCard,
    StatsPanelCardValue,
    StatsPanelCardTitle,
    StatsPanelCardDescription,
  },
  tags: ['autodocs'],
  parameters: { a11y: { test: 'todo' } },
  render: (args) => (
    <StatsPanel {...args}>
      {STATS.map(({ value, title, description }) => (
        <StatsPanelCard key={title}>
          <StatsPanelCardValue>{value}</StatsPanelCardValue>
          <StatsPanelCardTitle>{title}</StatsPanelCardTitle>
          <StatsPanelCardDescription>{description}</StatsPanelCardDescription>
        </StatsPanelCard>
      ))}
    </StatsPanel>
  ),
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use a `hoverImage` to show what the number is about, and a `hoverColor` that goes with the topic. */
export const HoverImage: Story = {
  render: (args) => (
    <StatsPanel {...args}>
      {STATS.slice(0, 2).map(({ value, title, description }) => (
        <StatsPanelCard
          key={title}
          className='@3xl:w-1/2'
          hoverColor='quaternary'
          hoverImage='https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800'
        >
          <StatsPanelCardValue>{value}</StatsPanelCardValue>
          <StatsPanelCardTitle>{title}</StatsPanelCardTitle>
          <StatsPanelCardDescription>{description}</StatsPanelCardDescription>
        </StatsPanelCard>
      ))}
    </StatsPanel>
  ),
};
