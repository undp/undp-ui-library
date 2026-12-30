import { render, screen } from '@testing-library/react';
import { createRef, type ElementType } from 'react';
import { expect, test } from 'vitest';
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from '../message';

test('is aligned to the start, unless align is end', () => {
  const { rerender } = render(<Message>Hello</Message>);
  const message = screen.getByText('Hello');
  expect(message.dataset.align).toBe('start');
  rerender(<Message align='end'>Hello</Message>);
  expect(message.dataset.align).toBe('end');
  expect(message.hasAttribute('align')).toBe(false);
});

const parts: [string, ElementType, string][] = [
  ['MessageGroup', MessageGroup, 'DIV'],
  ['Message', Message, 'DIV'],
  ['MessageAvatar', MessageAvatar, 'DIV'],
  ['MessageContent', MessageContent, 'DIV'],
  ['MessageHeader', MessageHeader, 'DIV'],
  ['MessageFooter', MessageFooter, 'DIV'],
];

test.each(parts)('%s: className, ref and other props go to its element', (_name, Part, tag) => {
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

test('the header has a text color', () => {
  render(<MessageHeader>Amina</MessageHeader>);
  expect(screen.getByText('Amina').classList.contains('text-content-secondary')).toBe(true);
});
