import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { Drawer, DrawerContent, DrawerTitle } from './drawer';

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
