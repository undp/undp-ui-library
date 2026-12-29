import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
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
  const [a, b] = screen.getAllByRole('checkbox');
  expect(a.classList.contains('p-2')).toBe(true);
  expect(a.classList.contains('p-1')).toBe(false);
  expect(b.classList.contains('p-1')).toBe(true);
  expect(screen.getByText('A').classList.contains('text-sm')).toBe(true);
  expect(screen.getByText('A').classList.contains('italic')).toBe(true);
  expect(container.querySelector('svg')?.classList.contains('opacity-50')).toBe(true);
});
