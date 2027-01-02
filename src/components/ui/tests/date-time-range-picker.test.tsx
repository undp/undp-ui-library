import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { DateTimeRangePicker } from '../date-time-range-picker';

type DatesType = { startDate?: Date; endDate?: Date };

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

function setup(defaultValue?: DatesType) {
  const onChange = vi.fn();
  let noOfRenders = 0;
  function Parent() {
    const [, setDates] = useState<DatesType>();
    noOfRenders += 1;
    // Turns an endless render loop into a failure instead of a hanging test.
    if (noOfRenders > MAX_RENDERS) throw new Error('Render loop');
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
  return { onChange, getRenders: () => noOfRenders };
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
  expect(onChange.mock.calls).toEqual([[{ startDate: march(10, 10), endDate: march(25, 18, 30) }]]);
});

test('includes defaultValue when only the end changes', async () => {
  const { onChange } = setup({ startDate: march(3, 10), endDate: march(25, 18, 30) });
  await userEvent.click(screen.getByText('Mar 25, 2026 18:30'));
  await clickDay(march(20));
  expect(onChange.mock.calls).toEqual([[{ startDate: march(3, 10), endDate: march(20, 18, 30) }]]);
});

const isDisabled = (column: 'HH' | 'MM', value: string) => {
  const list = screen.getByText(column).parentElement as HTMLElement;
  return (within(list).getByText(value) as HTMLButtonElement).disabled;
};

test('the start time is not limited by an end on the same day of another month', async () => {
  setup({ startDate: march(10, 8), endDate: new Date(2026, 3, 10, 12, 30) });
  await userEvent.click(screen.getByText('Mar 10, 2026 08:00'));
  expect(isDisabled('HH', '20')).toBe(false);
  expect(isDisabled('MM', '45')).toBe(false);
});

test('the start minutes are only limited in the same hour as the end', async () => {
  setup({ startDate: march(10, 8), endDate: march(10, 12, 30) });
  await userEvent.click(screen.getByText('Mar 10, 2026 08:00'));
  expect(isDisabled('HH', '13')).toBe(true);
  expect(isDisabled('HH', '12')).toBe(false);
  expect(isDisabled('MM', '45')).toBe(false);

  await clickHour('12');
  expect(isDisabled('MM', '45')).toBe(true);
  expect(isDisabled('MM', '30')).toBe(false);
});

test('a start day that would put the start after the end uses the end instead', async () => {
  const { onChange } = setup({ startDate: march(5, 15), endDate: march(10, 9) });
  await userEvent.click(screen.getByText('Mar 5, 2026 15:00'));
  await clickDay(march(10));
  expect(onChange.mock.calls).toEqual([[{ startDate: march(10, 9), endDate: march(10, 9) }]]);
});

test('a start hour that would put the start after the end uses the end instead', async () => {
  const { onChange } = setup({ startDate: march(10, 8, 45), endDate: march(10, 9, 30) });
  await userEvent.click(screen.getByText('Mar 10, 2026 08:45'));
  await clickHour('09');
  expect(onChange.mock.calls).toEqual([
    [{ startDate: march(10, 9, 30), endDate: march(10, 9, 30) }],
  ]);
});

test('an end day that would put the end before the start uses the start instead', async () => {
  const { onChange } = setup({ startDate: march(5, 15) });
  await userEvent.click(screen.getByText('End date and time'));
  await clickDay(march(5));
  expect(onChange.mock.calls).toEqual([[{ startDate: march(5, 15), endDate: march(5, 15) }]]);
});

test.each([
  ['an object', { before: march(8) }],
  ['an array of objects', [{ before: march(8) }]],
  ['a function', (date: Date) => date < march(8)],
])('disabledDates accepts %s in both pickers', async (_name, disabledDates) => {
  const isDayDisabled = (date: Date) =>
    document.querySelector<HTMLButtonElement>(`button[data-day="${date.toLocaleDateString()}"]`)
      ?.disabled;
  render(
    <DateTimeRangePicker
      disabledDates={disabledDates}
      defaultValue={{ startDate: march(9), endDate: march(20) }}
    />,
  );
  await userEvent.click(screen.getByText('Mar 9, 2026 00:00'));
  expect(isDayDisabled(march(7))).toBe(true);
  expect(isDayDisabled(march(12))).toBe(false);
  expect(isDayDisabled(march(21))).toBe(true);

  await userEvent.keyboard('{Escape}');
  await userEvent.click(screen.getByText('Mar 20, 2026 00:00'));
  expect(isDayDisabled(march(7))).toBe(true);
  expect(isDayDisabled(march(12))).toBe(false);
  expect(isDayDisabled(march(21))).toBe(false);
});

test('days before the start cannot be chosen as the end', async () => {
  const { onChange } = setup({ startDate: march(10, 9), endDate: march(20, 17) });
  await userEvent.click(screen.getByText('Mar 20, 2026 17:00'));
  await clickDay(march(5));
  expect(onChange).not.toHaveBeenCalled();
  await clickDay(march(10));
  expect(onChange.mock.calls).toEqual([[{ startDate: march(10, 9), endDate: march(10, 17) }]]);
});

test('a controlled value only changes with the prop, and {} clears it', async () => {
  const onChange = vi.fn();
  const value = { startDate: march(3, 10), endDate: march(25, 18, 30) };
  const { rerender } = render(<DateTimeRangePicker value={value} onValueChange={onChange} />);
  await userEvent.click(screen.getByText('Mar 3, 2026 10:00'));
  await clickDay(march(5));
  expect(onChange.mock.calls).toEqual([[{ startDate: march(5, 10), endDate: march(25, 18, 30) }]]);
  expect(screen.getByText('Mar 3, 2026 10:00')).toBeTruthy();

  rerender(<DateTimeRangePicker value={{}} onValueChange={onChange} />);
  expect(screen.getByText('Start date and time')).toBeTruthy();
  expect(screen.getByText('End date and time')).toBeTruthy();
});
