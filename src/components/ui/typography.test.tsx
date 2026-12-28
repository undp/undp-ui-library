import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { H1, H2, H3, H4, H5, H6 } from './typography';

test.each([
  ['H1', H1, 'font-heading'],
  ['H2', H2, 'font-body'],
  ['H3', H3, 'font-body'],
  ['H4', H4, 'font-body'],
  ['H5', H5, 'font-body'],
  ['H6', H6, 'font-body'],
])('%s sets its own font', (_, Heading, font) => {
  render(<Heading>Title</Heading>);
  expect(screen.getByRole('heading').classList.contains(font)).toBe(true);
});
