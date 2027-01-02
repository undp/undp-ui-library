import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { DateTimePicker } from '../date-time-picker';

const MAX_RENDERS = 30;

const clickDay = async (date: Date) => {
  const day = document.querySelector(`button[data-day="${date.toLocaleDateString()}"]`);
  if (!day) throw new Error(`Day ${date.toLocaleDateString()} is not in the calendar`);
  await userEvent.click(day);
};

const clickTime = async (column: 'HH' | 'MM', value: string) => {
  const list = screen.getByText(column).parentElement as HTMLElement;
  await userEvent.click(within(list).getByText(value));
};

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'], now: new Date(2026, 2, 15, 9, 41) });
});
afterEach(() => {
  vi.useRealTimers();
});

test('does not call onValueChange on mount', () => {
  const onChange = vi.fn();
  render(<DateTimePicker onValueChange={onChange} />);
  expect(onChange).not.toHaveBeenCalled();
});

test('calls onValueChange once per date, hour and minute click, without looping', async () => {
  const onChange = vi.fn();
  let noOfRenders = 0;
  function Parent() {
    const [, setValue] = useState<{ date?: Date }>();
    noOfRenders += 1;
    // Turns an endless render loop into a failure instead of a hanging test.
    if (noOfRenders > MAX_RENDERS) throw new Error('Render loop');
    return (
      <DateTimePicker
        onValueChange={(date) => {
          onChange(date);
          setValue({ date });
        }}
      />
    );
  }
  render(<Parent />);
  expect(noOfRenders).toBe(1);

  await userEvent.click(screen.getByRole('button'));
  await clickDay(new Date(2026, 2, 10));
  expect(onChange.mock.calls).toEqual([[new Date(2026, 2, 10, 0, 0)]]);
  await clickTime('HH', '14');
  expect(onChange.mock.calls.slice(1)).toEqual([[new Date(2026, 2, 10, 14, 0)]]);
  await clickTime('MM', '35');
  expect(onChange.mock.calls.slice(2)).toEqual([[new Date(2026, 2, 10, 14, 35)]]);
  expect(noOfRenders).toBe(4);
  expect(screen.getByText('Mar 10, 2026 14:35')).toBeTruthy();
});

test('picking a time first uses the current date', async () => {
  const onChange = vi.fn();
  render(<DateTimePicker onValueChange={onChange} />);
  await userEvent.click(screen.getByRole('button'));
  await clickTime('HH', '14');
  expect(onChange.mock.calls).toEqual([[new Date(2026, 2, 15, 14, 0)]]);
  expect(screen.getByText('14:00')).toBeTruthy();
});

test('picking a time first skips the days in disabledDates', async () => {
  const onChange = vi.fn();
  render(
    <DateTimePicker
      disabledDates={[new Date(2026, 2, 15), { dayOfWeek: [1] }]}
      onValueChange={onChange}
    />,
  );
  await userEvent.click(screen.getByRole('button'));
  await clickTime('HH', '14');
  expect(onChange.mock.calls).toEqual([[new Date(2026, 2, 17, 14, 0)]]);
});

test('the panel shows the time and month of value and follows it', async () => {
  const { rerender } = render(<DateTimePicker value={new Date(2026, 6, 8, 16, 45)} />);
  await userEvent.click(screen.getByRole('button'));
  expect(screen.getByText('16:45')).toBeTruthy();
  expect(screen.getByText('July 2026')).toBeTruthy();
  rerender(<DateTimePicker value={new Date(2026, 6, 8, 7, 5)} />);
  expect(screen.getByText('07:05')).toBeTruthy();
});

test('each click keeps the other parts of value', async () => {
  const onChange = vi.fn();
  const value = new Date(2026, 6, 8, 16, 45, 30, 500);
  render(<DateTimePicker value={value} onValueChange={onChange} />);
  await userEvent.click(screen.getByRole('button'));
  await clickDay(new Date(2026, 6, 20));
  await clickTime('HH', '03');
  await clickTime('MM', '10');
  expect(onChange.mock.calls).toEqual([
    [new Date(2026, 6, 20, 16, 45)],
    [new Date(2026, 6, 8, 3, 45)],
    [new Date(2026, 6, 8, 16, 10)],
  ]);
});

test('a disabled hour or minute is never chosen for the user', async () => {
  const onChange = vi.fn();
  render(
    <DateTimePicker
      onValueChange={onChange}
      disabledHours={[0, 1, 2, 3, 4, 5, 6, 7, 8]}
      disabledMinutes={[0, 1, 2, 3, 4]}
    />,
  );
  await userEvent.click(screen.getByRole('button'));
  await clickDay(new Date(2026, 2, 10));
  await clickTime('MM', '30');
  await clickDay(new Date(2026, 2, 11));
  expect(onChange.mock.calls).toEqual([
    [new Date(2026, 2, 10, 9, 5)],
    [new Date(2026, 2, 10, 9, 30)],
    [new Date(2026, 2, 11, 9, 30)],
  ]);
});
