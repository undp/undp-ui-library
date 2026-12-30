import {
  MessageScroller as MessageScrollerPrimitive,
  useMessageScroller,
  useMessageScrollerScrollable,
  useMessageScrollerVisibility,
} from '@shadcn/react/message-scroller';
import { ArrowDownIcon } from 'lucide-react';
import type * as React from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

/** Must be around a `MessageScroller`. Use `autoScroll` to follow new messages while people are at the end, and `defaultScrollPosition` to open the list in another place than the end. The hooks `useMessageScroller`, `useMessageScrollerScrollable` and `useMessageScrollerVisibility` work inside it. */
function MessageScrollerProvider(
  props: React.ComponentProps<typeof MessageScrollerPrimitive.Provider>,
) {
  return <MessageScrollerPrimitive.Provider {...props} />;
}

/**
 * A list of messages that scrolls and can follow new ones, for a chat.
 *
 * For a few messages that don't scroll, use `MessageGroup`.
 *
 * Put a `MessageScrollerProvider` around it, and give it or its parent a height. Put a `MessageScrollerViewport` in it with a `MessageScrollerContent`, and a `MessageScrollerButton` after the viewport.
 */
function MessageScroller({
  className,
  ...props
}: React.ComponentProps<typeof MessageScrollerPrimitive.Root>) {
  return (
    <MessageScrollerPrimitive.Root
      data-slot='message-scroller'
      className={cn(
        'group/message-scroller relative flex size-full min-h-0 flex-col overflow-hidden',
        className,
      )}
      {...props}
    />
  );
}

/** The part that scrolls. Give it an `aria-label` that says which conversation it is. People keep their place when older messages load above. `preserveScrollOnPrepend={false}` turns that off. */
function MessageScrollerViewport({
  className,
  ...props
}: React.ComponentProps<typeof MessageScrollerPrimitive.Viewport>) {
  return (
    <MessageScrollerPrimitive.Viewport
      data-slot='message-scroller-viewport'
      className={cn(
        'scroll-fade-b scrollbar-thin scrollbar-gutter-stable data-autoscrolling:scrollbar-thumb-transparent data-autoscrolling:scrollbar-track-transparent size-full min-h-0 min-w-0 overflow-y-auto overscroll-contain contain-content',
        className,
      )}
      {...props}
    />
  );
}

/** Holds the `MessageScrollerItem` parts, with space between them. */
function MessageScrollerContent({
  className,
  ...props
}: React.ComponentProps<typeof MessageScrollerPrimitive.Content>) {
  return (
    <MessageScrollerPrimitive.Content
      data-slot='message-scroller-content'
      className={cn('flex h-max min-h-full flex-col gap-6', className)}
      {...props}
    />
  );
}

/** Holds one message. Use `messageId` to scroll to it with `useMessageScroller`, and `scrollAnchor` for a message that the list should bring to the top, such as a new question. */
function MessageScrollerItem({
  className,
  scrollAnchor = false,
  ...props
}: React.ComponentProps<typeof MessageScrollerPrimitive.Item>) {
  return (
    <MessageScrollerPrimitive.Item
      data-slot='message-scroller-item'
      scrollAnchor={scrollAnchor}
      className={cn(
        'min-w-0 shrink-0 [contain-intrinsic-size:auto_10rem] [content-visibility:auto]',
        className,
      )}
      {...props}
    />
  );
}

/** A round button that scrolls to the last message, or to the first one with `direction='start'`. It only shows when there is something to scroll to. */
function MessageScrollerButton({
  direction = 'end',
  className,
  children,
  render,
  variant = 'primary',
  size = 'xs',
  ...props
}: React.ComponentProps<typeof MessageScrollerPrimitive.Button> &
  Pick<React.ComponentProps<typeof Button>, 'variant' | 'size'>) {
  return (
    <MessageScrollerPrimitive.Button
      data-slot='message-scroller-button'
      data-direction={direction}
      data-variant={variant}
      data-size={size}
      direction={direction}
      className={cn(
        'absolute inset-s-1/2 -translate-x-1/2 border-stroke bg-surface text-foreground transition-[translate,scale,opacity] duration-200 hover:bg-surface-hover data-[direction=end]:data-[active=false]:translate-y-full data-[direction=start]:data-[active=false]:-translate-y-full data-[active=false]:pointer-events-none data-[direction=start]:top-4 data-[direction=end]:bottom-4 data-[active=true]:translate-y-0 data-[active=false]:scale-95 data-[active=true]:scale-100 data-[active=false]:opacity-0 data-[active=true]:opacity-100 data-[active=false]:duration-400 data-[active=false]:ease-[cubic-bezier(0.7,0,0.84,0)] data-[active=true]:ease-[cubic-bezier(0.23,1,0.32,1)] rtl:translate-x-1/2 data-[direction=start]:[&_svg]:rotate-180',
        className,
      )}
      render={render ?? <Button variant={variant} size={size} endIcon='none' />}
      {...props}
    >
      {children ?? (
        <>
          <ArrowDownIcon />
          <span className='sr-only'>
            {direction === 'end' ? 'Scroll to end' : 'Scroll to start'}
          </span>
        </>
      )}
    </MessageScrollerPrimitive.Button>
  );
}

export {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
  useMessageScroller,
  useMessageScrollerScrollable,
  useMessageScrollerVisibility,
};
