import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { Badge } from '../badge';

test.each([
  ['variant', 'outline', 'bg-transparent'],
  ['color', 'sdg-1', '[--badge:var(--color-sdg-1)]'],
  ['size', 'sm', 'text-sm'],
  ['rounded', 'lg', 'rounded-lg'],
  ['padding', 'lg', 'px-4'],
])('%s sets a class and stays out of the DOM', (prop, value, className) => {
  const { rerender } = render(<Badge>New</Badge>);
  const badge = screen.getByText('New');
  expect(badge.classList.contains(className)).toBe(false);
  rerender(<Badge {...{ [prop]: value }}>New</Badge>);
  expect(badge.classList.contains(className)).toBe(true);
  expect(badge.hasAttribute(prop)).toBe(false);
});

test('className and other props go to the badge', () => {
  render(
    <Badge className='my-badge' title='Added today'>
      New
    </Badge>,
  );
  expect(screen.getByTitle('Added today').classList.contains('my-badge')).toBe(true);
});
