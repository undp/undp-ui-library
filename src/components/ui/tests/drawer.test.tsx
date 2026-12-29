import { render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { expect, test, vi } from 'vitest';
import { Drawer, DrawerContent, DrawerTitle, DrawerTrigger } from '../drawer';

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

test('renders on a server, where document does not exist', () => {
  vi.stubGlobal('document', undefined);
  const html = renderToString(
    <Drawer>
      <DrawerTrigger>Open</DrawerTrigger>
      <DrawerContent inPortal={false}>Content</DrawerContent>
    </Drawer>,
  );
  vi.unstubAllGlobals();
  expect(html).toContain('Open');
});
