import { render, screen } from '@testing-library/react';
import { type ComponentProps, createRef, type ElementType } from 'react';
import { expect, test } from 'vitest';
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '../breadcrumb';

const Example = (props: ComponentProps<typeof Breadcrumb>) => (
  <Breadcrumb {...props}>
    <BreadcrumbList>
      <BreadcrumbItem>
        <BreadcrumbLink href='/home'>Home</BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <BreadcrumbPage>Report</BreadcrumbPage>
      </BreadcrumbItem>
    </BreadcrumbList>
  </Breadcrumb>
);

test('is a named nav with a list, where only the last page is current', () => {
  const { rerender } = render(<Example />);
  const nav = screen.getByRole('navigation', { name: 'breadcrumb' });
  expect(nav.contains(screen.getByRole('list'))).toBe(true);
  expect(screen.getByRole('link', { name: 'Home' }).getAttribute('href')).toBe('/home');
  expect(document.querySelectorAll('[aria-current]')).toHaveLength(1);
  expect(screen.getByText('Report').getAttribute('aria-current')).toBe('page');
  rerender(<Example aria-label='You are here' />);
  expect(screen.getByRole('navigation', { name: 'You are here' })).toBe(nav);
});

test('separators are hidden from screen readers', () => {
  render(<Example />);
  expect(screen.getAllByRole('listitem').map((item) => item.textContent)).toEqual([
    'Home',
    'Report',
  ]);
});

test('passes variant to its parts, also when it changes', () => {
  const { rerender } = render(<Example />);
  const texts = ['Home', 'Report', '/'].map((text) => screen.getByText(text).classList);
  const getReverse = () => texts.map((classList) => classList.contains('text-content-reverse'));
  expect(getReverse()).toEqual([false, false, false]);
  rerender(<Example variant='reverse' />);
  expect(getReverse()).toEqual([true, true, true]);
  expect(screen.getByRole('navigation').hasAttribute('variant')).toBe(false);
});

const PARTS: [string, ElementType, string][] = [
  ['Breadcrumb', Breadcrumb, 'NAV'],
  ['BreadcrumbList', BreadcrumbList, 'OL'],
  ['BreadcrumbItem', BreadcrumbItem, 'LI'],
  ['BreadcrumbLink', BreadcrumbLink, 'A'],
  ['BreadcrumbPage', BreadcrumbPage, 'SPAN'],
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

test('the ellipsis is read by screen readers and gets className', () => {
  const { container } = render(<BreadcrumbEllipsis className='my-ellipsis' />);
  expect(screen.getByText('More').closest('[aria-hidden], [role=presentation]')).toBeNull();
  expect(container.firstElementChild?.classList.contains('my-ellipsis')).toBe(true);
});
