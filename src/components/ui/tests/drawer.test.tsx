import { render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { expect, test, vi } from 'vitest';
import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '../drawer';

test('the close button has a name', () => {
  render(
    <Drawer open>
      <DrawerContent aria-describedby={undefined}>
        <DrawerTitle>Title</DrawerTitle>
      </DrawerContent>
    </Drawer>,
  );
  expect(screen.getByRole('button', { name: 'Close' })).toBeTruthy();
});

const sidePadding = (element: HTMLElement) =>
  element.className.split(' ').filter((name) => /^(md:)?p[lr]-/.test(name));

test('the header has the same side padding as the body, unless it is indented', () => {
  render(
    <>
      <DrawerHeader>Header</DrawerHeader>
      <DrawerHeader isIndented>Indented header</DrawerHeader>
      <DrawerBody>Body</DrawerBody>
    </>,
  );
  const body = sidePadding(screen.getByText('Body'));
  expect(body).toHaveLength(4);
  expect(sidePadding(screen.getByText('Header'))).toEqual(body);
  expect(sidePadding(screen.getByText('Indented header'))).toContain('md:pl-35');
});

test.each([
  ['right', true],
  ['left', true],
  ['top', false],
  ['bottom', false],
] as const)('a drawer from the %s has less padding on the right: %s', (direction, hasLessPadding) => {
  render(
    <Drawer open direction={direction}>
      <DrawerContent aria-describedby={undefined}>
        <DrawerTitle>Title</DrawerTitle>
      </DrawerContent>
    </Drawer>,
  );
  const content = screen.getByRole('dialog');
  expect(content.dataset.vaulDrawerDirection).toBe(direction);
  expect(
    content.classList.contains(
      `data-[vaul-drawer-direction=${direction}]:[--drawer-pr:--spacing(3)]`,
    ),
  ).toBe(hasLessPadding);
});

test('className can change the side padding', () => {
  render(<DrawerBody className='md:pr-20 md:pl-20'>Body</DrawerBody>);
  expect(sidePadding(screen.getByText('Body'))).toEqual(['pr-3', 'pl-3', 'md:pr-20', 'md:pl-20']);
});

test('renders on a server, where document does not exist', () => {
  vi.stubGlobal('document', undefined);
  const html = renderToString(
    <Drawer>
      <DrawerTrigger>Open</DrawerTrigger>
      <DrawerContent isInPortal={false}>Content</DrawerContent>
    </Drawer>,
  );
  vi.unstubAllGlobals();
  expect(html).toContain('Open');
});
