import { render } from '@testing-library/react';
import { afterEach, expect, test } from 'vitest';
import { ConfigProvider } from './ConfigProvider';

const root = document.documentElement;
const getVar = (name: string) => root.style.getPropertyValue(name);

afterEach(() => root.removeAttribute('style'));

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
