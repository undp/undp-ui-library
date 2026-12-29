import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { H1, H2, H3, H4, H5, H6, P } from '../typography';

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

const TEXT_SIZES = [
  ...['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p'].flatMap((name) => [
    `text-${name}`,
    `text-${name}-sm`,
    `text-${name}-xs`,
    `text-${name}-responsive`,
  ]),
  ...['2xl', 'xl', 'lg', 'base', 'sm', 'xs', '2xs'].map((size) => `text-${size}`),
];

const withoutVariant = (name: string) => name.slice(name.lastIndexOf(':') + 1);
const textSizes = (element: HTMLElement) =>
  [...element.classList].filter((name) => TEXT_SIZES.includes(withoutVariant(name)));
const bottomMargins = (element: HTMLElement) =>
  [...element.classList].filter((name) => withoutVariant(name).startsWith('mb-'));

describe.each([
  ['H1', H1, 'text-h1-responsive'],
  ['H2', H2, 'text-h2-responsive'],
  ['H3', H3, 'text-h3-responsive'],
  ['H4', H4, 'text-h4-responsive'],
  ['H5', H5, 'text-h5-responsive'],
  ['H6', H6, 'text-h6-responsive'],
  ['P', P, 'text-p-responsive'],
])('%s', (_, Component, responsiveSize) => {
  test('has one responsive text size by default', () => {
    render(<Component>Text</Component>);
    expect(textSizes(screen.getByText('Text'))).toEqual([responsiveSize]);
  });

  test('a text size in className replaces the default one', () => {
    render(<Component className='text-lg'>Text</Component>);
    expect(textSizes(screen.getByText('Text'))).toEqual(['text-lg']);
  });

  test('a bottom margin in className replaces the default one', () => {
    render(<Component className='mb-0'>Text</Component>);
    expect(bottomMargins(screen.getByText('Text'))).toEqual(['mb-0']);
  });
});
