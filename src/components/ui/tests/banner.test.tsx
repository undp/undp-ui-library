import { render, screen } from '@testing-library/react';
import { type ComponentProps, createRef, type ElementType } from 'react';
import { expect, test } from 'vitest';
import { Banner, BannerBody, BannerBodyContent, BannerBodySidebar } from '../banner';

const Example = (props: ComponentProps<typeof Banner>) => (
  <Banner {...props} data-testid='banner'>
    <BannerBody data-testid='body'>
      <BannerBodySidebar>Sidebar</BannerBodySidebar>
      <BannerBodyContent>Content</BannerBodyContent>
    </BannerBody>
  </Banner>
);

test('passes its layout props to its parts, also when they change', () => {
  const { rerender } = render(<Example bodyMaxWidth='xs' bodyGap='xs' sidebarWidth='sm' />);
  const body = screen.getByTestId('body').classList;
  const sidebar = screen.getByText('Sidebar').classList;
  expect(body.contains('max-w-[1024px]')).toBe(true);
  expect(body.contains('gap-2')).toBe(true);
  expect(sidebar.contains('sm:w-1/4')).toBe(true);
  rerender(<Example bodyMaxWidth='lg' bodyGap='none' sidebarWidth='lg' />);
  expect(body.contains('max-w-[1600px]')).toBe(true);
  expect(body.contains('gap-0')).toBe(true);
  expect(sidebar.contains('sm:w-1/2')).toBe(true);
});

test('its own props set a class and stay out of the DOM', () => {
  render(
    <Example
      backgroundColor='sdg-1'
      padding='none'
      bodyMaxWidth='xs'
      bodyGap='xs'
      sidebarWidth='sm'
    />,
  );
  const banner = screen.getByTestId('banner');
  expect(banner.classList.contains('bg-sdg-1')).toBe(true);
  expect(banner.classList.contains('px-0')).toBe(true);
  expect(banner.getAttributeNames().sort()).toEqual(['class', 'data-testid']);
});

const parts: [string, ElementType, string][] = [
  ['Banner', Banner, 'DIV'],
  ['BannerBody', BannerBody, 'DIV'],
  ['BannerBodySidebar', BannerBodySidebar, 'DIV'],
  ['BannerBodyContent', BannerBodyContent, 'DIV'],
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

test('the warning background has dark text', () => {
  render(<Example backgroundColor='warning' />);
  expect(screen.getByTestId('banner').classList.contains('text-content-primary')).toBe(true);
});
