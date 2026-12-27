import { render, screen } from '@testing-library/react';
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
