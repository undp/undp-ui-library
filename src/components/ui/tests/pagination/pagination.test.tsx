import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef, type ElementType } from 'react';
import { expect, test, vi } from 'vitest';
import {
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PaginationUnit,
} from '../../pagination/pagination';

test('is a named nav with a list of buttons, and the ellipsis is read out', () => {
  render(
    <PaginationUnit>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink>1</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis className='my-ellipsis' />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext />
        </PaginationItem>
      </PaginationContent>
    </PaginationUnit>,
  );
  const nav = screen.getByRole('navigation', { name: 'pagination' });
  expect(nav.contains(screen.getByRole('list'))).toBe(true);
  expect(screen.getAllByRole('listitem')).toHaveLength(4);
  expect(screen.getAllByRole('button')).toEqual([
    screen.getByRole('button', { name: 'Go to previous page' }),
    screen.getByRole('button', { name: '1' }),
    screen.getByRole('button', { name: 'Go to next page' }),
  ]);
  const ellipsis = nav.querySelector('.my-ellipsis');
  expect(ellipsis?.textContent).toBe('More pages');
  expect(ellipsis?.closest('[aria-hidden]')).toBeNull();
});

test.each([
  ['PaginationPrevious', PaginationPrevious],
  ['PaginationNext', PaginationNext],
  ['PaginationLink', PaginationLink],
])('%s calls onClick, does not submit a form, and gets className', async (_name, Part) => {
  const onClick = vi.fn();
  const onSubmit = vi.fn((event: { preventDefault: () => void }) => event.preventDefault());
  render(
    <form onSubmit={onSubmit}>
      <Part onClick={onClick} className='my-button' />
    </form>,
  );
  const button = screen.getByRole('button');
  await userEvent.click(button);
  expect(onClick).toHaveBeenCalledTimes(1);
  expect(onSubmit).not.toHaveBeenCalled();
  expect(button.classList.contains('my-button')).toBe(true);
});

test('the nav, previous and next can have another aria-label', () => {
  render(
    <PaginationUnit aria-label='Pages of results'>
      <PaginationPrevious aria-label='Page précédente' />
      <PaginationNext aria-label='Page suivante' />
    </PaginationUnit>,
  );
  expect(screen.getByRole('navigation', { name: 'Pages of results' })).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Page précédente' })).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Page suivante' })).toBeTruthy();
});

const PARTS: [string, ElementType, string][] = [
  ['PaginationUnit', PaginationUnit, 'NAV'],
  ['PaginationContent', PaginationContent, 'UL'],
  ['PaginationItem', PaginationItem, 'LI'],
  ['PaginationLink', PaginationLink, 'BUTTON'],
];

test.each(PARTS)('%s: className, ref and other props go to its element', (_name, Part, tag) => {
  const ref = createRef<HTMLElement>();
  render(
    <Part ref={ref} className='my-part' data-test='yes'>
      Text
    </Part>,
  );
  const element = screen.getByText('Text');
  expect(ref.current).toBe(element);
  expect(element.tagName).toBe(tag);
  expect(element.classList.contains('my-part')).toBe(true);
  expect(element.dataset.test).toBe('yes');
});
