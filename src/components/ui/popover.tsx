import { Popover as PopoverPrimitive } from 'radix-ui';
import React from 'react';

import { cn } from '@/lib/utils';

/**
 * Shows a small panel next to the element people clicked, such as filters or a short form.
 *
 * For a hint of a few words, use `Tooltip`. For more about a link, use `HoverCard`. For a list of actions, use `DropdownMenu`. For content that needs all the attention, use `Modal` or `Drawer`.
 *
 * Put a `PopoverTrigger` and a `PopoverContent` in it. It opens and closes on its own: use `open` with `onOpenChange` to do that from your own code.
 */
const Popover = PopoverPrimitive.Root;

/** Opens and closes the popover. It is a button without style: use `asChild` with a `Button` in it. */
const PopoverTrigger = PopoverPrimitive.Trigger;

/** Shows the popover next to this element instead of next to the trigger. */
const PopoverAnchor = PopoverPrimitive.Anchor;

/** The panel. Give it an `aria-label` or `aria-labelledby`, so that it has a name for screen readers. Use `side` and `align` to change its place. */
const PopoverContent = React.forwardRef<
  React.ComponentRef<typeof PopoverPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof PopoverPrimitive.Content>
>(({ className, align = 'center', sideOffset = 4, ...props }, ref) => (
  <PopoverPrimitive.Portal>
    <PopoverPrimitive.Content
      {...props}
      ref={ref}
      align={align}
      sideOffset={sideOffset}
      className={cn(
        'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 h-auto w-72 border border-stroke bg-surface/90 p-3 text-content-primary text-sm outline-hidden backdrop-blur-frosted data-[state=closed]:animate-out data-[state=open]:animate-in',
        className,
      )}
    />
  </PopoverPrimitive.Portal>
));

PopoverContent.displayName = PopoverPrimitive.Content.displayName;

export { Popover, PopoverAnchor, PopoverContent, PopoverTrigger };
