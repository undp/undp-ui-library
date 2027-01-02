import { ChevronRight, Menu, X } from 'lucide-react';
import React from 'react';

import { cn } from '@/lib/utils';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from './navigation-menu';

/**
 * The bar at the top of a site, with the logo, the menu and actions such as a login button.
 *
 * For the pages of one section, use `Sidebar`.
 *
 * Put a `HeaderLogoUnit` and a `HeaderMainNavUnit` in it. The `HeaderMainNavUnit` holds a `HeaderMenuUnit` with the links and the `HeaderActions`.
 */
function Header({ className, children, ...props }: React.HTMLAttributes<HTMLElement>) {
  return (
    <header
      {...props}
      className={cn(
        'relative top-0 left-0 z-10 box-border flex h-18.75 w-full max-w-full items-center justify-between gap-4 bg-surface-2xs px-6 py-0 shadow-header md:h-header',
        className,
      )}
    >
      {children}
    </header>
  );
}

/** The UNDP logo with the name of the site. */
function HeaderLogoUnit({
  className,
  siteName,
  siteSubName,
  hyperlink,
  locale,
  siteSubNameUrl,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  /** Name of the site. It links to the same page as the logo. */
  siteName: string;
  /** Small text above the name, such as "UNDP" or the name of an office. */
  siteSubName?: string;
  /**
   * Page that the small text links to.
   * @default https://www.undp.org/
   */
  siteSubNameUrl?: string;
  /**
   * Page that the logo and the name link to. Usually the home page of the site.
   * @default ./
   */
  hyperlink?: string;
  /**
   * Language of the logo: `fr` and `es` show the PNUD logo.
   * @default en
   */
  locale?: 'en' | 'fr' | 'es';
}) {
  return (
    <div {...props} className={cn('flex items-center gap-6', className)}>
      <a
        href={hyperlink || './'}
        style={{ textDecoration: 'none' }}
        className='logo-sub-head flex items-center'
      >
        <img
          src={`https://cdn.jsdelivr.net/npm/@undp/design-system-assets/images/${locale === 'es' || locale === 'fr' ? 'pnud' : 'undp'}-logo-blue.svg`}
          alt='UNDP Logo'
          className='z-100 h-20.5 w-10 md:h-30.5 md:w-15'
        />
      </a>
      <div>
        {siteSubName ? (
          <a
            href={siteSubNameUrl || 'https://www.undp.org/'}
            style={{ textDecoration: 'none' }}
            className='logo-sub-head flex items-center gap-6'
          >
            <div className='mx-0 mt-0 mb-[4.8px] inline-block border-b border-b-stroke pb-px font-semibold text-content-secondary text-xs uppercase leading-base no-underline'>
              {siteSubName}
            </div>
          </a>
        ) : null}
        <a
          href={hyperlink || './'}
          style={{ textDecoration: 'none' }}
          className='logo-sub-head flex items-center gap-6'
        >
          <div className='m-0 p-0 font-semibold text-base text-content-primary leading-base no-underline lg:text-xl'>
            {siteName}
          </div>
        </a>
      </div>
    </div>
  );
}

/** Holds the menu and the actions. On a small screen, it shows a menu button that opens them. Its content is then in the page twice, so don't use an `id` in it. */
function HeaderMainNavUnit({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const [showMenu, setShowMenu] = React.useState(false);
  return (
    <>
      <div
        {...props}
        className={cn('hidden grow justify-between gap-8 text-sm uppercase md:flex', className)}
      >
        {children}
      </div>
      <div {...props} className={cn('flex grow justify-end gap-8 md:hidden', className)}>
        <button
          type='button'
          aria-label='Menu'
          aria-expanded={showMenu}
          onClick={() => {
            setShowMenu(!showMenu);
          }}
        >
          {showMenu ? (
            <X className='h-6 w-6 stroke-secondary' />
          ) : (
            <Menu className='h-6 w-6 stroke-secondary' />
          )}
        </button>
        {showMenu ? (
          // biome-ignore lint/a11y/noStaticElementInteractions: this is see if what is clicked is a link or not
          <div
            onClick={(event) => {
              const target = event.target as HTMLElement;

              if (target.closest('a')) {
                setShowMenu(false);
              }
            }}
            onKeyDown={() => {}}
            className='absolute top-full left-0 m-0 box-border h-[calc(100vh-75px)] w-full overflow-y-auto bg-surface/80 p-[5.625rem_1.5rem_3.75rem] backdrop-blur-frosted'
          >
            {children}
          </div>
        ) : null}
      </div>
    </>
  );
}

/** The links of the menu. Put `HeaderMenuLink`s and `HeaderMenuDropdown`s in it. */
function HeaderMenuUnit({
  className,
  children,
  align = 'center',
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  /** Place of the links on a large screen: in the middle, or at the end next to the actions. */
  align?: 'center' | 'end';
}) {
  return (
    <div
      {...props}
      className={cn(
        'grid grow items-center gap-8 font-medium text-content-primary tracking-[0.42px] md:flex md:gap-8 [&>a:hover]:text-content-secondary [&>a]:font-bold [&>a]:text-base [&>a]:text-content-primary [&>a]:uppercase [&>a]:no-underline md:[&>a]:font-medium md:[&>a]:text-sm',
        align === 'end' ? 'md:justify-end' : 'md:justify-center',
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Holds what comes after the menu, such as a button or a `LanguageSwitcher`. */
function HeaderActions({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...props}
      className={cn('mt-6 flex items-center gap-8 md:mt-0 md:justify-center', className)}
    >
      {children}
    </div>
  );
}

/** A menu item that opens a list of links. */
function HeaderMenuDropdown({
  label,
  items,
  classNames,
  styles,
  isResponsive = true,
  showArrowInMobile = true,
}: {
  /** Text of the menu item. */
  label: string;
  /** The links in the list. Each `label` must be different. Use `target` to open a link in a new tab. */
  items: { label: string; href?: string; target?: string }[];
  /** Classes for the parts: `trigger` for the menu item, `menu` for the list and `item` for each link. They don't change the list on a small screen. */
  classNames?: {
    trigger?: string;
    menu?: string;
    item?: string;
  };
  /** Inline styles for the same parts as `classNames`. */
  styles?: {
    trigger?: React.CSSProperties;
    menu?: React.CSSProperties;
    item?: React.CSSProperties;
  };
  /** Shows the links as a plain list on a small screen. With `false`, it is a dropdown on every screen. */
  isResponsive?: boolean;
  /** Shows an arrow after each link on a small screen. */
  showArrowInMobile?: boolean;
}) {
  return (
    <>
      <NavigationMenu hasViewport={false} className={isResponsive ? 'hidden md:flex' : 'flex'}>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger className={classNames?.trigger} style={styles?.trigger}>
              {label}
            </NavigationMenuTrigger>
            <NavigationMenuContent
              className={cn('md:w-[320px]', classNames?.menu)}
              style={styles?.menu}
            >
              {items.map((item) => (
                <NavigationMenuLink
                  href={item.href || '#'}
                  target={item.target || '_self'}
                  key={item.label}
                  className={classNames?.item}
                  style={styles?.item}
                >
                  {item.label}
                </NavigationMenuLink>
              ))}
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
      <div className={isResponsive ? 'flex flex-col gap-9 md:hidden' : 'hidden flex-col gap-9'}>
        <div className='font-bold text-base text-content-primary uppercase no-underline md:font-medium md:text-sm'>
          {label}
        </div>
        {items.map((item) => (
          <div
            key={item.label}
            className='ml-3 rtl:mr-3 [&>a:hover]:text-content-secondary [&>a]:text-content-primary [&>a]:text-sm [&>a]:no-underline'
          >
            <a
              href={item.href || '#'}
              className='flex items-center gap-1'
              target={item.target || '_self'}
            >
              {item.label}
              {showArrowInMobile && <ChevronRight className='block text-primary md:hidden' />}
            </a>
          </div>
        ))}
      </div>
    </>
  );
}

/** One link in the menu. */
function HeaderMenuLink({
  children,
  className,
  showArrowInMobile = true,
  href,
  target,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  /** Shows an arrow after the link on a small screen. */
  showArrowInMobile?: boolean;
}) {
  return (
    <a
      {...props}
      href={href || '#'}
      target={target || '_self'}
      className={cn(
        'flex items-center gap-1 font-bold text-base text-content-primary uppercase no-underline hover:text-content-secondary md:font-medium md:text-sm',
        className,
      )}
    >
      {children} {showArrowInMobile && <ChevronRight className='block text-primary md:hidden' />}
    </a>
  );
}

export {
  Header,
  HeaderActions,
  HeaderLogoUnit,
  HeaderMainNavUnit,
  HeaderMenuDropdown,
  HeaderMenuLink,
  HeaderMenuUnit,
};
