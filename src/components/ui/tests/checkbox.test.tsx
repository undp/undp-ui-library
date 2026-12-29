import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { expect, test, vi } from 'vitest';
import { Checkbox } from '../checkbox';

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

test('shows a dash when it is indeterminate and a tick when it is checked', () => {
  const { container, rerender } = render(<Checkbox label='All' checked='indeterminate' />);
  expect(screen.getByRole('checkbox').getAttribute('aria-checked')).toBe('mixed');
  expect(container.querySelector('.lucide-minus')).not.toBeNull();
  expect(container.querySelector('.lucide-check')).toBeNull();
  rerender(<Checkbox label='All' checked />);
  expect(container.querySelector('.lucide-minus')).toBeNull();
  expect(container.querySelector('.lucide-check')).not.toBeNull();
});

test('defaultChecked can start with a dash, and a click or a form reset changes the icon', async () => {
  const onCheckedChange = vi.fn();
  const { container } = render(
    <form>
      <Checkbox label='All' defaultChecked='indeterminate' onCheckedChange={onCheckedChange} />
      <button type='reset'>Reset</button>
    </form>,
  );
  const icons = () => [
    container.querySelector('.lucide-minus') !== null,
    container.querySelector('.lucide-check') !== null,
  ];
  expect(icons()).toEqual([true, false]);
  await userEvent.click(screen.getByRole('checkbox'));
  expect(onCheckedChange.mock.calls).toEqual([[true]]);
  expect(icons()).toEqual([false, true]);
  await userEvent.click(screen.getByRole('button', { name: 'Reset' }));
  expect(screen.getByRole('checkbox').getAttribute('aria-checked')).toBe('mixed');
  expect(icons()).toEqual([true, false]);
});
