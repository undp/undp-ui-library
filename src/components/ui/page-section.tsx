import { cva, type VariantProps } from 'class-variance-authority';
import { forwardRef, type HTMLAttributes } from 'react';
import type { ColorNameType } from '@/lib/colors';
import { cn } from '@/lib/utils';

const pageSectionVariants = cva(
  'mx-auto w-full px-4 py-12 sm:px-8 lg:px-12 xl:px-24 2xl:px-32 md:py-24',
  {
    variants: {
      backgroundColor: {
        transparent: 'bg-transparent',
        background: 'bg-background',
        'background-soft': 'bg-background-soft',
        foreground: 'bg-foreground text-content-reverse',
        'foreground-soft': 'bg-foreground-soft text-content-reverse',
        surface: 'bg-surface',
        'surface-2xs': 'bg-surface-2xs',
        'surface-xs': 'bg-surface-xs',
        'surface-sm': 'bg-surface-sm',
        'surface-md': 'bg-surface-md',
        'surface-lg': 'bg-surface-lg',
        'surface-xl': 'bg-surface-xl text-content-reverse',
        'surface-2xl': 'bg-surface-2xl text-content-reverse',
        'surface-3xl': 'bg-surface-3xl text-content-reverse',
        'surface-4xl': 'bg-surface-4xl text-content-reverse',
        primary: 'bg-primary text-content-reverse',
        secondary: 'bg-secondary text-content-reverse',
        tertiary: 'bg-tertiary text-content-reverse',
        quaternary: 'bg-quaternary text-content-primary',
      } satisfies Record<
        | 'transparent'
        | 'background-soft'
        | 'foreground-soft'
        | ColorNameType<'brand' | 'surface' | 'surfaceShades'>,
        string
      >,
    },
    defaultVariants: {
      backgroundColor: 'background',
    },
  },
);
interface PageSectionPropsType extends HTMLAttributes<HTMLDivElement> {
  /** Classes for the parts: `container` for the box around the content. */
  classNames?: {
    container?: string;
  };
  /**
   * Background over the full width. It sets light text on dark colours.
   * @default background
   */
  backgroundColor?: VariantProps<typeof pageSectionVariants>['backgroundColor'];
  /** Other props for the box around the content, such as an `id`. */
  containerProps?: HTMLAttributes<HTMLDivElement>;
}

/**
 * One part of a page, with the standard space around it. The background takes the full width, and the content stops at 1920px.
 *
 * Use one for each part of the page. For a box in a part of the page, use `Container`.
 */
export const PageSection = forwardRef<HTMLDivElement, PageSectionPropsType>(
  ({ className, classNames, backgroundColor, containerProps, children, ...props }, ref) => (
    <div ref={ref} className={cn(pageSectionVariants({ backgroundColor }), className)} {...props}>
      <div
        {...containerProps}
        className={cn(
          'mx-auto w-full max-w-[1920px]',
          containerProps?.className,
          classNames?.container,
        )}
      >
        {children}
      </div>
    </div>
  ),
);

PageSection.displayName = 'PageSection';
