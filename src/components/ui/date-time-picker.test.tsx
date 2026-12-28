import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { DateTimePicker } from './date-time-picker';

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
  let renders = 0;
  function Parent() {
    const [, setValue] = useState<{ date?: Date }>();
    renders += 1;
    // Turns an endless render loop into a failure instead of a hanging test.
    if (renders > MAX_RENDERS) throw new Error('Render loop');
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
  expect(renders).toBe(1);

  await userEvent.click(screen.getByRole('button'));
  await clickDay(new Date(2026, 2, 10));
  expect(onChange.mock.calls).toEqual([[new Date(2026, 2, 10, 0, 0)]]);
  await clickTime('HH', '14');
  expect(onChange.mock.calls.slice(1)).toEqual([[new Date(2026, 2, 10, 14, 0)]]);
  await clickTime('MM', '35');
  expect(onChange.mock.calls.slice(2)).toEqual([[new Date(2026, 2, 10, 14, 35)]]);
  expect(renders).toBe(4);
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

test('the panel shows the time and month of selected and follows it', async () => {
  const { rerender } = render(<DateTimePicker selected={new Date(2026, 6, 8, 16, 45)} />);
  await userEvent.click(screen.getByRole('button'));
  expect(screen.getByText('16:45')).toBeTruthy();
  expect(screen.getByText('July 2026')).toBeTruthy();
  rerender(<DateTimePicker selected={new Date(2026, 6, 8, 7, 5)} />);
  expect(screen.getByText('07:05')).toBeTruthy();
});

test('each click keeps the other parts of selected and calls onSelect for a day', async () => {
  const onChange = vi.fn();
  const onSelect = vi.fn();
  const selected = new Date(2026, 6, 8, 16, 45, 30, 500);
  render(<DateTimePicker selected={selected} onSelect={onSelect} onValueChange={onChange} />);
  await userEvent.click(screen.getByRole('button'));
  await clickDay(new Date(2026, 6, 20));
  await clickTime('HH', '03');
  await clickTime('MM', '10');
  expect(onChange.mock.calls).toEqual([
    [new Date(2026, 6, 20, 16, 45)],
    [new Date(2026, 6, 8, 3, 45)],
    [new Date(2026, 6, 8, 16, 10)],
  ]);
  expect(onSelect).toHaveBeenCalledTimes(1);
  expect(onSelect.mock.calls[0][0]).toEqual(new Date(2026, 6, 20));
});
