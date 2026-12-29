import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import type { DateRange } from 'react-day-picker';
import { Calendar, CalendarDayButton, P } from '@/index';

const meta: Meta<typeof Calendar> = {
  title: 'Components/Calendar',
  component: Calendar,
  subcomponents: { CalendarDayButton },
  tags: ['autodocs'],
  // Weekday and outside day contrast is 3.05:1, and the names of the day cells do not match their text.
  parameters: { a11y: { test: 'todo' } },
  args: { mode: 'single' },
};

export default meta;

type Story = StoryObj<typeof Calendar>;

export const Default: Story = {};

/** Use `mode='range'` with `numberOfMonths` when people choose a period, such as the days of a mission. */
export const Range: Story = {
  render: function Render() {
    const [range, setRange] = useState<DateRange | undefined>({
      from: new Date(2026, 8, 14),
      to: new Date(2026, 8, 18),
    });
    return (
      <div className='flex flex-col items-start gap-4'>
        <Calendar
          mode='range'
          numberOfMonths={2}
          defaultMonth={range?.from}
          selected={range}
          onSelect={setRange}
        />
        <P marginBottom='none'>
          {range?.from && range.to
            ? `Mission from ${range.from.toLocaleDateString()} to ${range.to.toLocaleDateString()}`
            : 'Choose the first and the last day.'}
        </P>
      </div>
    );
  },
};

/** Use `disabled` for days that people can't choose, such as weekends. */
export const WeekdaysOnly: Story = {
  render: function Render() {
    const [day, setDay] = useState<Date | undefined>(new Date(2026, 8, 16));
    return (
      <Calendar
        mode='single'
        disabled={{ dayOfWeek: [0, 6] }}
        defaultMonth={day}
        selected={day}
        onSelect={setDay}
      />
    );
  },
};

/** Use a menu for the month and the year when the day can be many years ago, such as a date of birth. */
export const MonthAndYearMenus: Story = {
  render: function Render() {
    const [birthday, setBirthday] = useState<Date | undefined>(new Date(1990, 4, 12));
    return (
      <Calendar
        mode='single'
        captionLayout='dropdown'
        startMonth={new Date(1930, 0)}
        endMonth={new Date(2026, 11)}
        defaultMonth={birthday}
        selected={birthday}
        onSelect={setBirthday}
      />
    );
  },
};
