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

function Pagination(props: {
  defaultPage?: number;
  /** Controlled current page. Update it in `onValueChange`. */
  page?: number;
  total: number;
  pageSize: number;
  onValueChange: (page: number) => void;
  className?: string;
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
