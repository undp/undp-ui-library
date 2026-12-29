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

const getPageNumbers = (currentPageNo: number, totalPages: number) => {
  const pages: (number | 'ellipsis-start' | 'ellipsis-end')[] = [];

  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  pages.push(1);

  if (currentPageNo <= 3) {
    pages.push(2, 3, 4, 'ellipsis-end');
  } else if (currentPageNo >= totalPages - 2) {
    pages.push('ellipsis-start', totalPages - 3, totalPages - 2, totalPages - 1);
  } else {
    pages.push(
      'ellipsis-start',
      currentPageNo - 1,
      currentPageNo,
      currentPageNo + 1,
      'ellipsis-end',
    );
  }

  // Always show last page
  pages.push(totalPages);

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
  total: number;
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
    total,
    pageSize,
    onValueChange,
    className,
    classNames,
  } = props;
  const totalPages = Math.ceil(total / pageSize);
  const [internalPage, setInternalPage] = useState(defaultPage);
  const currentPage = Math.max(1, Math.min(controlledPage ?? internalPage, totalPages));
  const pageNumbers = getPageNumbers(currentPage, totalPages);
  const goToPage = (nextPage: number) => {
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
                goToPage(currentPage - 1);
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
                onClick={() => goToPage(page)}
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
              if (currentPage < totalPages) {
                goToPage(currentPage + 1);
              }
            }}
            className={cn(
              'cursor-pointer',
              classNames?.navigation,
              currentPage >= totalPages && 'pointer-events-none cursor-not-allowed opacity-35',
            )}
            aria-disabled={currentPage >= totalPages}
          />
        </PaginationItem>
      </PaginationContent>
    </PaginationUnit>
  );
}

export { Pagination };
