import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { FormEvent, ReactNode } from 'react';
import { afterEach, expect, test, vi } from 'vitest';
import { Button } from '../button';
import { Search } from '../input-search';

const ICON = '.button-end-icon';

afterEach(() => {
  vi.restoreAllMocks();
});

test('asChild renders the child with the button classes, text and arrow icon', () => {
  const consoleError = vi.spyOn(console, 'error');
  const { container } = render(
    <Button asChild className='from-button'>
      <a href='/x' className='from-child'>
        Go
      </a>
    </Button>,
  );
  expect(container.children).toHaveLength(1);
  const link = screen.getByRole('link', { name: /^Go/ });
  expect(container.firstElementChild).toBe(link);
  expect(container.querySelectorAll('a')).toHaveLength(1);
  expect(container.querySelector('button')).toBeNull();
  expect(link.textContent).toContain('Go');
  expect(link.getAttribute('href')).toBe('/x');
  expect(link.getAttribute('data-slot')).toBe('button');
  expect(link.className).toContain('group/btn');
  expect(link.className).toContain('from-button');
  expect(link.className).toContain('from-child');
  expect(link.querySelectorAll(ICON)).toHaveLength(1);
  expect(consoleError).not.toHaveBeenCalled();
});

test('asChild with endIcon="none" renders no icon', () => {
  render(
    <Button asChild endIcon='none'>
      <a href='/x'>Go</a>
    </Button>,
  );
  const link = screen.getByRole('link', { name: /^Go/ });
  expect(link.querySelector(ICON)).toBeNull();
});

test('a normal button renders its children and icon', () => {
  const { container } = render(
    <Button>
      <span>Save</span> now
    </Button>,
  );
  const button = screen.getByRole('button', { name: /Save\s*now/ });
  expect(container.firstElementChild).toBe(button);
  expect(button.querySelectorAll(ICON)).toHaveLength(1);
});

test('a normal button with endIcon="none" renders no icon', () => {
  render(<Button endIcon='none'>Save</Button>);
  expect(screen.getByRole('button', { name: 'Save' }).querySelector(ICON)).toBeNull();
});

const renderInForm = (children: ReactNode) => {
  const onSubmit = vi.fn((event: FormEvent) => event.preventDefault());
  render(<form onSubmit={onSubmit}>{children}</form>);
  return onSubmit;
};

test('does not submit a form by default', async () => {
  const onSubmit = renderInForm(<Button>Cancel</Button>);
  await userEvent.click(screen.getByRole('button'));
  expect(onSubmit).not.toHaveBeenCalled();
});

test('type="submit" submits a form', async () => {
  const onSubmit = renderInForm(<Button type='submit'>Send</Button>);
  await userEvent.click(screen.getByRole('button'));
  expect(onSubmit).toHaveBeenCalledTimes(1);
});

test('asChild adds no default type to the child', () => {
  render(
    <Button asChild>
      <a href='/x'>Go</a>
    </Button>,
  );
  expect(screen.getByRole('link').hasAttribute('type')).toBe(false);
});

test('the Search button still submits a surrounding form', async () => {
  const onSubmit = renderInForm(<Search />);
  await userEvent.click(screen.getByRole('button'));
  expect(onSubmit).toHaveBeenCalledTimes(1);
});
