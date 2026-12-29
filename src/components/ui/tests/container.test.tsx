import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { Container } from '../container';

test.each([
  'child',
  'adolescent',
  'young-adult',
  'adult',
  'older-adult',
] as const)('has a %s background', (color) => {
  render(<Container backgroundColor={color}>Content</Container>);
  const { classList } = screen.getByText('Content');
  expect(classList.contains(`bg-categorical-${color}`)).toBe(true);
  expect(classList.contains('text-content-reverse')).toBe(true);
});
