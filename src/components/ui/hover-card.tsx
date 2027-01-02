import { HoverCard as HoverCardPrimitive } from 'radix-ui';
import React from 'react';

import { cn } from '@/lib/utils';

/**
 * Shows more about a link when people move the mouse over it or go to it with the keyboard.
 *
 * For a hint of a few words about a button, use `Tooltip`. For content that people can click, use `Popover`.
 *
 * Put a `HoverCardTrigger` and a `HoverCardContent` in it. It doesn't open on a touch screen, and screen readers don't read it out. Only use it for content that people can also find in another place, such as on the page of the link.
 */
const HoverCard = HoverCardPrimitive.Root;

/** The link that shows the card. Without an `href`, people can't reach it with the keyboard. For a link of a router, use `asChild` with that link in it. */
const HoverCardTrigger = React.forwardRef<
  React.ComponentRef<typeof HoverCardPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof HoverCardPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <HoverCardPrimitive.Trigger
    {...props}
    ref={ref}
    className={cn('cursor-pointer text-content-primary', className)}
  >
    {children}
  </HoverCardPrimitive.Trigger>
));

HoverCardTrigger.displayName = 'HoverCardTrigger';
/** The card. It stays where you put it in the page, so a parent that hides its overflow can cut it off, and a `p` can't hold it. */
const HoverCardContent = React.forwardRef<
  React.ComponentRef<typeof HoverCardPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof HoverCardPrimitive.Content>
>(({ className, align = 'center', sideOffset = 4, ...props }, ref) => (
  <HoverCardPrimitive.Content
    {...props}
    ref={ref}
    align={align}
    sideOffset={sideOffset}
    className={cn(
      'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-64 bg-surface/90 p-2 text-content-primary text-sm outline-hidden backdrop-blur-frosted data-[state=closed]:animate-out data-[state=open]:animate-in',
      className,
    )}
  />
));
HoverCardContent.displayName = 'HoverCardContent';

export { HoverCard, HoverCardContent, HoverCardTrigger };
