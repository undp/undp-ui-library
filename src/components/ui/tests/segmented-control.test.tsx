import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test } from 'vitest';
import { SegmentedControl } from '../segmented-control';

const options = [
  { label: 'A', value: 'a' },
  { label: 'B', value: 'b' },
];
const classNames = { active: 'is-active' };
const isActive = (name: string) =>
  screen.getByRole('button', { name }).classList.contains('is-active');

test('does not crash without options, also when the value is cleared', () => {
  const { rerender } = render(<SegmentedControl options={[]} value='a' />);
  rerender(<SegmentedControl options={[]} />);
  expect(screen.queryAllByRole('button')).toHaveLength(0);
});

test('selects the first option when the options arrive later', () => {
  const { rerender } = render(<SegmentedControl options={[]} classNames={classNames} />);
  rerender(<SegmentedControl options={options} classNames={classNames} />);
  expect(isActive('A')).toBe(true);
  expect(isActive('B')).toBe(false);
});

test('says which option is selected', async () => {
  render(<SegmentedControl options={options} />);
  expect(screen.getByRole('button', { name: 'A', pressed: true })).toBeTruthy();
  await userEvent.click(screen.getByRole('button', { name: 'B', pressed: false }));
  expect(screen.getByRole('button', { name: 'A', pressed: false })).toBeTruthy();
  expect(screen.getByRole('button', { name: 'B', pressed: true })).toBeTruthy();
});

test('aria-label names the group', () => {
  render(<SegmentedControl aria-label='View' options={options} />);
  expect(screen.getByRole('group', { name: 'View' })).toBeTruthy();
});
