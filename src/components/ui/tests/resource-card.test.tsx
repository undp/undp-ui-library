import { render, screen } from '@testing-library/react';
import { createRef, type ElementType } from 'react';
import { expect, test } from 'vitest';
import {
  ResourceCard,
  ResourceCardContent,
  ResourceCardDescription,
  ResourceCardFooter,
  ResourceCardImage,
  ResourceCardTitle,
} from '../resource-card';

test('the whole card is a link', () => {
  render(
    <ResourceCard href='/report' target='_blank'>
      <ResourceCardImage imageSrc='a.png' />
      <ResourceCardTitle>Annual report</ResourceCardTitle>
    </ResourceCard>,
  );
  const link = screen.getByRole<HTMLAnchorElement>('link', { name: 'Annual report' });
  expect(link.getAttribute('href')).toBe('/report');
  expect(link.target).toBe('_blank');
});

test('imageAlt names the image, and without it the image is decorative', () => {
  const { rerender } = render(<ResourceCardImage imageSrc='a.png' />);
  const image = screen.getByRole('presentation');
  expect(image.getAttribute('src')).toBe('a.png');
  rerender(<ResourceCardImage imageSrc='a.png' imageAlt='Report cover' />);
  expect(screen.getByRole('img', { name: 'Report cover' })).toBe(image);
});

test('aspectRatio and hasHoverColor change the image and stay out of the DOM', () => {
  const ref = createRef<HTMLDivElement>();
  const { rerender } = render(
    <ResourceCardImage ref={ref} imageSrc='a.png' imageAlt='Cover' className='my-image' />,
  );
  const image = screen.getByRole('img');
  expect(ref.current).toBe(image.parentElement);
  expect(ref.current?.classList.contains('my-image')).toBe(true);
  expect(image.classList.contains('aspect-[3/4]')).toBe(true);
  expect(image.nextElementSibling).not.toBeNull();
  rerender(
    <ResourceCardImage
      ref={ref}
      imageSrc='a.png'
      imageAlt='Cover'
      aspectRatio='square'
      hasHoverColor={false}
    />,
  );
  expect(image.classList.contains('aspect-square')).toBe(true);
  expect(image.nextElementSibling).toBeNull();
  expect(ref.current?.getAttributeNames()).toEqual(['class']);
});

const PARTS: [string, ElementType, string][] = [
  ['ResourceCard', ResourceCard, 'A'],
  ['ResourceCardContent', ResourceCardContent, 'DIV'],
  ['ResourceCardTitle', ResourceCardTitle, 'DIV'],
  ['ResourceCardDescription', ResourceCardDescription, 'DIV'],
  ['ResourceCardFooter', ResourceCardFooter, 'DIV'],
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
