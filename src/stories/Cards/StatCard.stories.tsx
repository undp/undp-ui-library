import type { Meta, StoryObj } from '@storybook/react-vite';
import type React from 'react';

import { StatCard, StatCardDescription, StatCardTitle, StatCardValue } from '@/index';

type PagePropsAndCustomArgs = React.ComponentProps<typeof StatCard>;

const meta: Meta<PagePropsAndCustomArgs> = {
  title: 'UI/Cards/Stat Card',
  component: StatCard,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['sm', 'base', 'lg', 'xl', 'full'],
      defaultValue: { summary: 'base' },
    },
  },
  args: {
    hoverColor: 'warning',
    size: 'base',
  },
  render: ({ ...args }, { globals: { theme, direction, language } }) => {
    return (
      <div
        dir={direction}
        className={`p-4 ${theme} ${language} ${
          theme === 'dark' ? 'bg-surface-2xl' : 'bg-primary-white'
        }`}
      >
        <StatCard {...args}>
          <StatCardValue>39</StatCardValue>
          <StatCardTitle>Percent</StatCardTitle>
          <StatCardDescription>Lorem ipsum dolor sit amet</StatCardDescription>
        </StatCard>
      </div>
    );
  },
};

export default meta;

type Story = StoryObj<typeof StatCard>;

export const Default: Story = {
  // The story starts at h4, so the heading order is wrong.
  parameters: { a11y: { test: 'todo' } },
};
