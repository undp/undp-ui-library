import { render, screen } from '@testing-library/react';
import { createRef, type ElementType } from 'react';
import { expect, test } from 'vitest';
import {
  PageWideCard,
  PageWideCardContainer,
  PageWideCardContent,
  PageWideCardDescription,
  PageWideCardFooter,
  PageWideCardHeader,
  PageWideCardImage,
  PageWideCardTag,
  PageWideCardTitle,
} from '../card-page-wide';

test('has a border unless border is false, and imageWidth sets the image width', () => {
  const { rerender } = render(<PageWideCard>Card</PageWideCard>);
  const card = screen.getByText('Card');
  expect(card.classList.contains('border-t-2')).toBe(true);
  expect(card.classList.contains('[&_.card-img]:w-1/2')).toBe(true);
  rerender(
    <PageWideCard border={false} imageWidth='xs'>
      Card
    </PageWideCard>,
  );
  expect(card.classList.contains('border-t-2')).toBe(false);
  expect(card.classList.contains('[&_.card-img]:w-1/4')).toBe(true);
  expect(card.getAttributeNames()).toEqual(['class']);
});

test('the image is decorative without alt, and has a name with it', () => {
  const ref = createRef<HTMLImageElement>();
  const { rerender } = render(<PageWideCardImage ref={ref} src='a.png' className='my-image' />);
  const image = screen.getByRole('presentation');
  expect(ref.current).toBe(image);
  expect(image.getAttribute('src')).toBe('a.png');
  expect(image.classList.contains('my-image')).toBe(true);
  rerender(<PageWideCardImage src='a.png' alt='A school in Kenya' />);
  expect(screen.getByRole('img', { name: 'A school in Kenya' })).toBe(image);
});

const parts: [string, ElementType, string][] = [
  ['PageWideCard', PageWideCard, 'DIV'],
  ['PageWideCardContainer', PageWideCardContainer, 'DIV'],
  ['PageWideCardContent', PageWideCardContent, 'DIV'],
  ['PageWideCardHeader', PageWideCardHeader, 'DIV'],
  ['PageWideCardFooter', PageWideCardFooter, 'DIV'],
  ['PageWideCardTag', PageWideCardTag, 'DIV'],
  ['PageWideCardTitle', PageWideCardTitle, 'DIV'],
  ['PageWideCardDescription', PageWideCardDescription, 'DIV'],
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
