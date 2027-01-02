import { X } from 'lucide-react';
import type * as React from 'react';
import { useSyncExternalStore } from 'react';
import { Drawer as DrawerPrimitive } from 'vaul';
import { cn } from '@/lib/utils';

/**
 * Slides content in from a side of the page, and blocks the page until people close it.
 *
 * For content in the middle of the page, use `Modal`. For something small next to the button people clicked, use `Popover`.
 *
 * Put a `DrawerTrigger` and a `DrawerContent` in it. To open or close it from your own code, use `open` with `onOpenChange`. Always put a `DrawerTitle` in the content, because screen readers use it as the name. A drawer from the top or the bottom has no close button, so add a `DrawerClose`.
 */
function Drawer({ direction, ...props }: React.ComponentProps<typeof DrawerPrimitive.Root>) {
  return (
    <DrawerPrimitive.Root
      data-slot='drawer'
      modal={true}
      direction={direction || 'right'}
      snapPoints={[]}
      closeThreshold={1}
      {...props}
    />
  );
}

/** Opens the drawer. It is a button without style: use `asChild` with a `Button` in it. */
function DrawerTrigger({ ...props }: React.ComponentProps<typeof DrawerPrimitive.Trigger>) {
  return <DrawerPrimitive.Trigger data-slot='drawer-trigger' {...props} />;
}

/** Adds the drawer at the end of the page. `DrawerContent` already does this. */
function DrawerPortal({ ...props }: React.ComponentProps<typeof DrawerPrimitive.Portal>) {
  return <DrawerPrimitive.Portal data-slot='drawer-portal' {...props} />;
}

/** Closes the drawer. Use `asChild` with a `Button` in it. */
function DrawerClose({ ...props }: React.ComponentProps<typeof DrawerPrimitive.Close>) {
  return <DrawerPrimitive.Close data-slot='drawer-close' {...props} />;
}

/** The blurred layer between the page and the drawer. `DrawerContent` already has one. */
function DrawerOverlay({
  className,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Overlay>) {
  return (
    <DrawerPrimitive.Overlay
      data-slot='drawer-overlay'
      className={cn(
        'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 backdrop-blur-[30px] data-[state=closed]:animate-out data-[state=open]:animate-in',
        className,
      )}
      {...props}
    />
  );
}

const subscribe = () => () => {};

type DrawerContentPropsType = React.ComponentProps<typeof DrawerPrimitive.Content> & {
  /**
   * Adds the drawer at the end of the page. With `false`, it stays where you put it in the page.
   * @default true
   */
  isInPortal?: boolean;
  /** Classes for the parts: `overlay` for the layer behind the drawer, and `closeButton` for the round button. */
  classNames?: {
    overlay?: string;
    closeButton?: string;
  };
};

/** The drawer itself, with the layer behind it. From the left or the right, it also has a round close button. */
function DrawerContent({
  className,
  children,
  isInPortal = true,
  classNames,
  ...props
}: DrawerContentPropsType) {
  const isServer = useSyncExternalStore(
    subscribe,
    () => false,
    () => true,
  );
  const content = (
    <>
      <DrawerOverlay className={classNames?.overlay} />
      <DrawerPrimitive.Content
        data-slot='drawer-content'
        className={cn(
          'group/drawer-content fixed z-50 flex h-auto flex-col bg-background',
          'data-[vaul-drawer-direction=top]:inset-x-0 data-[vaul-drawer-direction=top]:top-0 data-[vaul-drawer-direction=top]:mb-24 data-[vaul-drawer-direction=top]:max-h-[80vh]',
          'data-[vaul-drawer-direction=bottom]:inset-x-0 data-[vaul-drawer-direction=bottom]:bottom-0 data-[vaul-drawer-direction=bottom]:mt-24 data-[vaul-drawer-direction=bottom]:max-h-[80vh]',
          'data-[vaul-drawer-direction=right]:inset-y-0 data-[vaul-drawer-direction=right]:right-0 data-[vaul-drawer-direction=right]:w-[95%] sm:data-[vaul-drawer-direction=right]:w-[83.33%]',
          'data-[vaul-drawer-direction=left]:inset-y-0 data-[vaul-drawer-direction=left]:left-0 data-[vaul-drawer-direction=left]:w-[95%] sm:data-[vaul-drawer-direction=left]:w-[83.33%]',
          'data-[vaul-drawer-direction=left]:[--drawer-pr:--spacing(3)] data-[vaul-drawer-direction=right]:[--drawer-pr:--spacing(3)]',
          className,
        )}
        {...props}
      >
        <DrawerClose asChild>
          <button
            aria-label='Close'
            className={cn(
              'fixed top-4 rounded-full border border-stroke bg-surface p-2 text-content-primary transition-all hover:bg-surface-hover',
              'group-data-[vaul-drawer-direction=right]/drawer-content:right-0 group-data-[vaul-drawer-direction=right]/drawer-content:mr-4 sm:group-data-[vaul-drawer-direction=right]/drawer-content:right-full sm:group-data-[vaul-drawer-direction=right]/drawer-content:mr-[8.33%]',
              'group-data-[vaul-drawer-direction=left]/drawer-content:left-0 group-data-[vaul-drawer-direction=left]/drawer-content:ml-4 sm:group-data-[vaul-drawer-direction=left]/drawer-content:left-full sm:group-data-[vaul-drawer-direction=left]/drawer-content:ml-[8.33%]',
              'group-data-[vaul-drawer-direction=top]/drawer-content:hidden',
              'group-data-[vaul-drawer-direction=bottom]/drawer-content:hidden',
              classNames?.closeButton,
            )}
            type='button'
          >
            <X size={32} strokeWidth={1} />
          </button>
        </DrawerClose>
        <div
          style={{
            userSelect: 'text',
            touchAction: 'auto',
          }}
          className='undp-scrollbar h-screen bg-background'
        >
          {children}
        </div>
      </DrawerPrimitive.Content>
    </>
  );
  if (isInPortal || isServer) {
    return <DrawerPortal data-slot='drawer-portal'>{content}</DrawerPortal>;
  }
  return content;
}

const SIDE_PADDING = 'pr-3 pl-3 md:pr-(--drawer-pr,--spacing(11)) md:pl-11';

type DrawerHeaderPropsType = React.ComponentProps<'div'> & {
  /**
   * Starts the title further to the right than the `DrawerBody`. With `false`, they line up.
   * @default false
   */
  isIndented?: boolean;
};

/** Space at the top for the `DrawerTitle` and the `DrawerDescription`. */
function DrawerHeader({ className, isIndented = false, ...props }: DrawerHeaderPropsType) {
  return (
    <div
      data-slot='drawer-header'
      className={cn(
        'pt-17.5 pb-4 group-data-[vaul-drawer-direction=bottom]/drawer-content:text-center group-data-[vaul-drawer-direction=top]/drawer-content:text-center md:gap-1.5 md:pt-24 md:pb-6 md:text-left',
        isIndented
          ? 'pr-(--drawer-pr,--spacing(10.5)) pl-10.5 md:pr-(--drawer-pr,--spacing(35)) md:pl-35'
          : SIDE_PADDING,
        className,
      )}
      {...props}
    />
  );
}

/** The main content of the drawer. On bigger screens, it has more space on the left than on the right. In a drawer from the top or the bottom, both sides are the same. */
function DrawerBody({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot='drawer-body' className={cn(SIDE_PADDING, className)} {...props} />;
}

/** Content at the bottom, such as buttons. It stays on top of the body, so leave space under a long body. */
function DrawerFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot='drawer-footer'
      className={cn('absolute bottom-0 mt-auto flex w-full flex-col gap-2', className)}
      {...props}
    />
  );
}

/** The heading, and the name that screen readers read out. */
function DrawerTitle({ ...props }: React.ComponentProps<typeof DrawerPrimitive.Title>) {
  return (
    <DrawerPrimitive.Title
      data-slot='drawer-title'
      {...props}
      className={cn('mb-4 font-bold font-heading text-h2-responsive uppercase', props.className)}
    />
  );
}

/** Short text under the title. Screen readers read it out when the drawer opens. */
function DrawerDescription({ ...props }: React.ComponentProps<typeof DrawerPrimitive.Description>) {
  return (
    <DrawerPrimitive.Description
      data-slot='drawer-description'
      {...props}
      className={cn('mb-4 font-semibold text-h4-responsive', props.className)}
    />
  );
}

export {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerOverlay,
  DrawerPortal,
  DrawerTitle,
  DrawerTrigger,
};
