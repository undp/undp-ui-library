import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test, vi } from 'vitest';
import { Switch } from '../switch';

const getIcon = () => screen.getByRole('switch').querySelector('svg')?.classList;

test('the label and icon follow a controlled checked', async () => {
  const onCheckedChange = vi.fn();
  const { rerender } = render(<Switch checked showValue onCheckedChange={onCheckedChange} />);
  expect(screen.getByText('On')).toBeTruthy();
  expect(getIcon()?.contains('lucide-check')).toBe(true);

  // The parent does not update checked, so nothing may change.
  await userEvent.click(screen.getByRole('switch'));
  expect(onCheckedChange.mock.calls).toEqual([[false]]);
  expect(screen.getByText('On')).toBeTruthy();

  rerender(<Switch checked={false} showValue onCheckedChange={onCheckedChange} />);
  expect(screen.getByText('Off')).toBeTruthy();
  expect(getIcon()?.contains('lucide-x')).toBe(true);
});

test('uses internal state from defaultChecked when checked is not passed', async () => {
  render(<Switch defaultChecked showValue />);
  expect(screen.getByText('On')).toBeTruthy();
  await userEvent.click(screen.getByRole('switch'));
  expect(screen.getByText('Off')).toBeTruthy();
  expect(getIcon()?.contains('lucide-x')).toBe(true);
});
