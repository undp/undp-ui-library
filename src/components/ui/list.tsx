import React from 'react';

import { cn } from '@/lib/utils';

/**
 * A list with numbers, for steps or a ranking, where the order matters.
 *
 * If the order doesn't matter, use `Ul`.
 *
 * Put `Li` items in it. Screen readers call it "list": give it an `aria-label` that says what is in it.
 */
const Ol = React.forwardRef<HTMLOListElement, React.ComponentPropsWithoutRef<'ol'>>(
  ({ className, ...props }, ref) => (
    <ol
      ref={ref}
      aria-label='list'
      {...props}
      className={cn('pl-6 rtl:pr-6 rtl:pl-0', className)}
    />
  ),
);
Ol.displayName = 'Ol';

/**
 * A list with dots, for items in no special order.
 *
 * For steps or a ranking, use `Ol`.
 *
 * Put `Li` items in it. Screen readers call it "list": give it an `aria-label` that says what is in it.
 */
const Ul = React.forwardRef<HTMLUListElement, React.ComponentPropsWithoutRef<'ul'>>(
  ({ className, ...props }, ref) => (
    <ul
      ref={ref}
      aria-label='list'
      {...props}
      className={cn('pl-6 rtl:pr-6 rtl:pl-0', className)}
    />
  ),
);
Ul.displayName = 'Ul';

/** One item of an `Ol` or a `Ul`. */
const Li = React.forwardRef<HTMLLIElement, React.ComponentPropsWithoutRef<'li'>>(
  ({ className, ...props }, ref) => (
    <li
      {...props}
      ref={ref}
      className={cn('mb-6 pl-3 text-p-responsive rtl:pr-3 rtl:pl-0', className)}
    />
  ),
);
Li.displayName = 'li';

export { Li, Ol, Ul };
