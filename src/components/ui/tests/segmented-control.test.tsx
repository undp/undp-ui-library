import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test, vi } from 'vitest';
import { SegmentedControl } from '../segmented-control';

const OPTIONS = [
  { label: 'A', value: 'a' },
  { label: 'B', value: 'b' },
];
const CLASS_NAMES = { active: 'is-active' };
const isActive = (name: string) =>
  screen.getByRole('button', { name }).classList.contains('is-active');

test('does not crash without options, also when the value is cleared', () => {
  const { rerender } = render(<SegmentedControl options={[]} value='a' />);
  rerender(<SegmentedControl options={[]} />);
  expect(screen.queryAllByRole('button')).toHaveLength(0);
});

test('selects the first option when the options arrive later', () => {
  const { rerender } = render(<SegmentedControl options={[]} classNames={CLASS_NAMES} />);
  rerender(<SegmentedControl options={OPTIONS} classNames={CLASS_NAMES} />);
  expect(isActive('A')).toBe(true);
  expect(isActive('B')).toBe(false);
});

test('says which option is selected', async () => {
  render(<SegmentedControl options={OPTIONS} />);
  expect(screen.getByRole('button', { name: 'A', pressed: true })).toBeTruthy();
  await userEvent.click(screen.getByRole('button', { name: 'B', pressed: false }));
  expect(screen.getByRole('button', { name: 'A', pressed: false })).toBeTruthy();
  expect(screen.getByRole('button', { name: 'B', pressed: true })).toBeTruthy();
});

test('aria-label names the group', () => {
  render(<SegmentedControl aria-label='View' options={OPTIONS} />);
  expect(screen.getByRole('group', { name: 'View' })).toBeTruthy();
});

test('a controlled value only changes with the prop', async () => {
  const onValueChange = vi.fn();
  const props = { options: OPTIONS, classNames: CLASS_NAMES, onValueChange };
  const { rerender } = render(<SegmentedControl {...props} value='a' />);
  await userEvent.click(screen.getByRole('button', { name: 'B' }));
  expect(onValueChange.mock.calls).toEqual([['b']]);
  expect(isActive('A')).toBe(true);

  rerender(<SegmentedControl {...props} value='b' />);
  expect(isActive('B')).toBe(true);
  rerender(<SegmentedControl {...props} />);
  expect(isActive('A')).toBe(true);
});
