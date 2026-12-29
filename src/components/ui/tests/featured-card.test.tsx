import { render, screen } from '@testing-library/react';
import { createRef, type ElementType } from 'react';
import { expect, test } from 'vitest';
import {
  FeaturedCard,
  FeaturedCardDescription,
  FeaturedCardFooter,
  FeaturedCardTag,
  FeaturedCardTitle,
} from '../featured-card';

test('size and backgroundColor set a class and stay out of the DOM', () => {
  render(
    <FeaturedCard size='xs' backgroundColor='sdg-1'>
      Card
    </FeaturedCard>,
  );
  const card = screen.getByText('Card');
  expect(card.classList.contains('w-1/4')).toBe(true);
  expect(card.classList.contains('bg-sdg-1')).toBe(true);
  expect(card.getAttributeNames()).toEqual(['class']);
});

test('bgImage shows an image behind the content and keeps style, className and ref', () => {
  const ref = createRef<HTMLDivElement>();
  render(
    <FeaturedCard
      ref={ref}
      bgImage='https://example.org/a.jpg'
      size='xs'
      className='my-card'
      style={{ color: 'red' }}
    >
      Card
    </FeaturedCard>,
  );
  const card = screen.getByText('Card');
  expect(ref.current).toBe(card);
  expect(card.style.getPropertyValue('--bg-image')).toContain('https://example.org/a.jpg');
  expect(card.style.color).toBe('red');
  expect(card.classList.contains('my-card')).toBe(true);
  expect(card.classList.contains('w-1/4')).toBe(true);
  expect(card.getAttributeNames().sort()).toEqual(['class', 'style']);
});

const parts: [string, ElementType, string][] = [
  ['FeaturedCard', FeaturedCard, 'DIV'],
  ['FeaturedCardFooter', FeaturedCardFooter, 'DIV'],
  ['FeaturedCardTag', FeaturedCardTag, 'DIV'],
  ['FeaturedCardTitle', FeaturedCardTitle, 'DIV'],
  ['FeaturedCardDescription', FeaturedCardDescription, 'DIV'],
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
