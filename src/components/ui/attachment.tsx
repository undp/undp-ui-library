import { cva, type VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';
import type * as React from 'react';
import { Button, type ButtonPropsType } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const attachmentVariants = cva(
  'group/attachment relative flex w-fit max-w-full min-w-0 shrink-0 flex-wrap rounded-md border border-surface bg-surface text-foreground transition-colors focus-within:ring-1 focus-within:ring-ring/50 has-[>a,>button]:hover:bg-surface-hover data-[state=error]:border-error data-[state=idle]:border-dashed',
  {
    variants: {
      /**
       * Text size and space.
       * @default default
       */
      size: {
        default:
          'gap-2 text-sm has-data-[slot=attachment-content]:px-2.5 has-data-[slot=attachment-content]:py-2 has-data-[slot=attachment-media]:p-2',
        sm: 'gap-2.5 text-xs has-data-[slot=attachment-content]:px-2 has-data-[slot=attachment-content]:py-1.5 has-data-[slot=attachment-media]:p-1.5',
        xs: 'gap-1.5 rounded-md text-xs has-data-[slot=attachment-content]:px-1.5 has-data-[slot=attachment-content]:py-1 has-data-[slot=attachment-media]:p-1',
      },
      /**
       * `horizontal` puts the file name next to the icon. `vertical` puts it under it, which goes well with images.
       * @default horizontal
       */
      orientation: {
        horizontal: 'min-w-40 items-center',
        vertical: 'w-24 flex-col has-data-[slot=attachment-content]:w-30',
      },
    },
    defaultVariants: {
      size: 'default',
      orientation: 'horizontal',
    },
  },
);

/**
 * Shows one file with its name and size, such as a file in a message.
 *
 * To let people choose files, use `FileUpload`. For a publication with a cover, use `ResourceCard`.
 *
 * Put an `AttachmentMedia` and an `AttachmentContent` in it, and `AttachmentActions` for buttons. The `state` only changes the look, so also write it in the `AttachmentDescription`.
 */
function Attachment({
  className,
  state = 'done',
  size,
  orientation,
  ...props
}: React.ComponentProps<'div'> &
  VariantProps<typeof attachmentVariants> & {
    /** Where the file is in its upload. `uploading` and `processing` make the name shine, `error` makes the text red and `idle` has a dashed border. */
    state?: 'idle' | 'uploading' | 'processing' | 'error' | 'done';
  }) {
  return (
    <div
      data-slot='attachment'
      data-state={state}
      data-size={size}
      data-orientation={orientation}
      className={cn(attachmentVariants({ size, orientation }), className)}
      {...props}
    />
  );
}

const attachmentMediaVariants = cva(
  "relative flex aspect-square w-10 shrink-0 items-center justify-center overflow-hidden rounded-md bg-surface text-foreground group-data-[orientation=vertical]/attachment:w-full group-data-[size=sm]/attachment:w-8 group-data-[size=xs]/attachment:w-7 group-data-[size=xs]/attachment:rounded-md group-data-[state=error]/attachment:text-error group-data-[orientation=vertical]/attachment:*:data-[slot=spinner]:size-6! [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 group-data-[orientation=vertical]/attachment:[&_svg:not([class*='size-'])]:size-6 group-data-[size=xs]/attachment:[&_svg:not([class*='size-'])]:size-3.5",
  {
    variants: {
      /**
       * `icon` is for an icon of the file type. `image` is for a small version of the picture, which is lighter until the file is done.
       * @default icon
       */
      variant: {
        icon: '',
        image:
          'opacity-60 group-data-[state=done]/attachment:opacity-100 group-data-[state=idle]/attachment:opacity-100 *:[img]:aspect-square *:[img]:w-full *:[img]:object-cover',
      },
    },
    defaultVariants: {
      variant: 'icon',
    },
  },
);

/** The icon or the image of the file. */
function AttachmentMedia({
  className,
  variant = 'icon',
  ...props
}: React.ComponentProps<'div'> & VariantProps<typeof attachmentMediaVariants>) {
  return (
    <div
      data-slot='attachment-media'
      data-variant={variant}
      className={cn(attachmentMediaVariants({ variant }), className)}
      {...props}
    />
  );
}

/** Holds the `AttachmentTitle` and the `AttachmentDescription`. */
function AttachmentContent({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot='attachment-content'
      className={cn(
        'min-w-0 max-w-full flex-1 leading-sm group-data-[orientation=vertical]/attachment:px-1',
        className,
      )}
      {...props}
    />
  );
}

/** The file name. A long name is cut off with dots. */
function AttachmentTitle({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot='attachment-title'
      className={cn(
        'group-data-[state=processing]/attachment:shimmer group-data-[state=uploading]/attachment:shimmer block min-w-0 max-w-full truncate font-medium group-data-[state=error]/attachment:text-error',
        className,
      )}
      {...props}
    />
  );
}

/** A few words about the file, such as its size or what went wrong. */
function AttachmentDescription({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot='attachment-description'
      className={cn(
        'mt-0.5 block min-w-0 truncate text-content-tertiary text-xs group-data-[state=error]/attachment:text-error/80',
        'max-w-full',
        className,
      )}
      {...props}
    />
  );
}

/** Holds the `AttachmentAction` buttons. */
function AttachmentActions({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot='attachment-actions'
      className={cn(
        'relative z-20 flex shrink-0 items-center group-data-[orientation=vertical]/attachment:absolute group-data-[orientation=vertical]/attachment:top-3 group-data-[orientation=vertical]/attachment:right-3 group-data-[orientation=vertical]/attachment:gap-1',
        className,
      )}
      {...props}
    />
  );
}

/** A small button with an icon, such as remove. It takes the props of `Button`, and needs an `aria-label`. */
function AttachmentAction({ variant, size = 'xs', ...props }: ButtonPropsType) {
  const buttonProps = { ...props, variant: variant ?? 'icon' } as ButtonPropsType;
  return <Button data-slot='attachment-action' size={size} padding='none' {...buttonProps} />;
}

/** Makes the whole attachment one button, such as to open the file. It has no text, so it needs an `aria-label`. The `AttachmentActions` still work on their own. */
function AttachmentTrigger({
  className,
  asChild = false,
  type,
  ...props
}: React.ComponentProps<'button'> & {
  /**
   * Uses the one element inside it instead of a button. Use it with a link that opens or downloads the file. The link has no text, so it needs an `aria-label`.
   * @default false
   */
  asChild?: boolean;
}) {
  const Comp = asChild ? Slot.Root : 'button';

  return (
    <Comp
      data-slot='attachment-trigger'
      type={asChild ? undefined : (type ?? 'button')}
      className={cn('absolute inset-0 z-10 outline-none', className)}
      {...props}
    />
  );
}

/** A row of attachments that scrolls sideways if there is no space. */
function AttachmentGroup({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot='attachment-group'
      className={cn(
        'scroll-fade-x scrollbar-none flex min-w-0 snap-x snap-mandatory scroll-px-1 gap-3 overflow-x-auto overscroll-x-contain py-1 *:data-[slot=attachment]:flex-none *:data-[slot=attachment]:snap-start',
        className,
      )}
      {...props}
    />
  );
}

export {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
};
