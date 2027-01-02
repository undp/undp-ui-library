import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef, useState } from 'react';
import { expect, test, vi } from 'vitest';
import { Search } from '../input-search';

test('calls the consumer handlers as well as the internal ones', async () => {
  const onChange = vi.fn();
  const onFocus = vi.fn();
  const onBlur = vi.fn();
  const onKeyDown = vi.fn();
  const onSearch = vi.fn();
  render(
    <Search
      onChange={onChange}
      onFocus={onFocus}
      onBlur={onBlur}
      onKeyDown={onKeyDown}
      onSearch={onSearch}
    />,
  );
  await userEvent.click(screen.getByRole('textbox'));
  expect(onFocus).toHaveBeenCalledTimes(1);
  expect(screen.queryByText('Search...')).toBeNull();

  await userEvent.keyboard('a{Enter}');
  expect(onChange).toHaveBeenCalledTimes(1);
  expect(onKeyDown).toHaveBeenCalledTimes(2);
  expect(onSearch.mock.calls).toEqual([['a'], ['a']]);

  await userEvent.keyboard('{Backspace}');
  await userEvent.tab();
  expect(onBlur).toHaveBeenCalledTimes(1);
  expect(screen.getByText('Search...')).toBeTruthy();
});

test('ref points to the input', () => {
  const ref = createRef<HTMLInputElement>();
  render(<Search ref={ref} />);
  expect(ref.current).toBe(screen.getByRole('textbox'));
});

test('defaultValue hides the overlay and is searched with Enter and the button', async () => {
  const onSearch = vi.fn();
  render(<Search defaultValue='water' onSearch={onSearch} isSearchOnlyOnClick />);
  expect(screen.queryByText('Search...')).toBeNull();
  await userEvent.type(screen.getByRole('textbox'), '{Enter}');
  await userEvent.click(screen.getByRole('button'));
  expect(onSearch.mock.calls).toEqual([['water'], ['water']]);
});

test('a controlled value drives the overlay and the searched text', async () => {
  const onSearch = vi.fn();
  function Parent() {
    const [value, setValue] = useState('water');
    return (
      <>
        <Search
          value={value}
          onChange={(event) => setValue(event.target.value.toUpperCase())}
          onSearch={onSearch}
          isSearchOnlyOnClick
        />
        <button type='button' onClick={() => setValue('')}>
          Clear
        </button>
      </>
    );
  }
  render(<Parent />);
  expect(screen.queryByText('Search...')).toBeNull();
  await userEvent.type(screen.getByRole('textbox'), 's{Enter}');
  expect(onSearch.mock.calls).toEqual([['WATERS']]);

  await userEvent.click(screen.getByText('Clear'));
  expect(screen.getByText('Search...')).toBeTruthy();
});

test('buttonColor is not added as a class and replaces the fallback classes', () => {
  const { rerender } = render(<Search buttonColor='primary' />);
  const button = screen.getByRole('button');
  expect(button.classList.contains('primary')).toBe(false);
  expect(button.classList.contains('bg-transparent')).toBe(false);

  rerender(<Search />);
  expect(button.classList.contains('bg-transparent')).toBe(true);
});

test('Enter in a form calls onSearch once', async () => {
  const onSearch = vi.fn();
  render(
    <form onSubmit={(event) => event.preventDefault()}>
      <Search isSearchOnlyOnClick defaultValue='abc' onSearch={onSearch} />
    </form>,
  );
  await userEvent.type(screen.getByRole('textbox'), '{Enter}');
  expect(onSearch.mock.calls).toEqual([['abc']]);
});

test('the search button has a name', () => {
  const { rerender } = render(<Search />);
  expect(screen.getByRole('button', { name: 'Search' })).toBeTruthy();
  rerender(<Search buttonChildren='Go' />);
  expect(screen.getByRole('button', { name: 'Go' })).toBeTruthy();
});
