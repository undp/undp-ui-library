import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ComponentProps } from 'react';
import { beforeAll, expect, test, vi } from 'vitest';
import { LanguageSwitcher } from '../../language-switcher/index';

beforeAll(() => {
  Element.prototype.hasPointerCapture = () => false;
  Element.prototype.scrollIntoView = () => {};
});

const OPTIONS = [
  { id: 'en', label: 'English' },
  { id: 'fr', label: 'Français' },
];

const Example = (props: Partial<ComponentProps<typeof LanguageSwitcher>>) => (
  <LanguageSwitcher options={OPTIONS} defaultValue='en' {...props} />
);

test.each([
  [
    'the mouse',
    async () => {
      await userEvent.click(screen.getByRole('combobox'));
      await userEvent.click(screen.getByRole('option', { name: 'Français' }));
    },
  ],
  ['the keyboard', () => userEvent.keyboard('{Tab}{Enter}{ArrowDown}{Enter}')],
])('%s changes the language', async (_name, change) => {
  const onValueChange = vi.fn();
  render(<Example onValueChange={onValueChange} />);
  expect(screen.getByRole('combobox').textContent).toContain('English');
  await change();
  expect(onValueChange.mock.calls).toEqual([['fr']]);
  expect(screen.getByRole('combobox').textContent).toContain('Français');
  expect(screen.queryByRole('listbox')).toBeNull();
});

test('a controlled value only changes with the prop', async () => {
  const onValueChange = vi.fn();
  const { rerender } = render(<Example value='en' onValueChange={onValueChange} />);
  await userEvent.click(screen.getByRole('combobox'));
  expect(screen.getByRole('option', { selected: true }).textContent).toBe('English');
  await userEvent.click(screen.getByRole('option', { name: 'Français' }));
  expect(onValueChange).toHaveBeenCalledWith('fr');
  expect(screen.getByRole('combobox').textContent).toContain('English');
  rerender(<Example value='fr' />);
  expect(screen.getByRole('combobox').textContent).toContain('Français');
});

test.each([
  [undefined, false],
  [true, false],
  [false, true],
])('with isInPortal={%s}, the list is inside the container: %s', async (isInPortal, inside) => {
  const { container } = render(<Example isInPortal={isInPortal} />);
  await userEvent.click(screen.getByRole('combobox'));
  expect(container.contains(screen.getByRole('listbox'))).toBe(inside);
});

test('has a name', () => {
  render(<Example />);
  expect(screen.getByRole('combobox', { name: 'Switch language' })).toBeTruthy();
});
