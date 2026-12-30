import { Tooltip as TooltipPrimitive } from 'radix-ui';
import React from 'react';

import { cn } from '@/lib/utils';

/** Must be around every `Tooltip`. Put one around the whole app, and set `delayDuration` on it to change how fast the tooltips open. */
const TooltipProvider = TooltipPrimitive.Provider;

/**
 * Shows a hint of a few words when people move the mouse over a button or go to it with the keyboard.
 *
 * For more text about a link, use `HoverCard`. For content that people can click, use `Popover`.
 *
 * Put a `TooltipTrigger` and a `TooltipContent` in it, and a `TooltipProvider` around it. It doesn't open with a tap on a touch screen, so don't put anything in it that people must know. A button with only an icon still needs its own `aria-label`.
 */
const Tooltip = TooltipPrimitive.Root;

/** The element that shows the tooltip. It is a button without style: use `asChild` with a `Button` in it. */
const TooltipTrigger = TooltipPrimitive.Trigger;

type TooltipContentProps = React.ComponentProps<typeof TooltipPrimitive.Content> & {
  /**
   * Adds the tooltip at the end of the page. With `false`, it stays where you put it in the page.
   * @default true
   */
  inPortal?: boolean;
};
/** The hint. Use `side` to change its place. */
const TooltipContent = React.forwardRef<
  React.ComponentRef<typeof TooltipPrimitive.Content>,
  TooltipContentProps
>(({ className, inPortal = true, sideOffset = 4, ...props }, ref) => {
  const content = (
    <TooltipPrimitive.Content
      {...props}
      ref={ref}
      sideOffset={sideOffset}
      className={cn(
        'fade-in-0 zoom-in-95 data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 animate-in overflow-hidden border border-stroke bg-surface p-2 text-content-primary text-sm data-[state=closed]:animate-out',
        className,
      )}
    />
  );

  return inPortal ? <TooltipPrimitive.Portal>{content}</TooltipPrimitive.Portal> : content;
});

TooltipContent.displayName = TooltipPrimitive.Content.displayName;

export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger };
