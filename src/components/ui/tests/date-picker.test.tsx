import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { format } from 'date-fns';
import { useState } from 'react';
import { afterEach, expect, test, vi } from 'vitest';
import { DatePicker } from '../date-picker';
import { DateRangePicker } from '../date-range-picker';
import { DateTimePicker } from '../date-time-picker';
import { DateTimeRangePicker } from '../date-time-range-picker';
import { Label } from '../label';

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
])('%s: disabled turns off the whole field', (_name, Picker) => {
  render(<Picker disabled />);
  for (const field of screen.getAllByRole<HTMLButtonElement>('button')) {
    expect(field.disabled).toBe(true);
  }
});

const clickDay = async (date: Date) => {
  await userEvent.click(screen.getAllByRole('button')[0]);
  const day = document.querySelector(`button[data-day="${date.toLocaleDateString()}"]`);
  if (!day) throw new Error(`Day ${date.toLocaleDateString()} is not in the calendar`);
  await userEvent.click(day);
};
const thisMonth = (day: number) => new Date(new Date().getFullYear(), new Date().getMonth(), day);

test('DatePicker clears when a controlled value goes back to undefined', async () => {
  function Parent() {
    const [date, setDate] = useState<Date>();
    return (
      <>
        <DatePicker value={date} onValueChange={setDate} />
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

test('DatePicker keeps its own state when value is not passed', async () => {
  const onValueChange = vi.fn();
  render(<DatePicker onValueChange={onValueChange} />);
  await clickDay(thisMonth(10));
  expect(onValueChange.mock.calls).toEqual([[thisMonth(10)]]);
  expect(screen.getByText(format(thisMonth(10), 'MMM d, yyyy'))).toBeTruthy();
});

test.each([
  ['DatePicker', DatePicker, 'MMM d, yyyy'],
  ['DateTimePicker', DateTimePicker, 'MMM d, yyyy HH:mm'],
])('%s shows the picked date when value is undefined', async (_name, Picker, dateFormat) => {
  render(<Picker value={undefined} />);
  await clickDay(thisMonth(10));
  expect(screen.getByText(format(thisMonth(10), dateFormat))).toBeTruthy();
});

test('DateTimePicker clears when value goes back to undefined', async () => {
  function Parent() {
    const [date, setDate] = useState<Date>();
    return (
      <>
        <DateTimePicker value={date} onValueChange={setDate} />
        <button type='button' data-testid='clear' onClick={() => setDate(undefined)} />
      </>
    );
  }
  render(<Parent />);
  await clickDay(thisMonth(10));
  await userEvent.click(screen.getByTestId('clear'));
  expect(screen.getByText('Pick a date and time')).toBeTruthy();
});

test.each([
  ['DatePicker', DatePicker, 'MMM d, yyyy'],
  ['DateTimePicker', DateTimePicker, 'MMM d, yyyy HH:mm'],
])('%s starts with defaultValue and replaces it', async (_name, Picker, dateFormat) => {
  render(<Picker defaultValue={thisMonth(5)} />);
  expect(screen.getByText(format(thisMonth(5), dateFormat))).toBeTruthy();
  await clickDay(thisMonth(10));
  expect(screen.getByText(format(thisMonth(10), dateFormat))).toBeTruthy();
  expect(screen.queryByText(format(thisMonth(5), dateFormat))).toBeNull();
});

test.each([
  ['DatePicker', DatePicker, 'MMM d, yyyy'],
  ['DateTimePicker', DateTimePicker, 'MMM d, yyyy HH:mm'],
])('%s ignores an old onSelect', async (_name, Picker, dateFormat) => {
  const onValueChange = vi.fn();
  const oldProps = { onSelect: vi.fn() };
  render(<Picker {...oldProps} onValueChange={onValueChange} />);
  await clickDay(thisMonth(10));
  expect(onValueChange.mock.calls).toEqual([[thisMonth(10)]]);
  expect(oldProps.onSelect).not.toHaveBeenCalled();
  expect(screen.getByText(format(thisMonth(10), dateFormat))).toBeTruthy();
});

test.each([
  ['DatePicker', <DatePicker key='1' id='day' defaultValue={thisMonth(5)} />],
  [
    'DateRangePicker',
    <DateRangePicker key='2' id='day' defaultValue={{ from: thisMonth(5), to: thisMonth(5) }} />,
  ],
  ['DateTimePicker', <DateTimePicker key='3' id='day' defaultValue={thisMonth(5)} />],
])('%s: a Label names the field and the panel, and the date is the description', async (_name, picker) => {
  render(
    <>
      <Label htmlFor='day'>Deadline</Label>
      {picker}
    </>,
  );
  const field = screen.getByRole('button', { name: 'Deadline' });
  const description = document.getElementById(field.getAttribute('aria-describedby') ?? '');
  expect(description?.textContent).toContain(format(thisMonth(5), 'MMM d, yyyy'));
  await userEvent.click(field);
  expect(screen.getByRole('dialog', { name: 'Deadline' })).toBeTruthy();
});

test.each([
  ['DatePicker', <DatePicker key='1' aria-label='Deadline' defaultValue={thisMonth(5)} />],
  [
    'DateRangePicker',
    <DateRangePicker
      key='2'
      aria-label='Deadline'
      defaultValue={{ from: thisMonth(5), to: thisMonth(5) }}
    />,
  ],
  ['DateTimePicker', <DateTimePicker key='3' aria-label='Deadline' defaultValue={thisMonth(5)} />],
])('%s: aria-label comes before the date in the name', (_name, picker) => {
  render(picker);
  const date = format(thisMonth(5), 'MMM d, yyyy');
  expect(screen.getByRole('button', { name: new RegExp(`^Deadline ${date}`) })).toBeTruthy();
});

test('DateTimeRangePicker says which date is the start and which is the end', () => {
  render(<DateTimeRangePicker defaultValue={{ startDate: thisMonth(5), endDate: thisMonth(6) }} />);
  expect(screen.getByRole('button', { name: /^Start date and time .* 00:00$/ })).toBeTruthy();
  expect(screen.getByRole('button', { name: /^End date and time .* 00:00$/ })).toBeTruthy();
});

test.each([
  ['DatePicker', DatePicker],
  ['DateRangePicker', DateRangePicker],
  ['DateTimePicker', DateTimePicker],
  ['DateTimeRangePicker', DateTimeRangePicker],
])('%s: a day in disabledDates cannot be chosen', async (_name, Picker) => {
  const onValueChange = vi.fn();
  render(<Picker disabledDates={thisMonth(10)} onValueChange={onValueChange} />);
  await clickDay(thisMonth(10));
  expect(onValueChange).not.toHaveBeenCalled();
  await userEvent.click(
    document.querySelector(`button[data-day="${thisMonth(11).toLocaleDateString()}"]`) as Element,
  );
  expect(onValueChange).toHaveBeenCalledTimes(1);
});
