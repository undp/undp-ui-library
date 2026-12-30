import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { Input } from '../input';
import { Search } from '../input-search';
import { Textarea } from '../textarea';

test.each([
  ['Input', Input],
  ['Textarea', Textarea],
])('%s applies rounded-base and keeps it out of the DOM', (_name, Component) => {
  const { rerender } = render(<Component rounded='lg' />);
  const field = screen.getByRole('textbox');
  expect(field.classList.contains('rounded-lg')).toBe(true);
  expect(field.hasAttribute('rounded-base')).toBe(false);

  rerender(<Component />);
  expect(field.classList.contains('rounded-base')).toBe(true);
  expect(field.classList.contains('rounded-lg')).toBe(false);
});

test.each([
  ['Input', Input],
  ['Search', Search],
])('%s keeps size and borderWeight out of the DOM', (_name, Component) => {
  render(<Component size='sm' borderWeight='light' />);
  const field = screen.getByRole('textbox');
  expect(field.classList.contains('px-2.5')).toBe(true);
  expect(field.classList.contains('border-stroke')).toBe(true);
  expect(field.hasAttribute('size')).toBe(false);
  expect(field.hasAttribute('borderweight')).toBe(false);
});
