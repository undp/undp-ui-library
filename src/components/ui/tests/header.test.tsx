import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test } from 'vitest';
import { HeaderMainNavUnit } from '../header';

test('the menu button has a name and says if the menu is open', async () => {
  render(<HeaderMainNavUnit>Links</HeaderMainNavUnit>);
  expect(screen.getByRole('button', { name: 'Menu', expanded: false })).toBeTruthy();
  await userEvent.click(screen.getByRole('button'));
  expect(screen.getByRole('button', { name: 'Menu', expanded: true })).toBeTruthy();
});
