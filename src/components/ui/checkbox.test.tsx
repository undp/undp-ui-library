import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { expect, test, vi } from 'vitest';
import { Checkbox } from './checkbox';

test.each([
  ['the box', () => userEvent.click(screen.getByRole('checkbox'))],
  ['the label', () => userEvent.click(screen.getByText('Accept'))],
  ['the space bar', () => userEvent.keyboard('{Tab} ')],
])('%s checks and unchecks it', async (_name, toggle) => {
  const onCheckedChange = vi.fn();
  render(<Checkbox label='Accept' onCheckedChange={onCheckedChange} />);
  await toggle();
  expect(screen.getByRole('checkbox', { name: 'Accept', checked: true })).toBeTruthy();
  await userEvent.click(screen.getByRole('checkbox'));
  expect(screen.getByRole('checkbox', { checked: false })).toBeTruthy();
  expect(onCheckedChange.mock.calls).toEqual([[true], [false]]);
});

test('a controlled value only changes with the prop', async () => {
  const onCheckedChange = vi.fn();
  const { rerender } = render(
    <Checkbox label='Accept' checked={false} onCheckedChange={onCheckedChange} />,
  );
  await userEvent.click(screen.getByText('Accept'));
  expect(onCheckedChange).toHaveBeenCalledWith(true);
  expect(screen.getByRole('checkbox', { checked: false })).toBeTruthy();
  rerender(<Checkbox label='Accept' checked />);
  expect(screen.getByRole('checkbox', { checked: true })).toBeTruthy();
});

test('a disabled checkbox ignores clicks on the label', async () => {
  const onCheckedChange = vi.fn();
  render(<Checkbox disabled label='Accept' onCheckedChange={onCheckedChange} />);
  await userEvent.click(screen.getByText('Accept'));
  expect(onCheckedChange).not.toHaveBeenCalled();
  expect(screen.getByRole<HTMLButtonElement>('checkbox').disabled).toBe(true);
});

test('className goes to the wrapper, ref and other props to the checkbox', () => {
  const ref = createRef<HTMLButtonElement>();
  const { container } = render(<Checkbox ref={ref} className='my-root' aria-label='Accept' />);
  expect(ref.current).toBe(screen.getByRole('checkbox', { name: 'Accept' }));
  expect(container.firstElementChild?.classList.contains('my-root')).toBe(true);
  expect(container.querySelector('label')).toBeNull();
});
