import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { DateTimeRangePicker } from './date-time-range-picker';

type Dates = { startDate?: Date; endDate?: Date };

const MAX_RENDERS = 30;
const march = (day: number, hour = 0, minute = 0) => new Date(2026, 2, day, hour, minute);

const clickDay = async (date: Date) => {
  const day = document.querySelector(`button[data-day="${date.toLocaleDateString()}"]`);
  if (!day) throw new Error(`Day ${date.toLocaleDateString()} is not in the calendar`);
  await userEvent.click(day);
};

const clickHour = async (value: string) => {
  const list = screen.getByText('HH').parentElement as HTMLElement;
  await userEvent.click(within(list).getByText(value));
};

function setup(defaultValue?: Dates) {
  const onChange = vi.fn();
  let renders = 0;
  function Parent() {
    const [, setDates] = useState<Dates>();
    renders += 1;
    // Turns an endless render loop into a failure instead of a hanging test.
    if (renders > MAX_RENDERS) throw new Error('Render loop');
    return (
      <DateTimeRangePicker
        defaultValue={defaultValue}
        onValueChange={(dates) => {
          onChange(dates);
          setDates(dates);
        }}
      />
    );
  }
  render(<Parent />);
  return { onChange, getRenders: () => renders };
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'], now: march(15, 9, 41) });
});
afterEach(() => {
  vi.useRealTimers();
});

test('does not call onValueChange on mount', () => {
  const onChange = vi.fn();
  render(<DateTimeRangePicker onValueChange={onChange} />);
  expect(onChange).not.toHaveBeenCalled();
});

test('an inline onValueChange that sets state does not loop', async () => {
  const { onChange, getRenders } = setup();
  expect(getRenders()).toBe(1);

  await userEvent.click(screen.getByText('Start date and time'));
  await clickDay(march(10));
  expect(onChange.mock.calls).toEqual([[{ startDate: march(10), endDate: undefined }]]);
  await clickHour('08');
  expect(onChange.mock.calls.slice(1)).toEqual([[{ startDate: march(10, 8), endDate: undefined }]]);

  await userEvent.keyboard('{Escape}');
  await userEvent.click(screen.getByText('End date and time'));
  await clickDay(march(20));
  expect(onChange.mock.calls.slice(2)).toEqual([[{ startDate: march(10, 8), endDate: march(20) }]]);
  expect(getRenders()).toBe(4);
});

test('shows defaultValue and includes it when only the start changes', async () => {
  const { onChange } = setup({ startDate: march(3, 10), endDate: march(25, 18, 30) });
  expect(screen.getByText('Mar 25, 2026 18:30')).toBeTruthy();
  await userEvent.click(screen.getByText('Mar 3, 2026 10:00'));
  await clickDay(march(10));
  expect(onChange.mock.calls).toEqual([[{ startDate: march(10), endDate: march(25, 18, 30) }]]);
});

test('includes defaultValue when only the end changes', async () => {
  const { onChange } = setup({ startDate: march(3, 10), endDate: march(25, 18, 30) });
  await userEvent.click(screen.getByText('Mar 25, 2026 18:30'));
  await clickDay(march(20));
  expect(onChange.mock.calls).toEqual([[{ startDate: march(3, 10), endDate: march(20) }]]);
});
