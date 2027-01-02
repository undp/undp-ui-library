import { cva } from 'class-variance-authority';
import { ChevronDownIcon } from 'lucide-react';
import { NavigationMenu as NavigationMenuPrimitive } from 'radix-ui';
import type * as React from 'react';
import { cn } from '@/lib/utils';

/**
 * A menu of links to pages, with items that open a panel of more links.
 *
 * For the menu of a site, use `Header`: it already has this menu, and works on phones. For a list of actions, use `DropdownMenu`.
 *
 * Put a `NavigationMenuList` in it, with a `NavigationMenuItem` for each item. An item is a `NavigationMenuLink`, or a `NavigationMenuTrigger` with a `NavigationMenuContent`. Give it an `aria-label` if the page has more than one menu.
 *
 * It keeps track of the open item itself. Use `value` with `onValueChange` to control it.
 */
function NavigationMenu({
  className,
  children,
  hasViewport = true,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Root> & {
  /** With `true`, all the items open in one shared panel under the menu. With `false`, each item opens its own panel. */
  hasViewport?: boolean;
}) {
  return (
    <NavigationMenuPrimitive.Root
      data-slot='navigation-menu'
      data-viewport={hasViewport}
      className={cn(
        'group/navigation-menu relative flex max-w-max flex-1 items-center justify-center',
        className,
      )}
      {...props}
    >
      {children}
      {hasViewport && <NavigationMenuViewport />}
    </NavigationMenuPrimitive.Root>
  );
}

/** The row of items. */
function NavigationMenuList({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.List>) {
  return (
    <NavigationMenuPrimitive.List
      data-slot='navigation-menu-list'
      className={cn('group flex flex-1 list-none items-center justify-center gap-0', className)}
      {...props}
    />
  );
}

/** One item of the menu. */
function NavigationMenuItem({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Item>) {
  return (
    <NavigationMenuPrimitive.Item
      data-slot='navigation-menu-item'
      className={cn('relative', className)}
      {...props}
    />
  );
}

/** Classes of the `NavigationMenuTrigger`, to give a `NavigationMenuLink` in the row the same look. */
const navigationMenuTriggerStyle = cva(
  'group/navigation-menu-trigger font-bold text-base text-content-primary uppercase md:font-medium md:text-sm inline-flex h-9 w-max items-center justify-center rounded-base px-2.5 py-1.5 text-sm font-medium transition-all outline-none hover:text-content-secondary focus:text-content-secondary focus-visible:ring-3 focus-visible:ring-foreground/50 focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-disabled',
);

/** The button with an arrow that opens the `NavigationMenuContent` of its item. */
function NavigationMenuTrigger({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof NavigationMenuPrimitive.Trigger>, 'asChild'>) {
  return (
    <NavigationMenuPrimitive.Trigger
      data-slot='navigation-menu-trigger'
      className={cn(navigationMenuTriggerStyle(), 'group', className)}
      {...props}
    >
      {children}
      <ChevronDownIcon
        className='relative ml-1 size-5 transition duration-300 group-data-open/navigation-menu-trigger:rotate-180 group-data-popup-open/navigation-menu-trigger:rotate-180'
        aria-hidden='true'
      />
    </NavigationMenuPrimitive.Trigger>
  );
}

/** The panel with the links of one item. */
function NavigationMenuContent({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Content>) {
  return (
    <NavigationMenuPrimitive.Content
      data-slot='navigation-menu-content'
      className={cn(
        'data-[motion=from-end]:slide-in-from-right-52 data-[motion=from-start]:slide-in-from-left-52 data-[motion=to-end]:slide-out-to-right-52 data-[motion=to-start]:slide-out-to-left-52 data-[motion^=from-]:fade-in data-[motion^=to-]:fade-out group-data-[viewport=false]/navigation-menu:data-open:fade-in-0 group-data-[viewport=false]/navigation-menu:data-open:zoom-in-95 group-data-[viewport=false]/navigation-menu:data-closed:fade-out-0 group-data-[viewport=false]/navigation-menu:data-closed:zoom-out-95 top-0 left-0 w-full bg-surface p-0 ease-[cubic-bezier(0.22,1,0.36,1)] data-[motion^=from-]:animate-in data-[motion^=to-]:animate-out **:data-[slot=navigation-menu-link]:focus:outline-none **:data-[slot=navigation-menu-link]:focus:ring-0 group-data-[viewport=false]/navigation-menu:top-full group-data-[viewport=false]/navigation-menu:mt-1.5 group-data-[viewport=false]/navigation-menu:overflow-hidden group-data-[viewport=false]/navigation-menu:rounded-base group-data-[viewport=false]/navigation-menu:bg-surface/90 group-data-[viewport=false]/navigation-menu:text-content-primary group-data-[viewport=false]/navigation-menu:shadow-[0_3px_6px_0_rgba(0,0,0,0.16)] group-data-[viewport=false]/navigation-menu:duration-300 group-data-[viewport=false]/navigation-menu:data-closed:animate-out group-data-[viewport=false]/navigation-menu:data-open:animate-in md:absolute md:w-auto',
        className,
      )}
      {...props}
    />
  );
}

function NavigationMenuViewport({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Viewport>) {
  return (
    <div className='absolute top-full left-0 isolate z-50 flex justify-center'>
      <NavigationMenuPrimitive.Viewport
        data-slot='navigation-menu-viewport'
        className={cn(
          'data-open:zoom-in-90 data-closed:zoom-out-90 relative mt-0 h-(--radix-navigation-menu-viewport-height) w-full origin-top overflow-hidden rounded-base bg-surface text-content-primary shadow-[0_3px_6px_0_rgba(0,0,0,0.16)] duration-100 data-closed:animate-out data-open:animate-in md:w-(--radix-navigation-menu-viewport-width)',
          className,
        )}
        {...props}
      />
    </div>
  );
}

/** One link. Add `active` for the page that is open. For a link of a router, use `asChild` with that link in it. */
function NavigationMenuLink({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Link>) {
  return (
    <NavigationMenuPrimitive.Link
      data-slot='navigation-menu-link'
      className={cn(
        "flex items-center justify-between gap-2 border-stroke border-b py-5 pr-5 pl-6 text-base outline-none transition-all last:border-b-0 hover:bg-surface-hover focus:bg-surface-hover focus-visible:outline-1 focus-visible:ring-3 focus-visible:ring-ring/50 data-active:bg-surface-hover data-active:focus:bg-surface-hover data-active:hover:bg-surface-hover [&_svg:not([class*='size-'])]:size-3",
        className,
      )}
      {...props}
    />
  );
}

/** A small arrow from the panel to the open item. Put it in the `NavigationMenuList`, after the items. It needs `hasViewport={false}` on the `NavigationMenu`: the shared panel covers it. */
function NavigationMenuIndicator({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Indicator>) {
  return (
    <NavigationMenuPrimitive.Indicator
      data-slot='navigation-menu-indicator'
      className={cn(
        'data-[state=hidden]:fade-out data-[state=visible]:fade-in top-full z-1 flex h-1.5 items-end justify-center overflow-hidden data-[state=hidden]:animate-out data-[state=visible]:animate-in',
        className,
      )}
      {...props}
    >
      <div className='relative top-[60%] h-2 w-2 rotate-45 rounded-tl-base bg-surface' />
    </NavigationMenuPrimitive.Indicator>
  );
}

export {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
};
