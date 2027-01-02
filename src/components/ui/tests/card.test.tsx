import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { expect, test, vi } from 'vitest';
import { Card, CardHeader, CardImage, CardTag, CardTitle } from '../card';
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
test('parts that do not use hasBorder, size or imageWidth do not accept them', () => {
  const elements = [
    // @ts-expect-error size is not used by CardHeader
    <CardHeader key='header' size='sm' />,
    // @ts-expect-error imageWidth is not used by PageWideCardContent
    <PageWideCardContent key='content' imageWidth='sm' />,
    // @ts-expect-error imageWidth is not used by PageWideCardHeader
    <PageWideCardHeader key='wide-header' imageWidth='sm' />,
    // @ts-expect-error border is not used by PageWideCardContainer
    <PageWideCardContainer key='container' hasBorder />,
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

test('hasHoverColor={false} removes every hover class, and keeps the colours', () => {
  const { rerender } = render(<Card backgroundColor='sdg-1'>Card</Card>);
  const { classList } = screen.getByText('Card');
  expect(classList.contains('hover:bg-sdg-1-hover')).toBe(true);
  expect(classList.contains('group')).toBe(true);
  rerender(
    <Card backgroundColor='sdg-1' hasHoverColor={false}>
      Card
    </Card>,
  );
  expect([...classList].filter((name) => name === 'group' || name.includes('hover'))).toEqual([]);
  expect(classList.contains('bg-sdg-1')).toBe(true);
  expect(classList.contains('text-content-reverse')).toBe(true);
  expect(screen.getByText('Card').getAttributeNames()).toEqual(['class']);
});

test('CardTag only loses the space under it if the title comes right after it', () => {
  const { container, rerender } = render(
    <Card>
      <CardTag>Tag</CardTag>
      <CardTitle>Title</CardTitle>
    </Card>,
  );
  const selector = ':has(+.card-title)';
  const { classList } = screen.getByText('Tag');
  expect(classList.contains('pb-4')).toBe(true);
  expect(classList.contains(`[&${selector}]:pb-0`)).toBe(true);
  expect(container.querySelector(`.card-tag${selector}`)).toBe(screen.getByText('Tag'));
  rerender(
    <Card>
      <CardTag>Tag</CardTag>
      <CardImage src='/a.png' />
      <CardTitle>Title</CardTitle>
    </Card>,
  );
  expect(container.querySelector(`.card-tag${selector}`)).toBeNull();
});

// Checked by tsc: an unused @ts-expect-error is a type error.
test('Card has no variant', () => {
  // @ts-expect-error variant was removed in version 4
  expect(<Card variant='with-image' />).toBeTruthy();
});

test('asChild gives the look of the card to a link', () => {
  render(
    <Card asChild className='from-card'>
      <a href='/countries' className='from-link'>
        Countries
      </a>
    </Card>,
  );
  const link = screen.getByRole('link', { name: 'Countries' });
  expect(link.getAttribute('href')).toBe('/countries');
  expect(link.parentElement?.tagName).toBe('DIV');
  expect(link.parentElement?.className).toBe('');
  for (const name of ['from-card', 'from-link', 'group', 'hover:bg-surface']) {
    expect(link.classList.contains(name)).toBe(true);
  }
});
