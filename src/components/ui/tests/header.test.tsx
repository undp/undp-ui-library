import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ElementType } from 'react';
import { expect, test, vi } from 'vitest';
import {
  Header,
  HeaderActions,
  HeaderLogoUnit,
  HeaderMainNavUnit,
  HeaderMenuDropdown,
  HeaderMenuLink,
  HeaderMenuUnit,
} from '../header';

const ITEMS = [{ label: 'Page 1', href: '/one', target: '_blank' }, { label: 'Page 2' }];
const getLinks = (container: Element) =>
  [...container.querySelectorAll('a')].map((link) => [
    link.textContent?.trim(),
    link.getAttribute('href'),
    link.target,
  ]);

test('the menu button has a name and says if the menu is open', async () => {
  render(<HeaderMainNavUnit>Links</HeaderMainNavUnit>);
  expect(screen.getByRole('button', { name: 'Menu', expanded: false })).toBeTruthy();
  await userEvent.click(screen.getByRole('button'));
  expect(screen.getByRole('button', { name: 'Menu', expanded: true })).toBeTruthy();
});

test('the mobile menu opens and closes with the button', async () => {
  render(<HeaderMainNavUnit>Links</HeaderMainNavUnit>);
  expect(screen.getAllByText('Links')).toHaveLength(1);
  await userEvent.click(screen.getByRole('button', { name: 'Menu' }));
  expect(screen.getAllByText('Links')).toHaveLength(2);
  await userEvent.click(screen.getByRole('button', { name: 'Menu' }));
  expect(screen.getAllByText('Links')).toHaveLength(1);
});

test('the mobile menu closes after a click on a link, but not on other content', async () => {
  render(
    <HeaderMainNavUnit>
      <p>Text</p>
      <a href='#page'>
        <span>Page</span>
      </a>
    </HeaderMainNavUnit>,
  );
  await userEvent.click(screen.getByRole('button', { name: 'Menu' }));
  await userEvent.click(screen.getAllByText('Text')[1]);
  expect(screen.getByRole('button', { name: 'Menu', expanded: true })).toBeTruthy();
  await userEvent.click(screen.getAllByText('Page')[1]);
  expect(screen.getByRole('button', { name: 'Menu', expanded: false })).toBeTruthy();
});

test.each([
  [undefined, 'undp-logo-blue.svg'],
  ['en', 'undp-logo-blue.svg'],
  ['fr', 'pnud-logo-blue.svg'],
  ['es', 'pnud-logo-blue.svg'],
] as const)('locale %s shows the logo %s', (locale, file) => {
  render(<HeaderLogoUnit siteName='Data Futures Exchange' locale={locale} />);
  const logo = screen.getByRole('img', { name: 'UNDP Logo' });
  expect(logo.getAttribute('src')?.endsWith(`/${file}`)).toBe(true);
});

test('the logo and site name link to the site, and the sub name to UNDP', () => {
  const { container, rerender } = render(<HeaderLogoUnit siteName='Data' siteSubName='UNDP' />);
  const getHrefs = () =>
    ['UNDP Logo', 'UNDP', 'Data'].map((name) =>
      screen.getByRole('link', { name }).getAttribute('href'),
    );
  expect(getHrefs()).toEqual(['./', 'https://www.undp.org/', './']);
  rerender(
    <HeaderLogoUnit
      siteName='Data'
      siteSubName='UNDP'
      hyperlink='/home'
      siteSubNameUrl='https://www.undp.org/kenya'
    />,
  );
  expect(getHrefs()).toEqual(['/home', 'https://www.undp.org/kenya', '/home']);
  expect(container.firstElementChild?.getAttributeNames()).toEqual(['class']);
});

test('without a sub name there is no empty link', () => {
  render(<HeaderLogoUnit siteName='Data' />);
  expect(screen.getAllByRole('link')).toEqual([
    screen.getByRole('link', { name: 'UNDP Logo' }),
    screen.getByRole('link', { name: 'Data' }),
  ]);
});

test('the dropdown opens on click and shows its links', async () => {
  render(<HeaderMenuDropdown label='More' items={ITEMS} />);
  const trigger = screen.getByRole('button', { name: 'More', expanded: false });
  await userEvent.click(trigger);
  expect(trigger.getAttribute('aria-expanded')).toBe('true');
  const menu = document.getElementById(trigger.getAttribute('aria-controls') ?? '');
  expect(getLinks(menu as HTMLElement)).toEqual([
    ['Page 1', '/one', '_blank'],
    ['Page 2', '#', '_self'],
  ]);
});

test('on mobile the dropdown is a plain list of links, with an arrow unless it is off', () => {
  const { container, rerender } = render(<HeaderMenuDropdown label='More' items={ITEMS} />);
  const list = container.lastElementChild as HTMLElement;
  expect(within(list).getByText('More')).toBeTruthy();
  expect(getLinks(list)).toEqual([
    ['Page 1', '/one', '_blank'],
    ['Page 2', '#', '_self'],
  ]);
  expect(list.querySelectorAll('svg')).toHaveLength(2);
  rerender(<HeaderMenuDropdown label='More' items={ITEMS} showArrowInMobile={false} />);
  expect(list.querySelectorAll('svg')).toHaveLength(0);
});

test('isResponsive={false} shows the dropdown on every screen, and never the list', () => {
  const { container, rerender } = render(<HeaderMenuDropdown label='More' items={ITEMS} />);
  const dropdown = screen.getByRole('navigation').classList;
  const list = (container.lastElementChild as HTMLElement).classList;
  expect([dropdown.contains('hidden'), list.contains('hidden')]).toEqual([true, false]);
  expect([dropdown.contains('md:flex'), list.contains('md:hidden')]).toEqual([true, true]);
  rerender(<HeaderMenuDropdown label='More' items={ITEMS} isResponsive={false} />);
  expect([dropdown.contains('hidden'), list.contains('hidden')]).toEqual([false, true]);
});

test('classNames and styles go to the trigger, menu and items of the dropdown', async () => {
  render(
    <HeaderMenuDropdown
      label='More'
      items={ITEMS}
      classNames={{ trigger: 'my-trigger', menu: 'my-menu', item: 'my-item' }}
      styles={{ trigger: { margin: 1 }, menu: { margin: 2 }, item: { margin: 3 } }}
    />,
  );
  const trigger = screen.getByRole('button', { name: 'More' });
  await userEvent.click(trigger);
  const menu = document.querySelector<HTMLElement>('.my-menu');
  const items = [...document.querySelectorAll<HTMLElement>('.my-item')];
  expect(trigger.classList.contains('my-trigger')).toBe(true);
  expect(trigger.style.margin).toBe('1px');
  expect(menu?.style.margin).toBe('2px');
  expect(items.map((item) => item.style.margin)).toEqual(['3px', '3px']);
});

test('a menu link has a default href and target, an arrow, and gets other props', async () => {
  const onClick = vi.fn();
  const { container, rerender } = render(
    <HeaderMenuLink className='my-link' onClick={onClick}>
      Page
    </HeaderMenuLink>,
  );
  expect(getLinks(container)).toEqual([['Page', '#', '_self']]);
  expect(container.querySelectorAll('svg')).toHaveLength(1);
  const link = screen.getByRole('link', { name: 'Page' });
  await userEvent.click(link);
  expect(onClick).toHaveBeenCalledTimes(1);
  expect(link.classList.contains('my-link')).toBe(true);
  rerender(
    <HeaderMenuLink href='/page' target='_blank' showArrowInMobile={false}>
      Page
    </HeaderMenuLink>,
  );
  expect(getLinks(container)).toEqual([['Page', '/page', '_blank']]);
  expect(container.querySelectorAll('svg')).toHaveLength(0);
});

test('align puts the menu in the center or at the end', () => {
  const { rerender } = render(<HeaderMenuUnit>Menu</HeaderMenuUnit>);
  const menu = screen.getByText('Menu');
  expect(menu.classList.contains('md:justify-center')).toBe(true);
  rerender(<HeaderMenuUnit align='end'>Menu</HeaderMenuUnit>);
  expect(menu.classList.contains('md:justify-end')).toBe(true);
  expect(menu.classList.contains('md:justify-center')).toBe(false);
  expect(menu.hasAttribute('align')).toBe(false);
});

const parts: [string, ElementType, string][] = [
  ['Header', Header, 'HEADER'],
  ['HeaderMainNavUnit', HeaderMainNavUnit, 'DIV'],
  ['HeaderMenuUnit', HeaderMenuUnit, 'DIV'],
  ['HeaderActions', HeaderActions, 'DIV'],
];

test.each(parts)('%s: className and other props go to its element', (_name, Part, tag) => {
  render(
    <Part className='my-part' data-test='yes'>
      Text
    </Part>,
  );
  const element = screen.getByText('Text');
  expect(element.tagName).toBe(tag);
  expect(element.classList.contains('my-part')).toBe(true);
  expect(element.dataset.test).toBe('yes');
});
