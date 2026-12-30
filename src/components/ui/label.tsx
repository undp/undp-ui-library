import { Label as LabelPrimitive } from 'radix-ui';
import React from 'react';

import { cn } from '@/lib/utils';

/**
 * The name of a form field.
 *
 * Give it the `id` of the field in `htmlFor`. Screen readers then read the name, and a click on the name goes to the field. `Checkbox`, `Switch` and `RadioGroupItem` can show their own label.
 */
const Label = React.forwardRef<
  React.ComponentRef<typeof LabelPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root>
>(({ className, ...props }, ref) => (
  <LabelPrimitive.Root
    {...props}
    ref={ref}
    className={cn(
      'm-0 block p-0 text-content-primary text-sm peer-disabled:cursor-not-allowed peer-disabled:opacity-disabled',
      className,
    )}
  />
));
Label.displayName = LabelPrimitive.Root.displayName;

export { Label };
