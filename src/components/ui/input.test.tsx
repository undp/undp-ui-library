import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { Input } from './input';
import { Textarea } from './textarea';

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
