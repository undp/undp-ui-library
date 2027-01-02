import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

import { cn } from '@/lib/utils';

const cardVariants = cva('flex flex-col items-stretch w-full', {
  variants: {
    /**
     * Width of the image. The content gets the rest. `zero` hides the image. On phones, the image is as wide as the card.
     * @default base
     */
    imageWidth: {
      zero: '[&_.card-img]:hidden',
      xs: 'sm:[&_.card-img]:w-1/4 sm:[&_.card-content]:w-3/4',
      sm: 'sm:[&_.card-img]:w-1/3 sm:[&_.card-content]:w-2/3',
      base: 'sm:[&_.card-img]:w-1/2 sm:[&_.card-content]:w-1/2',
      lg: 'sm:[&_.card-img]:w-2/3 sm:[&_.card-content]:w-1/3',
      xl: 'sm:[&_.card-img]:w-3/4 sm:[&_.card-content]:w-1/4',
    },
  },
  defaultVariants: { imageWidth: 'base' },
});

interface PageWideCardPropsType
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {
  /**
   * The line at the top of the card.
   * @default true
   */
  hasBorder?: boolean;
}

/**
 * Shows one item over the full width of the page, with the text next to a large image.
 *
 * For a list of items, use `Card` in a `Grid`. For one item without an image next to it, use `FeaturedCard`.
 *
 * Put a `PageWideCardTag` and a `PageWideCardContainer` in it. The `PageWideCardContainer` holds a `PageWideCardContent` and a `PageWideCardImage`, in the order you want to see them. On phones, the image is always above the text.
 */
const PageWideCard = React.forwardRef<HTMLDivElement, PageWideCardPropsType>(
  ({ className, hasBorder, imageWidth, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        cardVariants({ imageWidth }),
        hasBorder === false ? '' : 'border-foreground border-t-2',
        className,
      )}
      {...props}
    />
  ),
);
PageWideCard.displayName = 'PageWideCard';

/** The text side of the card: a `PageWideCardHeader` at the top and a `PageWideCardFooter` at the bottom. */
const PageWideCardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      {...props}
      className={cn(
        'card-content flex w-full flex-col justify-between sm:pl-4 sm:rtl:pr-4 sm:rtl:pl-0',
        className,
      )}
    />
  ),
);
PageWideCardContent.displayName = 'PageWideCardContent';

/** Holds the `PageWideCardTitle` and the `PageWideCardDescription`. */
const PageWideCardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ ...props }, ref) => <div ref={ref} {...props} />,
);
PageWideCardHeader.displayName = 'PageWideCardHeader';

/** The row with the text and the image. On phones, they are under each other. */
const PageWideCardContainer = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    {...props}
    className={cn('flex flex-col items-stretch gap-6 sm:flex-row', className)}
  />
));
PageWideCardContainer.displayName = 'PageWideCardContainer';

/** Links or buttons at the bottom of the card. */
const PageWideCardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('flex flex-wrap gap-4 pt-4 pb-2 text-content-primary', className)}
      {...props}
    />
  ),
);
PageWideCardFooter.displayName = 'PageWideCardFooter';

/** A short label above the row, such as the topic. */
const PageWideCardTag = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ children, className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'mt-0 mb-0 flex w-full gap-2 pt-4 pr-6 pb-4 pl-6 font-body font-bold text-content-primary text-xs uppercase leading-xs md:mb-0 rtl:pl-6',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  ),
);
PageWideCardTag.displayName = 'PageWideCardTag';

/** The title. It is not a heading for screen readers: put a heading in it if the page needs one. */
const PageWideCardTitle = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ children, className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'm-0 flex gap-2 pt-12 pr-0 pb-8 pl-0 font-body font-normal text-content-primary text-h4-responsive',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  ),
);
PageWideCardTitle.displayName = 'PageWideCardTitle';

/** One or two sentences under the title. */
const PageWideCardDescription = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ children, className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      'mt-0 flex flex-col gap-2 pt-0 pr-0 pb-6 pl-0 font-body text-content-primary text-p-responsive',
      className,
    )}
    {...props}
  >
    {children}
  </div>
));
PageWideCardDescription.displayName = 'PageWideCardDescription';

/** The image. Give it a height with a class, such as `h-96`. It gets cut to fit. */
const PageWideCardImage = React.forwardRef<
  HTMLImageElement,
  React.HTMLAttributes<HTMLImageElement> & {
    /** Address of the image. */
    src: string;
    /**
     * What the image shows, for screen readers. Leave it out if the image is only decoration.
     * @default ''
     */
    alt?: string;
  }
>(({ className, alt = '', ...props }, ref) => (
  <img
    ref={ref}
    {...props}
    alt={alt}
    className={cn('card-img w-full object-cover max-sm:order-first', className)}
  />
));
PageWideCardImage.displayName = 'PageWideCardImage';

export {
  PageWideCard,
  PageWideCardContainer,
  PageWideCardContent,
  PageWideCardDescription,
  PageWideCardFooter,
  PageWideCardHeader,
  PageWideCardImage,
  PageWideCardTag,
  PageWideCardTitle,
};
