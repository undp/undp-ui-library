import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { expect, test, vi } from 'vitest';
import { Calendar } from '../calendar-card';

const month = new Date(2024, 0, 1);
const getDay = (name: RegExp) => screen.getByRole<HTMLButtonElement>('button', { name });

test('a click selects a day and passes it to onSelect', async () => {
  const onSelect = vi.fn();
  const Example = () => {
    const [date, setDate] = useState<Date>();
    return (
      <Calendar
        mode='single'
        defaultMonth={month}
        selected={date}
        onSelect={(value) => {
          setDate(value);
          onSelect(value);
        }}
      />
    );
  };
  render(<Example />);
  await userEvent.click(getDay(/January 15th/));
  expect(onSelect.mock.calls).toEqual([[new Date(2024, 0, 15)]]);
  expect(getDay(/January 15th/).dataset.selectedSingle).toBe('true');
  expect(getDay(/January 16th/).dataset.selectedSingle).not.toBe('true');
});

test('the arrow keys move the focus to another day', async () => {
  render(<Calendar mode='single' defaultMonth={month} />);
  await userEvent.click(getDay(/January 15th/));
  await userEvent.keyboard('{ArrowRight}');
  expect(document.activeElement).toBe(getDay(/January 16th/));
  await userEvent.keyboard('{ArrowDown}');
  expect(document.activeElement).toBe(getDay(/January 23rd/));
});

test('marks the start, middle and end of a range', () => {
  render(
    <Calendar
      mode='range'
      defaultMonth={month}
      selected={{ from: new Date(2024, 0, 10), to: new Date(2024, 0, 12) }}
    />,
  );
  const marks = [/January 10th/, /January 11th/, /January 12th/].map((name) => {
    const { rangeStart, rangeMiddle, rangeEnd, selectedSingle } = getDay(name).dataset;
    return [rangeStart, rangeMiddle, rangeEnd, selectedSingle];
  });
  expect(marks).toEqual([
    ['true', 'false', 'false', 'false'],
    ['false', 'true', 'false', 'false'],
    ['false', 'false', 'true', 'false'],
  ]);
});

test('a disabled day cannot be selected', async () => {
  const onSelect = vi.fn();
  render(
    <Calendar
      mode='single'
      defaultMonth={month}
      disabled={new Date(2024, 0, 15)}
      onSelect={onSelect}
    />,
  );
  expect(getDay(/January 15th/).disabled).toBe(true);
  await userEvent.click(getDay(/January 15th/));
  expect(onSelect).not.toHaveBeenCalled();
});

test('shows days of other months, unless showOutsideDays is false', () => {
  const { rerender } = render(<Calendar mode='single' month={month} />);
  expect(screen.queryByRole('button', { name: /February 1st/ })).not.toBeNull();
  rerender(<Calendar mode='single' month={month} showOutsideDays={false} />);
  expect(screen.queryByRole('button', { name: /February 1st/ })).toBeNull();
});

test('className goes to the calendar, and classNames only replaces the parts it names', () => {
  const { container } = render(
    <Calendar month={month} className='my-calendar' classNames={{ month_grid: 'my-grid' }} />,
  );
  const root = container.querySelector('[data-slot="calendar"]');
  expect(root?.classList.contains('my-calendar')).toBe(true);
  expect(root?.classList.contains('w-fit')).toBe(true);
  expect(screen.getByRole('grid').className).toBe('my-grid');
});
