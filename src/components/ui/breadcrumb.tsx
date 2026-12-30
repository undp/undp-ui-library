import { MoreHorizontal } from 'lucide-react';
import React from 'react';

import { cn } from '@/lib/utils';

const BreadcrumbContext = React.createContext<{ variant: 'default' | 'reverse' } | null>(null);

/**
 * Shows where a page is in the site, with links to the pages above it.
 *
 * For the main menu, use `Header`. For the pages of one section, use `Sidebar`.
 *
 * Put one `BreadcrumbList` in it, with a `BreadcrumbItem` for each page and a `BreadcrumbSeparator` between them. Screen readers call it "breadcrumb": set `aria-label` for another language.
 */
const Breadcrumb = React.forwardRef<
  HTMLElement,
  React.ComponentPropsWithoutRef<'nav'> & {
    /** Colour of the text. Use `reverse` on a dark background. */
    variant?: 'default' | 'reverse';
  }
>(({ variant = 'default', ...props }, ref) => {
  const contextValue = React.useMemo(() => ({ variant }), [variant]);
  return (
    <BreadcrumbContext.Provider value={contextValue}>
      <nav ref={ref} aria-label='breadcrumb' {...props} />
    </BreadcrumbContext.Provider>
  );
});
Breadcrumb.displayName = 'Breadcrumb';

/** The row with the pages. */
const BreadcrumbList = React.forwardRef<HTMLOListElement, React.ComponentPropsWithoutRef<'ol'>>(
  ({ className, ...props }, ref) => (
    <ol
      {...props}
      ref={ref}
      className={cn(
        'wrap-break-word flex list-none flex-wrap items-center gap-1.5 font-semibold text-xs uppercase sm:gap-2.5',
        className,
      )}
    />
  ),
);
BreadcrumbList.displayName = 'BreadcrumbList';

/** One page. Put a `BreadcrumbLink`, a `BreadcrumbPage` or a `BreadcrumbEllipsis` in it. */
const BreadcrumbItem = React.forwardRef<HTMLLIElement, React.ComponentPropsWithoutRef<'li'>>(
  ({ className, ...props }, ref) => (
    <li {...props} ref={ref} className={cn('inline-flex items-center gap-1.5', className)} />
  ),
);
BreadcrumbItem.displayName = 'BreadcrumbItem';

/** A link to a page above this one. */
const BreadcrumbLink = React.forwardRef<HTMLAnchorElement, React.ComponentPropsWithoutRef<'a'>>(
  ({ className, ...props }, ref) => {
    const context = React.useContext(BreadcrumbContext);
    const Comp = 'a';

    const combinedClasses = cn(
      'transition-all',
      context?.variant === 'reverse'
        ? 'text-content-reverse hover:opacity-80'
        : 'text-primary hover:text-primary-hover',
      className,
    );

    return <Comp ref={ref} className={combinedClasses} {...props} />;
  },
);
BreadcrumbLink.displayName = 'BreadcrumbLink';

/** The page where people are now. Use it for the last item. It is not a link. */
const BreadcrumbPage = React.forwardRef<HTMLSpanElement, React.ComponentPropsWithoutRef<'span'>>(
  ({ className, ...props }, ref) => {
    const context = React.useContext(BreadcrumbContext);
    return (
      <span
        {...props}
        ref={ref}
        aria-disabled='true'
        aria-current='page'
        className={cn(
          'text-xs',
          context?.variant === 'reverse' ? 'text-content-reverse' : 'text-content-primary',
          className,
        )}
      />
    );
  },
);
BreadcrumbPage.displayName = 'BreadcrumbPage';

/** The slash between two items. Screen readers skip it. */
const BreadcrumbSeparator = () => {
  const context = React.useContext(BreadcrumbContext);
  return (
    <li role='presentation' aria-hidden='true'>
      <div
        className={cn(
          context?.variant === 'reverse' ? 'text-content-reverse text-xs' : 'text-primary text-xs',
        )}
      >
        /
      </div>
    </li>
  );
};
BreadcrumbSeparator.displayName = 'BreadcrumbSeparator';

/** Three dots for pages that you leave out of a long path. People can't click it. */
const BreadcrumbEllipsis = ({ className, ...props }: React.ComponentProps<'span'>) => {
  const context = React.useContext(BreadcrumbContext);
  return (
    <span
      {...props}
      className={cn(
        'flex h-9 w-9 items-center justify-center',
        context?.variant === 'reverse' ? 'text-content-reverse' : 'text-content-primary',
        className,
      )}
    >
      <MoreHorizontal className='h-4 w-4' />
      <span className='sr-only'>More</span>
    </span>
  );
};
BreadcrumbEllipsis.displayName = 'BreadcrumbEllipsis';

export {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
};
