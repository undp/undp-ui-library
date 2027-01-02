import React from 'react';

import { cn } from '@/lib/utils';

type ResponsiveValueType = {
  base?: number;
  sm?: number;
  md?: number;
  lg?: number;
  xl?: number;
  '2xl'?: number;
};

interface GridPropsType extends React.HTMLAttributes<HTMLDivElement> {
  /** Number of columns, from 1 to 12. For a different number on each screen size, use an object such as `{ base: 1, md: 3 }`. */
  noOfCol?: number | ResponsiveValueType;
  /** Space between the items, as a CSS value. */
  gap?: string;
}

const GRID_COLS: Record<number, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-2',
  3: 'grid-cols-3',
  4: 'grid-cols-4',
  5: 'grid-cols-5',
  6: 'grid-cols-6',
  7: 'grid-cols-7',
  8: 'grid-cols-8',
  9: 'grid-cols-9',
  10: 'grid-cols-10',
  11: 'grid-cols-11',
  12: 'grid-cols-12',
};

const GRID_COLS_SM: Record<number, string> = {
  1: 'sm:grid-cols-1',
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-3',
  4: 'sm:grid-cols-4',
  5: 'sm:grid-cols-5',
  6: 'sm:grid-cols-6',
  7: 'sm:grid-cols-7',
  8: 'sm:grid-cols-8',
  9: 'sm:grid-cols-9',
  10: 'sm:grid-cols-10',
  11: 'sm:grid-cols-11',
  12: 'sm:grid-cols-12',
};

const GRID_COLS_MD: Record<number, string> = {
  1: 'md:grid-cols-1',
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-3',
  4: 'md:grid-cols-4',
  5: 'md:grid-cols-5',
  6: 'md:grid-cols-6',
  7: 'md:grid-cols-7',
  8: 'md:grid-cols-8',
  9: 'md:grid-cols-9',
  10: 'md:grid-cols-10',
  11: 'md:grid-cols-11',
  12: 'md:grid-cols-12',
};

const GRID_COLS_LG: Record<number, string> = {
  1: 'lg:grid-cols-1',
  2: 'lg:grid-cols-2',
  3: 'lg:grid-cols-3',
  4: 'lg:grid-cols-4',
  5: 'lg:grid-cols-5',
  6: 'lg:grid-cols-6',
  7: 'lg:grid-cols-7',
  8: 'lg:grid-cols-8',
  9: 'lg:grid-cols-9',
  10: 'lg:grid-cols-10',
  11: 'lg:grid-cols-11',
  12: 'lg:grid-cols-12',
};

const GRID_COLS_XL: Record<number, string> = {
  1: 'xl:grid-cols-1',
  2: 'xl:grid-cols-2',
  3: 'xl:grid-cols-3',
  4: 'xl:grid-cols-4',
  5: 'xl:grid-cols-5',
  6: 'xl:grid-cols-6',
  7: 'xl:grid-cols-7',
  8: 'xl:grid-cols-8',
  9: 'xl:grid-cols-9',
  10: 'xl:grid-cols-10',
  11: 'xl:grid-cols-11',
  12: 'xl:grid-cols-12',
};

const GRID_COLS_2XL: Record<number, string> = {
  1: '2xl:grid-cols-1',
  2: '2xl:grid-cols-2',
  3: '2xl:grid-cols-3',
  4: '2xl:grid-cols-4',
  5: '2xl:grid-cols-5',
  6: '2xl:grid-cols-6',
  7: '2xl:grid-cols-7',
  8: '2xl:grid-cols-8',
  9: '2xl:grid-cols-9',
  10: '2xl:grid-cols-10',
  11: '2xl:grid-cols-11',
  12: '2xl:grid-cols-12',
};

const COL_SPAN: Record<number, string> = {
  1: 'col-span-1',
  2: 'col-span-2',
  3: 'col-span-3',
  4: 'col-span-4',
  5: 'col-span-5',
  6: 'col-span-6',
  7: 'col-span-7',
  8: 'col-span-8',
  9: 'col-span-9',
  10: 'col-span-10',
  11: 'col-span-11',
  12: 'col-span-12',
};

const COL_SPAN_SM: Record<number, string> = {
  1: 'sm:col-span-1',
  2: 'sm:col-span-2',
  3: 'sm:col-span-3',
  4: 'sm:col-span-4',
  5: 'sm:col-span-5',
  6: 'sm:col-span-6',
  7: 'sm:col-span-7',
  8: 'sm:col-span-8',
  9: 'sm:col-span-9',
  10: 'sm:col-span-10',
  11: 'sm:col-span-11',
  12: 'sm:col-span-12',
};

const COL_SPAN_MD: Record<number, string> = {
  1: 'md:col-span-1',
  2: 'md:col-span-2',
  3: 'md:col-span-3',
  4: 'md:col-span-4',
  5: 'md:col-span-5',
  6: 'md:col-span-6',
  7: 'md:col-span-7',
  8: 'md:col-span-8',
  9: 'md:col-span-9',
  10: 'md:col-span-10',
  11: 'md:col-span-11',
  12: 'md:col-span-12',
};

const COL_SPAN_LG: Record<number, string> = {
  1: 'lg:col-span-1',
  2: 'lg:col-span-2',
  3: 'lg:col-span-3',
  4: 'lg:col-span-4',
  5: 'lg:col-span-5',
  6: 'lg:col-span-6',
  7: 'lg:col-span-7',
  8: 'lg:col-span-8',
  9: 'lg:col-span-9',
  10: 'lg:col-span-10',
  11: 'lg:col-span-11',
  12: 'lg:col-span-12',
};

const COL_SPAN_XL: Record<number, string> = {
  1: 'xl:col-span-1',
  2: 'xl:col-span-2',
  3: 'xl:col-span-3',
  4: 'xl:col-span-4',
  5: 'xl:col-span-5',
  6: 'xl:col-span-6',
  7: 'xl:col-span-7',
  8: 'xl:col-span-8',
  9: 'xl:col-span-9',
  10: 'xl:col-span-10',
  11: 'xl:col-span-11',
  12: 'xl:col-span-12',
};

const COL_SPAN_2XL: Record<number, string> = {
  1: '2xl:col-span-1',
  2: '2xl:col-span-2',
  3: '2xl:col-span-3',
  4: '2xl:col-span-4',
  5: '2xl:col-span-5',
  6: '2xl:col-span-6',
  7: '2xl:col-span-7',
  8: '2xl:col-span-8',
  9: '2xl:col-span-9',
  10: '2xl:col-span-10',
  11: '2xl:col-span-11',
  12: '2xl:col-span-12',
};

const resolveResponsiveClasses = (
  value: number | ResponsiveValueType | undefined,
  maps: {
    base: Record<number, string>;
    sm: Record<number, string>;
    md: Record<number, string>;
    lg: Record<number, string>;
    xl: Record<number, string>;
    '2xl': Record<number, string>;
  },
) => {
  if (value === undefined) return undefined;

  if (typeof value === 'number') {
    return maps.base[value];
  }

  return cn(
    value.base !== undefined && maps.base[value.base],
    value.sm !== undefined && maps.sm[value.sm],
    value.md !== undefined && maps.md[value.md],
    value.lg !== undefined && maps.lg[value.lg],
    value.xl !== undefined && maps.xl[value.xl],
    value['2xl'] !== undefined && maps['2xl'][value['2xl']],
  );
};

const GRID_COLS_BY_BREAKPOINT = {
  base: GRID_COLS,
  sm: GRID_COLS_SM,
  md: GRID_COLS_MD,
  lg: GRID_COLS_LG,
  xl: GRID_COLS_XL,
  '2xl': GRID_COLS_2XL,
};

const COL_SPAN_BY_BREAKPOINT = {
  base: COL_SPAN,
  sm: COL_SPAN_SM,
  md: COL_SPAN_MD,
  lg: COL_SPAN_LG,
  xl: COL_SPAN_XL,
  '2xl': COL_SPAN_2XL,
};

/**
 * Puts items in columns of the same width, such as a list of cards.
 *
 * For a box with a width of its own, use `Container`.
 *
 * Its children can be any element. Use a `GridItem` only for an item that takes more than one column.
 */
const Grid = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & GridPropsType>(
  ({ className, noOfCol = { base: 1, sm: 2, md: 3 }, gap = '16px', style, ...props }, ref) => {
    return (
      <div
        className={cn(
          'grid items-stretch',
          resolveResponsiveClasses(noOfCol, GRID_COLS_BY_BREAKPOINT),
          className,
        )}
        ref={ref}
        style={{ gap, ...style }}
        {...props}
      />
    );
  },
);
Grid.displayName = 'Grid';

interface GridItemPropsType extends React.HTMLAttributes<HTMLDivElement> {
  /** Number of columns that the item takes, from 1 to 12. For a different number on each screen size, use an object such as `{ base: 1, md: 2 }`. Don't use more than the `Grid` has. */
  noOfColSpan?:
    | number
    | {
        base?: number;
        sm?: number;
        md?: number;
        lg?: number;
        xl?: number;
        '2xl'?: number;
      };
}
/** An item that can take more than one column. */
const GridItem = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & GridItemPropsType
>(({ noOfColSpan = { base: 1, sm: 1, md: 1 }, className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(resolveResponsiveClasses(noOfColSpan, COL_SPAN_BY_BREAKPOINT), className)}
      {...props}
    />
  );
});
GridItem.displayName = 'GridItem';

export { Grid, GridItem };
