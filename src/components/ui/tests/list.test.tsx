import { render, screen } from '@testing-library/react';
import { createRef, type ElementType } from 'react';
import { expect, test } from 'vitest';
import { Li, Ol, Ul } from '../list';

test.each([
  ['Ol', Ol],
  ['Ul', Ul],
])('%s is a list with items, and its name can be replaced', (_name, List) => {
  const { rerender } = render(
    <List>
      <Li>First</Li>
      <Li>Second</Li>
    </List>,
  );
  const list = screen.getByRole('list', { name: 'list' });
  expect(screen.getAllByRole('listitem').map((item) => item.parentElement)).toEqual([list, list]);
  rerender(<List aria-label='Goals' />);
  expect(screen.getByRole('list', { name: 'Goals' })).toBe(list);
});

const PARTS: [string, ElementType, string][] = [
  ['Ol', Ol, 'OL'],
  ['Ul', Ul, 'UL'],
  ['Li', Li, 'LI'],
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
