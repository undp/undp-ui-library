import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { expect, test, vi } from 'vitest';
import { Card, CardHeader, CardImage } from '../card';
import {
  PageWideCardContainer,
  PageWideCardContent,
  PageWideCardHeader,
  PageWideCardImage,
} from '../card-page-wide';
import { ResourceCardImage } from '../resource-card';

test('CardImage puts className on the wrapper and everything else on the img', async () => {
  const ref = createRef<HTMLImageElement>();
  const onClick = vi.fn();
  const { container } = render(
    <CardImage
      ref={ref}
      src='/a.png'
      alt='A cat'
      id='cat'
      className='my-wrapper'
      classNames={{ image: 'my-image' }}
      onClick={onClick}
    />,
  );
  const wrapper = container.firstElementChild as HTMLElement;
  const image = screen.getByAltText('A cat');
  expect([...wrapper.attributes].map((attribute) => attribute.name)).toEqual(['class']);
  expect(wrapper.classList.contains('my-wrapper')).toBe(true);
  expect(image.tagName).toBe('IMG');
  expect(image.id).toBe('cat');
  expect(image.getAttribute('src')).toBe('/a.png');
  expect(image.classList.contains('my-image')).toBe(true);
  expect(image.classList.contains('my-wrapper')).toBe(false);
  expect(ref.current).toBe(image);

  await userEvent.click(image);
  expect(onClick).toHaveBeenCalledTimes(1);
});

// Checked by tsc: an unused @ts-expect-error is a type error.
test('parts that do not use border, size or imageWidth do not accept them', () => {
  const elements = [
    // @ts-expect-error size is not used by CardHeader
    <CardHeader key='header' size='sm' />,
    // @ts-expect-error imageWidth is not used by PageWideCardContent
    <PageWideCardContent key='content' imageWidth='sm' />,
    // @ts-expect-error imageWidth is not used by PageWideCardHeader
    <PageWideCardHeader key='wide-header' imageWidth='sm' />,
    // @ts-expect-error border is not used by PageWideCardContainer
    <PageWideCardContainer key='container' border />,
  ];
  expect(elements).toHaveLength(4);
});

test.each([
  ['CardImage', (alt?: string) => <CardImage src='/a.png' alt={alt} />],
  ['PageWideCardImage', (alt?: string) => <PageWideCardImage src='/a.png' alt={alt} />],
  ['ResourceCardImage', (alt?: string) => <ResourceCardImage imageSrc='/a.png' imageAlt={alt} />],
])('%s is decorative unless it gets an alt text', (_name, element) => {
  const { rerender } = render(element());
  expect(screen.queryByRole('img')).toBeNull();
  expect(screen.getByRole('presentation')).toBeTruthy();
  rerender(element('A cat'));
  expect(screen.getByRole('img', { name: 'A cat' })).toBeTruthy();
});

test('hoverColor={false} removes every hover class, and keeps the colours', () => {
  const { rerender } = render(<Card backgroundColor='sdg-1'>Card</Card>);
  const { classList } = screen.getByText('Card');
  expect(classList.contains('hover:bg-sdg-1-hover')).toBe(true);
  expect(classList.contains('group')).toBe(true);
  rerender(
    <Card backgroundColor='sdg-1' hoverColor={false}>
      Card
    </Card>,
  );
  expect([...classList].filter((name) => name === 'group' || name.includes('hover'))).toEqual([]);
  expect(classList.contains('bg-sdg-1')).toBe(true);
  expect(classList.contains('text-content-reverse')).toBe(true);
  expect(screen.getByText('Card').getAttributeNames()).toEqual(['class']);
});
