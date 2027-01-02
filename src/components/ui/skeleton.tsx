import { cva, type VariantProps } from 'class-variance-authority';
import type { ColorNameType } from '@/lib/colors';
import { cn } from '@/lib/utils';

const skeletonVariants = cva(
  'h-full w-full animate-pulse [animation-duration:1s] motion-reduce:animate-none',
  {
    variants: {
      /**
       * Colour of the block.
       * @default surface
       */
      backgroundColor: {
        background: 'bg-background',
        'background-soft': 'bg-background-soft',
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
        'foreground-soft': 'bg-foreground-soft',
        foreground: 'bg-foreground',
      } satisfies Record<
        'background-soft' | 'foreground-soft' | ColorNameType<'surfaceShades' | 'surface'>,
        string
      >,
    },
    defaultVariants: {
      backgroundColor: 'surface',
    },
  },
);

/**
 * A grey block that shows where content appears when it is loaded.
 *
 * For a turning circle with a text, use `Spinner`. For content that starts to load when people scroll to it, use `LazyMount`.
 *
 * It is as large as its parent. Give it a size with a class, such as `h-6 w-40`. Screen readers don't read it, so tell them in another way that the content is loading.
 */
function Skeleton({
  backgroundColor = 'surface',
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof skeletonVariants>) {
  return (
    <div
      aria-hidden='true'
      {...props}
      className={cn(skeletonVariants({ backgroundColor }), className)}
    />
  );
}

export { Skeleton };
