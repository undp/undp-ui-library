import { cva, type VariantProps } from 'class-variance-authority';
import React from 'react';

import { cn } from '@/lib/utils';

const spacerVariants = cva('h-0 w-full', {
  variants: {
    /**
     * Height of the space, from 2px (`xs`) to 160px (`9xl`).
     * @default base
     */
    size: {
      xs: 'py-px',
      sm: 'py-[2px]',
      base: 'py-1',
      lg: 'py-1.5',
      xl: 'py-2',
      '2xl': 'py-3',
      '3xl': 'py-4',
      '4xl': 'py-5',
      '5xl': 'py-6',
      '6xl': 'py-8',
      '7xl': 'py-10',
      '8xl': 'py-12',
      '9xl': 'py-20',
    },
  },
  defaultVariants: { size: 'base' },
});

/**
 * Empty space between two blocks that are above each other.
 *
 * For a line between them, use `Separator`. For the space under a text, use the `marginBottom` of that text. For items in columns, use `Grid`.
 */
const Spacer = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof spacerVariants>
>(({ className, size, ...props }, ref) => {
  return <div {...props} className={cn(spacerVariants({ size }), className)} ref={ref} />;
});
Spacer.displayName = 'Spacer';

export { Spacer };
