import { cva, type VariantProps } from 'class-variance-authority';
import React from 'react';

import { cn } from '@/lib/utils';

const inputVariants = cva(
  'w-full h-auto bg-background rounded-base text-content-primary text-base transition-colors file:border-0 file:bg-transparent file:font-normal file:text-content-primary focus-visible:outline-hidden focus-visible:ring-1 disabled:cursor-not-allowed disabled:opacity-disabled placeholder:text-content-placeholder',
  {
    variants: {
      /**
       * Look of the border: `light` is thin and grey, `normal` is thick and dark.
       * @default normal
       */
      borderWeight: {
        light: 'border border-stroke',
        normal: 'border-2 border-foreground',
      },
      /**
       * How round the corners are.
       * @default base
       */
      rounded: {
        base: 'rounded-base',
        sm: 'rounded-sm',
        md: 'rounded-md',
        lg: 'rounded-lg',
        xl: 'rounded-xl',
        '2xl': 'rounded-2xl',
        full: 'rounded-full',
      },
      /**
       * Height of the field. The text stays the same size.
       * @default base
       */
      size: {
        sm: 'px-2.5 py-1',
        base: 'p-2.5',
      },
    },
    defaultVariants: {
      size: 'base',
      borderWeight: 'normal',
      rounded: 'base',
    },
  },
);

/**
 * Lets people type one line of text, such as a name, an email address or a number.
 *
 * For longer text, use `Textarea`. For a search field, use `Search`. For an icon, a unit or a button inside the field, use `InputGroup`. For a date, use `DatePicker`.
 *
 * Give every field a `Label`, with the `id` of the field in its `htmlFor`. A placeholder is not a label, because it disappears when people type. The field has no error style of its own: set `aria-invalid`, add the class `border-error`, and show a message.
 */
const Input = React.forwardRef<
  HTMLInputElement,
  Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> & VariantProps<typeof inputVariants>
>(({ className, size, borderWeight, rounded, ...props }, ref) => {
  return (
    <input
      {...props}
      ref={ref}
      className={cn(inputVariants({ size, borderWeight, rounded }), className)}
    />
  );
});
Input.displayName = 'Input';

export { Input };
