import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

import type { ColorNameType } from '@/lib/colors';
import { cn } from '@/lib/utils';

const pageHeaderVariants = cva('@container w-full', {
  variants: {
    backgroundColor: {
      transparent: 'bg-transparent',
      background: 'bg-background',
      'background-soft': 'bg-background-soft',
      foreground: 'bg-foreground',
      'foreground-soft': 'bg-foreground-soft',
      surface: 'bg-surface',
      'surface-2xs': 'bg-surface-2xs',
      'surface-xs': 'bg-surface-xs',
      'surface-sm': 'bg-surface-sm',
      'surface-md': 'bg-surface-md',
      'surface-lg': 'bg-surface-lg',
      'surface-xl': 'bg-surface-xl',
      'surface-2xl': 'bg-surface-2xl',
      'surface-3xl': 'bg-surface-3xl',
      'surface-4xl': 'bg-surface-4xl',
      primary: 'bg-primary',
      secondary: 'bg-secondary',
      tertiary: 'bg-tertiary',
      quaternary: 'bg-quaternary',
    } satisfies Record<
      | 'transparent'
      | 'background-soft'
      | 'foreground-soft'
      | ColorNameType<'brand' | 'surface' | 'surfaceShades'>,
      string
    >,
  },
  defaultVariants: { backgroundColor: 'transparent' },
});

const MIN_HEIGHT_CLASSES =
  '[--page-header-min-height:auto] @2xl:[--page-header-min-height:--spacing(160.5)] @5xl:[--page-header-min-height:--spacing(186.5)] min-h-(--page-header-min-height)';

/**
 * The large area at the top of a page, with the title over an image or a colour.
 *
 * For the bar with the logo and the menu, use `Header`. For a message further down the page, use `Banner`.
 *
 * Put a `PageHeaderHead` and a `PageHeaderContent` in it. The text is light by default, so set a `backgroundImage` or a dark `backgroundColor`, or use `contentMode='light'`.
 */
const PageHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    /** Address of the image. It covers the `backgroundColor`. */
    backgroundImage?: string;
    /**
     * Background if there is no image, or while the image loads.
     * @default transparent
     */
    backgroundColor?: VariantProps<typeof pageHeaderVariants>['backgroundColor'];
    /** Makes the header tall on large screens, also with little text. Use `false` for a header that is as high as its content. */
    hasMinHeight?: boolean;
    /** What is behind the text: `dark` gives light text, and `light` gives dark text. */
    contentMode?: 'light' | 'dark';
    /**
     * `primary` puts the text over the image. `secondary` puts the image next to the text on large screens, and behind it on small ones.
     * @default primary
     */
    variant?: 'primary' | 'secondary';
  }
>(
  (
    {
      className,
      style,
      backgroundImage,
      variant,
      hasMinHeight = true,
      contentMode = 'dark',
      backgroundColor,
      children,
      ...props
    },
    ref,
  ) => {
    if (variant === 'secondary') {
      return (
        <div className={pageHeaderVariants({ backgroundColor })}>
          <div
            ref={ref}
            className={cn(
              'relative isolate flex w-full @2xl:flex-row flex-col @2xl:items-stretch',
              contentMode === 'dark' ? 'text-content-reverse' : 'text-content-primary',
              hasMinHeight && MIN_HEIGHT_CLASSES,
              className,
            )}
            style={style}
            {...props}
          >
            <div
              className='absolute inset-0 @2xl:hidden bg-center bg-cover'
              style={{
                backgroundImage: backgroundImage ? `url(${backgroundImage})` : 'none',
              }}
            />
            <div className='relative flex @2xl:w-1/2 w-full flex-col gap-4 py-20 @2xl:pl-[8.3333%] pl-4 @2xl:rtl:pr-0 rtl:pr-4 rtl:pl-0'>
              {children}
            </div>
            <div
              className='@2xl:block hidden @2xl:w-1/2 bg-center bg-cover'
              style={{
                backgroundImage: backgroundImage ? `url(${backgroundImage})` : 'none',
              }}
            />
          </div>
        </div>
      );
    }
    return (
      <div className={pageHeaderVariants({ backgroundColor })}>
        <div
          ref={ref}
          className={cn(
            `flex w-full flex-col gap-4 bg-center bg-cover py-20 @2xl:pl-[8.3333%] pl-4 @2xl:rtl:pr-[8.3333%] rtl:pr-4 @2xl:rtl:pl-0 rtl:pl-0`,
            hasMinHeight && MIN_HEIGHT_CLASSES,
            contentMode === 'dark' ? 'text-content-reverse' : 'text-content-primary',
            className,
          )}
          style={{
            ...style,
            backgroundImage: backgroundImage ? `url(${backgroundImage})` : 'none',
          }}
          {...props}
        >
          {children}
        </div>
      </div>
    );
  },
);
PageHeader.displayName = 'PageHeader';

/** The top of the header, such as a `Breadcrumb`. */
const PageHeaderHead = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('@2xl:px-4 px-4 @2xl:py-4 py-0', className)} {...props} />
  ),
);
PageHeaderHead.displayName = 'PageHeaderHead';

/** The title, a short text and buttons. */
const PageHeaderContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'flex @2xl:w-[66.667%] w-full grow flex-col justify-center gap-6 p-4',
        className,
      )}
      {...props}
    />
  ),
);

PageHeaderContent.displayName = 'PageHeaderContent';

export { PageHeader, PageHeaderContent, PageHeaderHead };
