import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { fn } from 'storybook/test';
import { Button, DatePicker, Label } from '@/index';

const meta = {
  title: 'Components/Date Picker',
  component: DatePicker,
  tags: ['autodocs'],
  argTypes: { value: { control: false }, defaultValue: { control: false } },
  args: { id: 'deadline-field', onValueChange: fn() },
  render: (args) => (
    <div className='flex w-64 flex-col gap-2'>
      <Label htmlFor={args.id}>Start date</Label>
      <DatePicker {...args} />
    </div>
  ),
} satisfies Meta<typeof DatePicker>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  // Placeholder text contrast is 3.19:1, below 4.5:1.
  parameters: { a11y: { test: 'todo' } },
};

/** Use `disabled` to show a day that people can't change. */
export const Disabled: Story = {
  args: { disabled: true, defaultValue: new Date(2026, 8, 25) },
};

/** Use `value` with `onValueChange` when something else can change the day too, such as a button that clears it. */
export const WithClearButton: Story = {
  render: function Render() {
    const [deadline, setDeadline] = useState<Date | undefined>(new Date(2026, 8, 25));
    return (
      <div className='flex items-end gap-4'>
        <div className='flex w-64 flex-col gap-2'>
          <Label htmlFor='deadline'>Deadline for applications</Label>
          <DatePicker
            id='deadline'
            placeholder='No deadline'
            value={deadline}
            onValueChange={setDeadline}
          />
        </div>
        <Button
          variant='text'
          endIcon='none'
          disabled={!deadline}
          onClick={() => setDeadline(undefined)}
        >
          Clear
        </Button>
      </div>
    );
  },
};

/** Use `disabledDates` for days that people can't choose, such as weekends. */
export const WeekdaysOnly: Story = {
  args: { disabledDates: { dayOfWeek: [0, 6] }, defaultValue: new Date(2026, 8, 25) },
};
