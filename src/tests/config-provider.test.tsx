import { render, screen } from '@testing-library/react';
import { afterEach, expect, test } from 'vitest';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
} from '../components/ui/dropdown-menu';
import { Tabs, TabsList, TabsTrigger } from '../components/ui/tabs';
import { ConfigProvider } from '../config-provider';

const root = document.documentElement;
const getVar = (name: string) => root.style.getPropertyValue(name);

afterEach(() => {
  root.removeAttribute('style');
  root.removeAttribute('dir');
});

test('removes its variables on unmount', () => {
  const { unmount } = render(
    <ConfigProvider
      config={{ gray: { 100: 'red' }, primary: { hover: 'blue' }, customColors: { brand: 'lime' } }}
    >
      x
    </ConfigProvider>,
  );
  expect(getVar('--gray-100')).toBe('red');
  expect(getVar('--primary-hover')).toBe('blue');
  expect(getVar('--brand')).toBe('lime');

  unmount();
  expect(getVar('--gray-100')).toBe('');
  expect(getVar('--primary-hover')).toBe('');
  expect(getVar('--brand')).toBe('');
});

test('a config change drops removed values and keeps the others', () => {
  const { rerender } = render(
    <ConfigProvider config={{ ring: 'red', background: 'white' }}>x</ConfigProvider>,
  );
  rerender(<ConfigProvider config={{ background: 'white' }}>x</ConfigProvider>);
  expect(getVar('--ring')).toBe('');
  expect(getVar('--background')).toBe('white');

  rerender(<ConfigProvider>x</ConfigProvider>);
  expect(getVar('--background')).toBe('');
});

test('leaves other inline styles on the root alone', () => {
  root.style.setProperty('color-scheme', 'dark');
  const { unmount } = render(<ConfigProvider config={{ ring: 'red' }}>x</ConfigProvider>);
  unmount();
  expect(getVar('--ring')).toBe('');
  expect(getVar('color-scheme')).toBe('dark');
});

test('sets --gray-650', () => {
  render(<ConfigProvider config={{ gray: { 650: 'red' } }}>x</ConfigProvider>);
  expect(getVar('--gray-650')).toBe('red');
});

test('rtl sets dir on the root and restores the previous value', () => {
  root.dir = 'ltr';
  const { rerender, unmount } = render(<ConfigProvider isRtl>x</ConfigProvider>);
  expect(root.dir).toBe('rtl');

  rerender(<ConfigProvider isRtl={false}>x</ConfigProvider>);
  expect(root.dir).toBe('ltr');

  rerender(<ConfigProvider isRtl>x</ConfigProvider>);
  expect(root.dir).toBe('rtl');
  unmount();
  expect(root.dir).toBe('ltr');
});

test('removes dir from the root when there was none before', () => {
  const { rerender } = render(<ConfigProvider isRtl>x</ConfigProvider>);
  expect(root.dir).toBe('rtl');
  rerender(<ConfigProvider>x</ConfigProvider>);
  expect(root.dir).toBe('');
});

test('leaves dir on the root alone when isRtl is not passed', () => {
  root.dir = 'rtl';
  const { unmount } = render(<ConfigProvider>x</ConfigProvider>);
  expect(root.dir).toBe('rtl');
  unmount();
  expect(root.dir).toBe('rtl');
});

test('rtl reaches Radix components, also in a portal', () => {
  render(
    <ConfigProvider isRtl>
      <Tabs>
        <TabsList>
          <TabsTrigger value='a'>A</TabsTrigger>
        </TabsList>
      </Tabs>
      <DropdownMenu open modal={false}>
        <DropdownMenuContent>
          <DropdownMenuItem>Item</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </ConfigProvider>,
  );
  expect(screen.getByRole('menu').dir).toBe('rtl');
  expect(screen.getByRole('tab').closest('[dir]')?.getAttribute('dir')).toBe('rtl');
});
