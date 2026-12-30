import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { expect, test } from 'vitest';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '../table';

const ref = createRef<HTMLTableElement>();
const Example = () => (
  <Table ref={ref} className='my-table' data-test='table'>
    <TableCaption className='my-caption'>Budget</TableCaption>
    <TableHeader className='my-header'>
      <TableRow>
        <TableHead scope='col' className='my-head'>
          Year
        </TableHead>
      </TableRow>
    </TableHeader>
    <TableBody className='my-body'>
      <TableRow className='my-row'>
        <TableCell colSpan={2} className='my-cell'>
          2024
        </TableCell>
      </TableRow>
    </TableBody>
    <TableFooter className='my-footer' />
  </Table>
);

test('is a real table that is named by its caption', () => {
  render(<Example />);
  const table = screen.getByRole('table', { name: 'Budget' });
  expect(table.contains(screen.getByRole('columnheader', { name: 'Year' }))).toBe(true);
  expect(screen.getAllByRole('row')).toHaveLength(2);
  expect(screen.getByRole<HTMLTableCellElement>('cell', { name: '2024' }).colSpan).toBe(2);
});

test('className goes to each part, and ref and other props to the table', () => {
  render(<Example />);
  const table = screen.getByRole('table');
  expect(ref.current).toBe(table);
  expect(table.dataset.test).toBe('table');
  expect(table.matches('table.my-table')).toBe(true);
  for (const selector of [
    'caption.my-caption',
    'thead.my-header th.my-head',
    'tbody.my-body > tr.my-row > td.my-cell',
    'tfoot.my-footer',
  ]) {
    expect(table.querySelector(selector), selector).not.toBeNull();
  }
});
