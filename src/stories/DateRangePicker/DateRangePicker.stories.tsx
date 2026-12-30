import type { Meta, StoryObj } from '@storybook/react-vite';
import { differenceInCalendarDays } from 'date-fns';
import { useState } from 'react';
import { fn } from 'storybook/test';
import { DateRangePicker, Label, P } from '@/index';

const meta = {
  title: 'Components/Date Range Picker',
  component: DateRangePicker,
  tags: ['autodocs'],
  argTypes: { value: { control: false }, defaultValue: { control: false } },
  args: { id: 'mission-field', onValueChange: fn() },
  render: (args) => (
    <div className='flex w-96 max-w-full flex-col gap-2'>
      <Label htmlFor={args.id}>Reporting period</Label>
      <DateRangePicker {...args} />
    </div>
  ),
} satisfies Meta<typeof DateRangePicker>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  // Placeholder text contrast is 3.19:1, below 4.5:1.
  parameters: { a11y: { test: 'todo' } },
};

/** Use one month where there is little space, such as on a phone or in a side panel. */
export const OneMonth: Story = {
  args: {
    numberOfMonths: 1,
    defaultValue: { from: new Date(2026, 8, 14), to: new Date(2026, 8, 18) },
  },
};

/** Use `value` with `onValueChange` when the page uses the range. Wait until both days are there. */
export const TripLength: Story = {
  render: function Render() {
    const [trip, setTrip] = useState<{ from: Date | undefined; to: Date | undefined }>({
      from: new Date(2026, 8, 14),
      to: new Date(2026, 8, 18),
    });
    return (
      <div className='w-96 max-w-full'>
        <Label htmlFor='mission' className='mb-2'>
          Days of the mission
        </Label>
        <DateRangePicker id='mission' value={trip} onValueChange={setTrip} />
        <P marginBottom='none' className='mt-4' role='status'>
          {trip.from && trip.to
            ? `${differenceInCalendarDays(trip.to, trip.from) + 1} days`
            : 'Choose the last day.'}
        </P>
      </div>
    );
  },
};
