import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test, vi } from 'vitest';
import { CheckboxGroup, CheckboxGroupItem } from '../checkbox-group';

test('passes rounded to its items, also when it changes', () => {
  const { rerender } = render(
    <CheckboxGroup rounded='full'>
      <CheckboxGroupItem value='a' label='A' />
    </CheckboxGroup>,
  );
  const checkbox = screen.getByRole('checkbox');
  expect(checkbox.classList.contains('rounded-full')).toBe(true);

  rerender(
    <CheckboxGroup rounded='lg'>
      <CheckboxGroupItem value='a' label='A' />
    </CheckboxGroup>,
  );
  expect(checkbox.classList.contains('rounded-lg')).toBe(true);
});

test('an item adds its classNames to the ones from the group', () => {
  const { container } = render(
    <CheckboxGroup
      defaultValue={['a']}
      classNames={{ label: 'text-sm', checkbox: 'p-1', icon: 'opacity-50' }}
    >
      <CheckboxGroupItem value='a' label='A' classNames={{ checkbox: 'p-2', label: 'italic' }} />
      <CheckboxGroupItem value='b' label='B' />
    </CheckboxGroup>,
  );
  const [checkboxA, checkboxB] = screen.getAllByRole('checkbox');
  expect(checkboxA.classList.contains('p-2')).toBe(true);
  expect(checkboxA.classList.contains('p-1')).toBe(false);
  expect(checkboxB.classList.contains('p-1')).toBe(true);
  expect(screen.getByText('A').classList.contains('text-sm')).toBe(true);
  expect(screen.getByText('A').classList.contains('italic')).toBe(true);
  expect(container.querySelector('svg')?.classList.contains('opacity-50')).toBe(true);
});

test('clicks add and remove values, starting from defaultValue', async () => {
  const onValueChange = vi.fn();
  render(
    <CheckboxGroup defaultValue={['a']} onValueChange={onValueChange}>
      <CheckboxGroupItem value='a' label='A' />
      <CheckboxGroupItem value='b' label='B' />
    </CheckboxGroup>,
  );
  const getChecked = () =>
    screen.getAllByRole('checkbox').map((box) => box.getAttribute('aria-checked'));
  expect(getChecked()).toEqual(['true', 'false']);
  await userEvent.click(screen.getByText('B'));
  expect(getChecked()).toEqual(['true', 'true']);
  await userEvent.click(screen.getByRole('checkbox', { name: 'A' }));
  expect(getChecked()).toEqual(['false', 'true']);
  expect(onValueChange.mock.calls).toEqual([[['a', 'b']], [['b']]]);
});

test('a controlled value only changes with the prop', async () => {
  const onValueChange = vi.fn();
  const ui = (value: string[]) => (
    <CheckboxGroup value={value} onValueChange={onValueChange}>
      <CheckboxGroupItem value='a' label='A' />
    </CheckboxGroup>
  );
  const { rerender } = render(ui([]));
  await userEvent.click(screen.getByText('A'));
  expect(onValueChange).toHaveBeenCalledWith(['a']);
  expect(screen.getByRole('checkbox', { checked: false })).toBeTruthy();
  rerender(ui(['a']));
  expect(screen.getByRole('checkbox', { checked: true })).toBeTruthy();
});

test('is a group that aria-label can name', () => {
  render(<CheckboxGroup aria-label='Languages' />);
  expect(screen.getByRole('group', { name: 'Languages' })).toBeTruthy();
});

test('onCheckedChange of an item runs together with onValueChange of the group', async () => {
  const onCheckedChange = vi.fn();
  const onValueChange = vi.fn();
  render(
    <CheckboxGroup onValueChange={onValueChange}>
      <CheckboxGroupItem value='a' label='A' onCheckedChange={onCheckedChange} />
    </CheckboxGroup>,
  );
  await userEvent.click(screen.getByRole('checkbox'));
  expect(onValueChange.mock.calls).toEqual([[['a']]]);
  expect(onCheckedChange.mock.calls).toEqual([[true]]);
});
