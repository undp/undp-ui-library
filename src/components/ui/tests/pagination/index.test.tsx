import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Profiler, useState } from 'react';
import { afterEach, expect, test, vi } from 'vitest';
import { Pagination } from '../../pagination';

afterEach(() => {
  vi.restoreAllMocks();
});

const ACTIVE = 'my-active';
const PROPS = { pageSize: 10, classNames: { active: ACTIVE }, onValueChange: () => {} };
const getActive = () => document.querySelector(`.${ACTIVE}`)?.textContent;
const getPages = () =>
  screen
    .getAllByRole('listitem')
    .slice(1, -1)
    .map((item) => item.querySelector('button')?.textContent ?? '…');

test('two ellipses have different keys', () => {
  const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
  render(<Pagination {...PROPS} noOfItems={100} defaultPage={5} />);
  expect(getPages()).toEqual(['1', '…', '4', '5', '6', '…', '10']);
  expect(consoleError).not.toHaveBeenCalled();
});

test('the page list is right in the first render, without a second pass', () => {
  const onRender = vi.fn();
  const ui = (noOfItems: number) => (
    <Profiler id='pagination' onRender={onRender}>
      <Pagination {...PROPS} noOfItems={noOfItems} />
    </Profiler>
  );
  const { rerender } = render(ui(30));
  expect(getPages()).toEqual(['1', '2', '3']);
  onRender.mockClear();
  rerender(ui(50));
  expect(getPages()).toEqual(['1', '2', '3', '4', '5']);
  expect(onRender).toHaveBeenCalledTimes(1);
});

test('clamps the current page when noOfItems shrinks and for an invalid defaultPage', async () => {
  const onValueChange = vi.fn();
  const { rerender } = render(
    <Pagination {...PROPS} noOfItems={100} defaultPage={10} onValueChange={onValueChange} />,
  );
  expect(getActive()).toBe('10');
  rerender(<Pagination {...PROPS} noOfItems={30} defaultPage={10} onValueChange={onValueChange} />);
  expect(getActive()).toBe('3');
  await userEvent.click(screen.getByLabelText('Go to previous page'));
  expect(onValueChange.mock.calls).toEqual([[2]]);
  expect(getActive()).toBe('2');
});

test.each([
  [0, '1'],
  [99, '5'],
])('defaultPage %s shows page %s', (defaultPage, expected) => {
  render(<Pagination {...PROPS} noOfItems={50} defaultPage={defaultPage} />);
  expect(getActive()).toBe(expected);
});

test('renders no page numbers and no crash when noOfItems is 0', () => {
  render(<Pagination {...PROPS} noOfItems={0} />);
  expect(getPages()).toEqual([]);
});

test('a controlled page follows the prop only', async () => {
  const onValueChange = vi.fn();
  const { rerender } = render(
    <Pagination {...PROPS} noOfItems={50} page={2} onValueChange={onValueChange} />,
  );
  expect(getActive()).toBe('2');
  await userEvent.click(screen.getByText('4'));
  await userEvent.click(screen.getByLabelText('Go to next page'));
  expect(onValueChange.mock.calls).toEqual([[4], [3]]);
  expect(getActive()).toBe('2');
  rerender(<Pagination {...PROPS} noOfItems={50} page={5} onValueChange={onValueChange} />);
  expect(getActive()).toBe('5');
});

test('a parent that updates page moves one page per click', async () => {
  function Parent() {
    const [page, setPage] = useState(1);
    return <Pagination {...PROPS} noOfItems={50} page={page} onValueChange={setPage} />;
  }
  render(<Parent />);
  await userEvent.click(screen.getByLabelText('Go to next page'));
  expect(getActive()).toBe('2');
  await userEvent.click(screen.getByText('5'));
  expect(getActive()).toBe('5');
});

test('only the current page has aria-current', async () => {
  render(<Pagination {...PROPS} noOfItems={30} />);
  expect(screen.getAllByRole('button', { current: 'page' })).toEqual([
    screen.getByRole('button', { name: '1' }),
  ]);
  await userEvent.click(screen.getByRole('button', { name: '2' }));
  expect(screen.getAllByRole('button', { current: 'page' })).toEqual([
    screen.getByRole('button', { name: '2' }),
  ]);
});
