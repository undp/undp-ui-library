import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { Code, H1, H2, H3, H4, H5, H6, Metric, P } from '../typography';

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

  test('starts at the side where the language starts, unless alignment changes it', () => {
    const { rerender } = render(<Component>Text</Component>);
    const { classList } = screen.getByText('Text');
    expect(classList.contains('text-start')).toBe(true);
    rerender(<Component alignment='end'>Text</Component>);
    expect(classList.contains('text-end')).toBe(true);
    expect(classList.contains('text-start')).toBe(false);
  });

  test('a bottom margin in className replaces the default one', () => {
    render(<Component className='mb-0'>Text</Component>);
    expect(bottomMargins(screen.getByText('Text'))).toEqual(['mb-0']);
  });
});

test('Metric starts at the side where the language starts, and className can change it', () => {
  const { rerender } = render(<Metric>120</Metric>);
  const getAlignment = () =>
    [...screen.getByText('120').classList].filter((name) =>
      ['text-start', 'text-center', 'text-left', 'text-right'].includes(withoutVariant(name)),
    );
  expect(getAlignment()).toEqual(['text-start']);
  rerender(<Metric className='text-center'>120</Metric>);
  expect(getAlignment()).toEqual(['text-center']);
});

test('Code takes weight and className', () => {
  render(
    <Code weight='bold' className='my-code'>
      projects.csv
    </Code>,
  );
  const { classList } = screen.getByText('projects.csv');
  expect(classList.contains('font-bold')).toBe(true);
  expect(classList.contains('font-normal')).toBe(false);
  expect(classList.contains('my-code')).toBe(true);
});
