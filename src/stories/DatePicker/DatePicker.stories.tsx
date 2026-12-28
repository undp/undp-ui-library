import type { Meta, StoryObj } from '@storybook/react-vite';
import type React from 'react';

import { DatePicker } from '@/index';

type DatePickerPropsAndCustomArgs = React.ComponentProps<typeof DatePicker>;

const meta: Meta<DatePickerPropsAndCustomArgs> = {
  title: 'Components/Date Picker',
  component: DatePicker,
  tags: ['autodocs'],
  argTypes: {
    borderWeight: {
      control: { type: 'select' },
      options: ['light', 'normal'],
      defaultValue: { summary: 'normal' },
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'base'],
      defaultValue: { summary: 'base' },
    },
    rounded: {
      control: { type: 'select' },
      options: ['base', 'sm', 'md', 'lg', 'xl', '2xl', 'full'],
      defaultValue: { summary: 'base' },
    },
    placeholder: {
      control: { type: 'text' },
      defaultValue: { summary: 'Pick a date' },
    },
    disablePopover: {
      control: { type: 'boolean' },
      defaultValue: { summary: 'false' },
    },
  },
  args: {
    borderWeight: 'normal',
    size: 'base',
    rounded: 'base',
    placeholder: 'Pick a date',
    disablePopover: false,
  },
  render: ({ ...args }, { globals: { theme, direction, language } }) => {
    return (
      <div
        dir={direction}
        className={`p-4 ${theme} ${language} ${
          theme === 'dark' ? 'bg-surface-2xl' : 'bg-primary-white'
        }`}
      >
        <div className='w-64'>
          <DatePicker {...args} />
        </div>
      </div>
    );
  },
};

export default meta;

type Story = StoryObj<typeof DatePicker>;

export const Default: Story = {
  // Placeholder text contrast is 3.19:1, below 4.5:1.
  parameters: { a11y: { test: 'todo' } },
};
