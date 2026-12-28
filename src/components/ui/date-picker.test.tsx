import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { format } from 'date-fns';
import { useState } from 'react';
import { afterEach, expect, test, vi } from 'vitest';
import { DatePicker } from './date-picker';
import { DateRangePicker } from './date-range-picker';
import { DateTimePicker } from './date-time-picker';
import { DateTimeRangePicker } from './date-time-range-picker';

afterEach(() => {
  vi.restoreAllMocks();
});

test.each([
  ['DatePicker', DatePicker],
  ['DateRangePicker', DateRangePicker],
])('%s applies rounded to the trigger', (_name, Picker) => {
  render(<Picker rounded='lg' />);
  const trigger = screen.getByRole('button');
  expect(trigger.classList.contains('rounded-lg')).toBe(true);
  expect(trigger.hasAttribute('rounded-base')).toBe(false);
});

test.each([
  ['DatePicker', DatePicker],
  ['DateRangePicker', DateRangePicker],
  ['DateTimePicker', DateTimePicker],
  ['DateTimeRangePicker', DateTimeRangePicker],
])('%s keeps the deprecated props out of the DOM', (_name, Picker) => {
  const consoleError = vi.spyOn(console, 'error');
  const { container } = render(<Picker disablePopover />);
  expect(container.innerHTML.toLowerCase()).not.toContain('disablepopover');
  expect(consoleError).not.toHaveBeenCalled();
});

const clickDay = async (date: Date) => {
  await userEvent.click(screen.getAllByRole('button')[0]);
  const day = document.querySelector(`button[data-day="${date.toLocaleDateString()}"]`);
  if (!day) throw new Error(`Day ${date.toLocaleDateString()} is not in the calendar`);
  await userEvent.click(day);
};
const thisMonth = (day: number) => new Date(new Date().getFullYear(), new Date().getMonth(), day);

test('DatePicker clears when a controlled selected goes back to undefined', async () => {
  function Parent() {
    const [date, setDate] = useState<Date>();
    return (
      <>
        <DatePicker selected={date} onSelect={setDate} />
        <button type='button' data-testid='clear' onClick={() => setDate(undefined)} />
      </>
    );
  }
  render(<Parent />);
  await clickDay(thisMonth(10));
  expect(screen.getByText(format(thisMonth(10), 'MMM d, yyyy'))).toBeTruthy();
  await userEvent.click(screen.getByTestId('clear'));
  expect(screen.getByText('Pick a date')).toBeTruthy();
});

test('DatePicker keeps its own state when selected is not passed', async () => {
  const onSelect = vi.fn();
  render(<DatePicker onSelect={onSelect} />);
  await clickDay(thisMonth(10));
  expect(onSelect).toHaveBeenCalledTimes(1);
  expect(screen.getByText(format(thisMonth(10), 'MMM d, yyyy'))).toBeTruthy();
});

test.each([
  ['DatePicker', DatePicker, 'MMM d, yyyy'],
  ['DateTimePicker', DateTimePicker, 'MMM d, yyyy HH:mm'],
])('%s shows the picked date when selected is undefined', async (_name, Picker, dateFormat) => {
  render(<Picker selected={undefined} />);
  await clickDay(thisMonth(10));
  expect(screen.getByText(format(thisMonth(10), dateFormat))).toBeTruthy();
});

test('DateTimePicker clears when selected goes back to undefined', async () => {
  function Parent() {
    const [date, setDate] = useState<Date>();
    return (
      <>
        <DateTimePicker selected={date} onValueChange={setDate} />
        <button type='button' data-testid='clear' onClick={() => setDate(undefined)} />
      </>
    );
  }
  render(<Parent />);
  await clickDay(thisMonth(10));
  await userEvent.click(screen.getByTestId('clear'));
  expect(screen.getByText('Pick a date and time')).toBeTruthy();
});
