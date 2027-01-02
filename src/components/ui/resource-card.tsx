import { cva } from 'class-variance-authority';
import * as React from 'react';
import { cn } from '@/lib/utils';

/**
 * Links to a publication, report or other document, with its cover on a shelf.
 *
 * For a link to a page or a story, use `Card`.
 *
 * The whole card is one link: give it an `href`, and don't put other links or buttons in it.
 */
const ResourceCard = React.forwardRef<
  HTMLAnchorElement,
  React.AnchorHTMLAttributes<HTMLAnchorElement>
>(({ className, ...props }, ref) => (
  <a
    ref={ref}
    className={cn(
      'group box-border flex w-full flex-col items-stretch gap-0 bg-surface transition-all duration-400',
      className,
    )}
    {...props}
  />
));
ResourceCard.displayName = 'ResourceCard';

interface ResourceCardImagePropsType extends React.HTMLAttributes<HTMLDivElement> {
  /** Address of the cover. */
  imageSrc: string;
  /** What the cover shows, for screen readers. Leave it out if it only repeats the title. */
  imageAlt?: string;
  /** Adds a colour over the cover when people hover over the card. */
  hasHoverColor?: boolean;
  /** Shape of the cover. The cover gets cut to fit. */
  aspectRatio?: 'landscape' | 'portrait' | 'square';
  /** Classes for the parts: `image` for the cover. */
  classNames?: {
    image?: string;
  };
}
const imgVariants = cva('relative w-full object-cover object-center opacity-100', {
  variants: {
    aspectRatio: {
      landscape: 'aspect-video',
      portrait: 'aspect-[3/4]',
      square: 'aspect-square',
    },
  },
  defaultVariants: {
    aspectRatio: 'portrait',
  },
});

/** The cover of the document, on a grey shelf. */
const ResourceCardImage = React.forwardRef<HTMLDivElement, ResourceCardImagePropsType>(
  (
    {
      className,
      imageSrc,
      imageAlt = '',
      aspectRatio = 'portrait',
      hasHoverColor = true,
      classNames,
      ...props
    },
    ref,
  ) => (
    <div
      ref={ref}
      className={cn(
        `before:transform-[skewX(64deg)] relative box-border w-full bg-[linear-gradient(180deg,#c9d0d6_70%,#c9d0d6_0,#414648_70.5%,#9ea5ac_0,#9ea5ac)] px-12 py-9 before:pointer-events-none before:absolute before:bottom-9.25 before:left-8 before:h-6.75 before:w-[calc(100%-100px)] before:rounded-[21%] before:bg-surface-xl before:blur-xs before:content-['']`,
        className,
      )}
      {...props}
    >
      <img
        src={imageSrc}
        alt={imageAlt}
        className={cn(imgVariants({ aspectRatio }), classNames?.image)}
      />
      {hasHoverColor ? (
        <div className='absolute top-0 left-0 z-1 h-full w-full bg-[linear-gradient(27.66deg,var(--card-hover-color),transparent_70.49%)] opacity-0 group-hover:opacity-75' />
      ) : null}
    </div>
  ),
);
ResourceCardImage.displayName = 'ResourceCardImage';

/** Holds the `ResourceCardTitle` and the `ResourceCardDescription`. */
const ResourceCardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('flex grow flex-col p-6', className)} {...props} />
  ),
);
ResourceCardContent.displayName = 'ResourceCardContent';

/** The title. It is not a heading for screen readers: put a heading in it if the page needs one. */
const ResourceCardTitle = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('mb-1 flex gap-2 font-body font-normal text-p-responsive', className)}
      {...props}
    />
  ),
);
ResourceCardTitle.displayName = 'ResourceCardTitle';

/** One or two sentences about the document. */
const ResourceCardDescription = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('mb-4 font-body font-normal text-sm md:text-base lg:text-base', className)}
    {...props}
  />
));
ResourceCardDescription.displayName = 'ResourceCardDescription';

/** Content at the bottom, such as the date or "Download". It has no space around it: add it with a class such as `px-6 pb-6`. */
const ResourceCardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('font-body', className)} {...props} />
  ),
);
ResourceCardFooter.displayName = 'ResourceCardFooter';

export {
  ResourceCard,
  ResourceCardContent,
  ResourceCardDescription,
  ResourceCardFooter,
  ResourceCardImage,
  ResourceCardTitle,
};
