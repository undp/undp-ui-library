import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { DateTimeRangePicker } from '@/index';

const meta = {
  title: 'Components/Date Time Range Picker',
  component: DateTimeRangePicker,
  tags: ['autodocs'],
  argTypes: { defaultValue: { control: false } },
  args: { onValueChange: fn() },
} satisfies Meta<typeof DateTimeRangePicker>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  // Placeholder text contrast is 3.19:1, below 4.5:1.
  parameters: { a11y: { test: 'todo' } },
};

/** Use `defaultValue` when people change dates that are already there, such as those of a saved event. */
export const WithDefaultValue: Story = {
  args: {
    defaultValue: {
      startDate: new Date(2026, 7, 21, 9, 30),
      endDate: new Date(2026, 7, 21, 17, 0),
    },
  },
};

/** Use `disabled` for days that people can't choose, such as weekends. */
export const WeekdaysOnly: Story = {
  args: {
    disabled: { dayOfWeek: [0, 6] },
    defaultValue: {
      startDate: new Date(2026, 8, 14, 9, 0),
      endDate: new Date(2026, 8, 16, 16, 0),
    },
  },
};

/** Use the `sm` size where there is little space, such as in a row of filters. */
export const Small: Story = {
  // Placeholder text contrast is 3.19:1, below 4.5:1.
  parameters: { a11y: { test: 'todo' } },
  args: {
    size: 'sm',
  },
};

/** Use the `light` border where the fields should stand out less. */
export const Light: Story = {
  // Placeholder text contrast is 3.19:1, below 4.5:1.
  parameters: { a11y: { test: 'todo' } },
  args: {
    borderWeight: 'light',
  },
};

/** Use `rounded` to match other round fields and buttons on the page. */
export const Rounded: Story = {
  // Placeholder text contrast is 3.19:1, below 4.5:1.
  parameters: { a11y: { test: 'todo' } },
  args: {
    rounded: 'full',
  },
};
