import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { CheckboxGroup, CheckboxGroupItem } from './checkbox-group';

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
