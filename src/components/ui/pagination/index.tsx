import { useState } from 'react';
import { cn } from '@/lib/utils';
import {
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PaginationUnit,
} from './pagination';

const getPageNumbers = (currentPage: number, noOfPages: number) => {
  const pages: (number | 'ellipsis-start' | 'ellipsis-end')[] = [];

  if (noOfPages <= 7) {
    return Array.from({ length: noOfPages }, (_, index) => index + 1);
  }

  pages.push(1);

  if (currentPage <= 3) {
    pages.push(2, 3, 4, 'ellipsis-end');
  } else if (currentPage >= noOfPages - 2) {
    pages.push('ellipsis-start', noOfPages - 3, noOfPages - 2, noOfPages - 1);
  } else {
    pages.push('ellipsis-start', currentPage - 1, currentPage, currentPage + 1, 'ellipsis-end');
  }

  // Always show last page
  pages.push(noOfPages);

  return pages;
};

/**
 * Splits a long list or table into pages, with buttons for the page numbers, the previous page and the next page.
 *
 * It only shows the buttons. Use the page number from `onValueChange` to show the right items yourself.
 */
function Pagination(props: {
  /**
   * Page to start on, if the component can keep the current page itself. Use `page` if you need to change the page from outside.
   * @default 1
   */
  defaultPage?: number;
  /** Current page, if you keep it yourself. Update it in `onValueChange`. */
  page?: number;
  /** Number of items in the whole list, not the number of pages. */
  noOfItems: number;
  /** Number of items on one page. */
  pageSize: number;
  /** Called with the new page number, starting at 1. */
  onValueChange: (page: number) => void;
  /** Classes for the `nav` element around all buttons. */
  className?: string;
  /** Classes for the parts: `list` for the page number buttons, `active` for the current page, `navigation` for the previous and next buttons, `ellipsis` for the dots, and `control` for the `nav` element, just like `className`. */
  classNames?: {
    control?: string;
    list?: string;
    navigation?: string;
    ellipsis?: string;
    active?: string;
  };
}) {
  const {
    defaultPage = 1,
    page: controlledPage,
    noOfItems,
    pageSize,
    onValueChange,
    className,
    classNames,
  } = props;
  const noOfPages = Math.ceil(noOfItems / pageSize);
  const [internalPage, setInternalPage] = useState(defaultPage);
  const currentPage = Math.max(1, Math.min(controlledPage ?? internalPage, noOfPages));
  const pageNumbers = getPageNumbers(currentPage, noOfPages);
  const handlePageChange = (nextPage: number) => {
    setInternalPage(nextPage);
    onValueChange(nextPage);
  };

  return (
    <PaginationUnit className={cn('select-none', className, classNames?.control)}>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            onClick={() => {
              if (currentPage > 1) {
                handlePageChange(currentPage - 1);
              }
            }}
            className={cn(
              'cursor-pointer',
              classNames?.navigation,
              currentPage <= 1 && 'pointer-events-none cursor-not-allowed opacity-35',
            )}
            aria-disabled={currentPage <= 1}
          />
        </PaginationItem>

        {pageNumbers.map((page) => (
          <PaginationItem key={page}>
            {typeof page !== 'number' ? (
              <PaginationEllipsis className={classNames?.ellipsis} />
            ) : (
              <PaginationLink
                aria-current={page === currentPage ? 'page' : undefined}
                onClick={() => handlePageChange(page)}
                className={cn(
                  'flex h-8 w-8 cursor-pointer items-center justify-center rounded-full hover:bg-surface-hover',
                  classNames?.list,
                  page === currentPage && [
                    'bg-secondary text-content-reverse hover:bg-secondary-hover',
                    classNames?.active,
                  ],
                )}
              >
                {page}
              </PaginationLink>
            )}
          </PaginationItem>
        ))}

        <PaginationItem>
          <PaginationNext
            onClick={() => {
              if (currentPage < noOfPages) {
                handlePageChange(currentPage + 1);
              }
            }}
            className={cn(
              'cursor-pointer',
              classNames?.navigation,
              currentPage >= noOfPages && 'pointer-events-none cursor-not-allowed opacity-35',
            )}
            aria-disabled={currentPage >= noOfPages}
          />
        </PaginationItem>
      </PaginationContent>
    </PaginationUnit>
  );
}

export { Pagination };
