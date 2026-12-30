import type * as React from 'react';

import { cn } from '@/lib/utils';

/**
 * Shows data in rows and columns, so that people can compare it.
 *
 * For items that people don't compare, use a list or a `Grid` with cards.
 *
 * Put a `TableHeader` and a `TableBody` in it, and a `TableCaption` as the first part to tell what the table is about. The text doesn't go to a new line, so a wide table scrolls sideways.
 */
function Table({ className, ...props }: React.ComponentProps<'table'>) {
  return (
    <div data-slot='table-container' className='relative w-full overflow-x-auto'>
      <table data-slot='table' className={cn('w-full caption-bottom', className)} {...props} />
    </div>
  );
}

/** The top of the table, with one `TableRow` of `TableHead` cells. */
function TableHeader({ className, ...props }: React.ComponentProps<'thead'>) {
  return (
    <thead data-slot='table-header' className={cn('[&>tr]:border-b-0', className)} {...props} />
  );
}

/** The rows with the data. */
function TableBody({ className, ...props }: React.ComponentProps<'tbody'>) {
  return (
    <tbody
      data-slot='table-body'
      className={cn('[&>tr]:border-stroke [&>tr]:border-b', className)}
      {...props}
    />
  );
}

/** The last row, such as a total. */
function TableFooter({ className, ...props }: React.ComponentProps<'tfoot'>) {
  return (
    <tfoot
      data-slot='table-footer'
      className={cn('border-stroke border-b font-medium', className)}
      {...props}
    />
  );
}

/** One row, in the header, the body or the footer. */
function TableRow({ className, ...props }: React.ComponentProps<'tr'>) {
  return <tr data-slot='table-row' className={className} {...props} />;
}

/** The name of a column. At the start of a row, use it with `scope='row'` for the name of that row. */
function TableHead({ className, ...props }: React.ComponentProps<'th'>) {
  return (
    <th
      data-slot='table-head'
      className={cn(
        'whitespace-nowrap bg-surface py-3 pr-10 pl-3 text-left align-middle font-semibold text-p-responsive has-[[role=checkbox]]:pr-0 rtl:pr-3 rtl:pl-10 rtl:text-right *:[[role=checkbox]]:translate-y-0.5',
        className,
      )}
      {...props}
    />
  );
}

/** One value. */
function TableCell({ className, ...props }: React.ComponentProps<'td'>) {
  return (
    <td
      data-slot='table-cell'
      className={cn(
        'whitespace-nowrap py-3 pr-10 pl-3 align-middle text-p-responsive has-[[role=checkbox]]:pr-0 rtl:pr-3 rtl:pl-10 *:[[role=checkbox]]:translate-y-0.5',
        className,
      )}
      {...props}
    />
  );
}

/** What the table is about, and the source. It shows under the table, but screen readers read it out first. */
function TableCaption({ className, ...props }: React.ComponentProps<'caption'>) {
  return (
    <caption
      data-slot='table-caption'
      className={cn('mt-4 text-content-tertiary text-sm', className)}
      {...props}
    />
  );
}

export { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow };
