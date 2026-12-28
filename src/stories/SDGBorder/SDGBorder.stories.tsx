import type { Meta, StoryObj } from '@storybook/react-vite';
import type React from 'react';

import { SDGBorder } from '@/index';

type PagePropsAndCustomArgs = React.ComponentProps<typeof SDGBorder>;

const meta: Meta<PagePropsAndCustomArgs> = {
  title: 'UI/SDG Border',
  component: SDGBorder,
  tags: ['autodocs'],
  argTypes: { barClassName: { control: { type: 'text' } } },
  args: { sdgList: undefined },
  render: ({ ...args }, { globals: { theme, direction, language } }) => (
    <div
      dir={direction}
      className={`p-4 ${theme} ${language} ${
        theme === 'dark' ? 'bg-surface-2xl' : 'bg-primary-white'
      }`}
    >
      <SDGBorder {...args} />
    </div>
  ),
};

export default meta;

type Story = StoryObj<typeof SDGBorder>;

export const Default: Story = {};
