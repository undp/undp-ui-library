import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { fn } from 'storybook/test';
import { DateTimePicker, P } from '@/index';

const meta = {
  title: 'Components/Date Time Picker',
  component: DateTimePicker,
  tags: ['autodocs'],
  argTypes: { value: { control: false }, defaultValue: { control: false } },
  args: { onValueChange: fn() },
  render: (args) => (
    <div className='w-80 max-w-full'>
      <DateTimePicker {...args} />
    </div>
  ),
} satisfies Meta<typeof DateTimePicker>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  // Placeholder text contrast is 3.19:1, below 4.5:1.
  parameters: { a11y: { test: 'todo' } },
};

const HOURS = Array.from({ length: 24 }, (_, hour) => hour);
const MINUTES = Array.from({ length: 60 }, (_, minute) => minute);

/** Use `disabled`, `disabledHours` and `disabledMinutes` for an appointment that is only possible at some times. */
export const OfficeHours: Story = {
  args: {
    defaultValue: new Date(2026, 8, 16, 10, 0),
    disabled: { dayOfWeek: [0, 6] },
    disabledHours: HOURS.filter((hour) => hour < 9 || hour > 16),
    disabledMinutes: MINUTES.filter((minute) => minute % 15 !== 0),
  },
};

/** Use `value` with `onValueChange` when the page uses the time, for example to show it in another time zone. */
export const OtherTimeZone: Story = {
  render: function Render() {
    const [start, setStart] = useState<Date | undefined>(new Date(2026, 8, 16, 15, 30));
    return (
      <fieldset className='w-80 max-w-full'>
        <legend className='mb-2 text-content-primary text-sm'>
          Start of the webinar in your time zone
        </legend>
        <DateTimePicker value={start} onValueChange={setStart} />
        <P marginBottom='none' className='mt-4'>
          In New York:{' '}
          {start?.toLocaleString('en', {
            dateStyle: 'medium',
            timeStyle: 'short',
            timeZone: 'America/New_York',
          })}
        </P>
      </fieldset>
    );
  },
};
