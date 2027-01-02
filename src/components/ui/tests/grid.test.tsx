import { render, screen } from '@testing-library/react';
import { createRef, type ElementType } from 'react';
import { expect, test } from 'vitest';
import { Grid, GridItem } from '../grid';

const NUMBERS = Array.from({ length: 12 }, (_, index) => index + 1);
const BREAKPOINTS = ['base', 'sm', 'md', 'lg', 'xl', '2xl'];

const CASES: [string, ElementType, string, string][] = [
  ['Grid', Grid, 'noOfCol', 'grid-cols'],
  ['GridItem', GridItem, 'noOfColSpan', 'col-span'],
];

test.each(CASES)('%s: a number sets the same class at every size', (_name, Part, prop, name) => {
  const { rerender } = render(<Part>Text</Part>);
  const element = screen.getByText('Text');
  for (const number of NUMBERS) {
    rerender(<Part {...{ [prop]: number }}>Text</Part>);
    expect([...element.classList].filter((item) => item.includes(name))).toEqual([
      `${name}-${number}`,
    ]);
  }
});

test.each(CASES)('%s: an object sets a class per breakpoint', (_name, Part, prop, name) => {
  const { rerender } = render(<Part>Text</Part>);
  const element = screen.getByText('Text');
  for (const number of NUMBERS) {
    const value = Object.fromEntries(BREAKPOINTS.map((breakpoint) => [breakpoint, number]));
    rerender(<Part {...{ [prop]: value }}>Text</Part>);
    expect([...element.classList].filter((item) => item.includes(name))).toEqual(
      BREAKPOINTS.map((breakpoint) =>
        breakpoint === 'base' ? `${name}-${number}` : `${breakpoint}:${name}-${number}`,
      ),
    );
  }
  expect(element.hasAttribute(prop.toLowerCase())).toBe(false);
});

test('gap sets the space between the items, and style can add to it', () => {
  const { rerender } = render(<Grid>Text</Grid>);
  const { style } = screen.getByText('Text');
  expect(style.gap).toBe('16px');
  rerender(
    <Grid gap='2rem' style={{ color: 'red' }}>
      Text
    </Grid>,
  );
  expect([style.gap, style.color]).toEqual(['2rem', 'red']);
});

const PARTS: [string, ElementType, string][] = [
  ['Grid', Grid, 'DIV'],
  ['GridItem', GridItem, 'DIV'],
];

test.each(PARTS)('%s: className, ref and other props go to its element', (_name, Part, tag) => {
  const ref = createRef<HTMLElement>();
  render(
    <Part ref={ref} className='my-part' data-test='yes'>
      Text
    </Part>,
  );
  const element = screen.getByText('Text');
  expect(ref.current).toBe(element);
  expect(element.tagName).toBe(tag);
  expect(element.classList.contains('my-part')).toBe(true);
  expect(element.dataset.test).toBe('yes');
});
