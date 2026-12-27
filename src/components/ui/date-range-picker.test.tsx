import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { DateRangePicker } from './date-range-picker';

type Range = { from: Date | undefined; to: Date | undefined };

const MAX_RENDERS = 30;
const march = (day: number) => new Date(2026, 2, day);

const clickDay = async (date: Date) => {
  const day = document.querySelector(`button[data-day="${date.toLocaleDateString()}"]`);
  if (!day) throw new Error(`Day ${date.toLocaleDateString()} is not in the calendar`);
  await userEvent.click(day);
};

function setup(defaultValue?: Range) {
  const onChange = vi.fn();
  let renders = 0;
  function Parent() {
    const [, setRange] = useState<Range>();
    renders += 1;
    // Turns an endless render loop into a failure instead of a hanging test.
    if (renders > MAX_RENDERS) throw new Error('Render loop');
    return (
      <DateRangePicker
        defaultValue={defaultValue}
        onValueChange={(range) => {
          onChange(range);
          setRange(range);
        }}
      />
    );
  }
  render(<Parent />);
  return { onChange, getRenders: () => renders };
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'], now: march(15) });
});
afterEach(() => {
  vi.useRealTimers();
});

test('does not call onValueChange on mount', () => {
  const onChange = vi.fn();
  render(<DateRangePicker onValueChange={onChange} />);
  expect(onChange).not.toHaveBeenCalled();
});

test('an inline onValueChange that sets state does not loop', async () => {
  const { onChange, getRenders } = setup();
  expect(getRenders()).toBe(1);

  await userEvent.click(screen.getByRole('button'));
  await clickDay(march(10));
  expect(onChange.mock.calls).toEqual([[{ from: march(10), to: undefined }]]);

  await clickDay(march(20));
  expect(onChange.mock.calls.slice(1)).toEqual([[{ from: march(10), to: march(20) }]]);
  expect(getRenders()).toBe(3);
  expect(screen.getByText('Mar 10, 2026')).toBeTruthy();
  expect(screen.getByText('Mar 20, 2026')).toBeTruthy();
});

test('swaps the dates when the second one is earlier', async () => {
  const { onChange } = setup();
  await userEvent.click(screen.getByRole('button'));
  await clickDay(march(20));
  await clickDay(march(10));
  expect(onChange).toHaveBeenCalledTimes(2);
  expect(onChange).toHaveBeenLastCalledWith({ from: march(10), to: march(20) });
});

test('shows defaultValue and starts a new range on the next click', async () => {
  const { onChange } = setup({ from: march(3), to: march(5) });
  expect(screen.getByText('Mar 3, 2026')).toBeTruthy();
  expect(screen.getByText('Mar 5, 2026')).toBeTruthy();
  await userEvent.click(screen.getByRole('button'));
  await clickDay(march(10));
  expect(onChange.mock.calls).toEqual([[{ from: march(10), to: undefined }]]);
});
