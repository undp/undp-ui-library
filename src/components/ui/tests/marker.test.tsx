import { render, screen } from '@testing-library/react';
import { createRef, type ElementType } from 'react';
import { expect, test } from 'vitest';
import { Marker, MarkerContent, MarkerIcon } from '../marker';

test('variant sets a class and stays out of the DOM', () => {
  const { rerender } = render(<Marker>Today</Marker>);
  const marker = screen.getByText('Today');
  expect(marker.dataset.variant).toBe('default');
  expect(marker.classList.contains('border-b')).toBe(false);
  rerender(<Marker variant='border'>Today</Marker>);
  expect(marker.dataset.variant).toBe('border');
  expect(marker.classList.contains('border-b')).toBe(true);
  expect(marker.hasAttribute('variant')).toBe(false);
});

test('with asChild, the marker is the link inside it', () => {
  const { container } = render(
    <Marker asChild className='my-marker'>
      <a href='/today'>Today</a>
    </Marker>,
  );
  const link = screen.getByRole('link', { name: 'Today' });
  expect(container.firstElementChild).toBe(link);
  expect(link.classList.contains('my-marker')).toBe(true);
});

test('its icon is hidden from screen readers', () => {
  render(<MarkerIcon>Icon</MarkerIcon>);
  expect(screen.getByText('Icon').getAttribute('aria-hidden')).toBe('true');
});

const parts: [string, ElementType, string][] = [
  ['Marker', Marker, 'DIV'],
  ['MarkerIcon', MarkerIcon, 'SPAN'],
  ['MarkerContent', MarkerContent, 'SPAN'],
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
