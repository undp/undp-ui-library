import { cva, type VariantProps } from 'class-variance-authority';
import { AlertCircle } from 'lucide-react';
import type { ColorNameType } from '@/lib/colors';
import { cn } from '@/lib/utils';
import { P } from './typography';

const errorStateVariants = cva(
  'flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center',
  {
    variants: {
      /**
       * Colour of the background.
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
 * A message in the place of content that could not be loaded, such as a chart or a list.
 *
 * For a short message at the edge of the screen, use `toast`. For an error under a form field, use the `error` of that field.
 *
 * It fills its parent. Screen readers read it as soon as it appears. `children` are between the text and the button.
 */
function ErrorState({
  description = 'Error loading',
  actionButton,
  backgroundColor,
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof errorStateVariants> & {
    /** What went wrong. */
    description?: string;
    /** A button under the text, such as one to try again. */
    actionButton?: React.ReactNode;
  }) {
  return (
    <div role='alert' {...props} className={cn(errorStateVariants({ backgroundColor }), className)}>
      <AlertCircle size={18} strokeWidth={1} />
      <P size='sm'>{description}</P>
      {children}
      {actionButton}
    </div>
  );
}

export { ErrorState };
