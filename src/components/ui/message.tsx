import type * as React from 'react';

import { cn } from '@/lib/utils';

/** Puts messages of the same person close together. */
function MessageGroup({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot='message-group'
      className={cn('flex min-w-0 flex-col gap-2', className)}
      {...props}
    />
  );
}

/**
 * One message in a conversation, with a place for a picture, a name and the text.
 *
 * It is only the layout: put a `Bubble` in it for the coloured box around the text. For a list of messages that scrolls, put each one in a `MessageScrollerItem`.
 *
 * Put a `MessageAvatar` and a `MessageContent` in it.
 */
function Message({
  className,
  align = 'start',
  ...props
}: React.ComponentProps<'div'> & {
  /** Side of the message: `start` for other people, and `end` for the user. */
  align?: 'start' | 'end';
}) {
  return (
    <div
      data-slot='message'
      data-align={align}
      className={cn(
        'group/message relative flex w-full min-w-0 gap-2 text-sm data-[align=end]:flex-row-reverse',
        className,
      )}
      {...props}
    />
  );
}

/** The picture of the person, at the bottom of the message. */
function MessageAvatar({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot='message-avatar'
      className={cn(
        'flex w-fit min-w-8 shrink-0 items-center justify-center self-end overflow-hidden rounded-full bg-surface group-has-data-[slot=message-footer]/message:-translate-y-8',
        className,
      )}
      {...props}
    />
  );
}

/** Holds the `MessageHeader`, the text and the `MessageFooter`. */
function MessageContent({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot='message-content'
      className={cn(
        'wrap-break-word flex w-full min-w-0 flex-col gap-2.5 group-data-[align=end]/message:*:data-slot:self-end',
        className,
      )}
      {...props}
    />
  );
}

/** A line above the text, such as the name of the person. */
function MessageHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot='message-header'
      className={cn(
        'flex min-w-0 max-w-full items-center px-3 font-medium text-content-secondary text-xs group-has-data-[variant=ghost]/message:px-0',
        className,
      )}
      {...props}
    />
  );
}

/** A line under the text, such as the time or "Read". */
function MessageFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot='message-footer'
      className={cn(
        'flex min-w-0 max-w-full items-center px-3 font-medium text-content-tertiary text-xs group-has-data-[variant=ghost]/message:px-0 group-data-[align=end]/message:justify-end',
        className,
      )}
      {...props}
    />
  );
}

export { Message, MessageAvatar, MessageContent, MessageFooter, MessageGroup, MessageHeader };
