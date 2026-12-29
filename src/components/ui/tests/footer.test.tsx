import { render, screen, within } from '@testing-library/react';
import type { ElementType } from 'react';
import { expect, test } from 'vitest';
import {
  Footer,
  FooterContent,
  FooterCopyrightUnit,
  FooterLogoUnit,
  FooterMainNavUnit,
  FooterSocialMediaIconUnit,
} from '../footer';

const getLink = (name: string) => screen.getByRole<HTMLAnchorElement>('link', { name });

test('is the footer of the page, and gets className and other props', () => {
  render(
    <Footer className='my-footer' aria-label='UNDP'>
      Content
    </Footer>,
  );
  const footer = screen.getByRole('contentinfo', { name: 'UNDP' });
  expect(footer.classList.contains('my-footer')).toBe(true);
  expect(footer.contains(screen.getByText('Content'))).toBe(true);
});

test.each([
  [undefined, 'undp-logo-white.svg'],
  ['en', 'undp-logo-white.svg'],
  ['fr', 'pnud-logo-white.svg'],
  ['es', 'pnud-logo-white.svg'],
] as const)('locale %s shows the logo %s', (locale, file) => {
  const { container } = render(<FooterLogoUnit locale={locale} />);
  expect(screen.getByRole('img').getAttribute('src')?.endsWith(`/${file}`)).toBe(true);
  expect(container.firstElementChild?.hasAttribute('locale')).toBe(false);
});

test('the logo links to undp.org, unless there is a link', () => {
  const { container, rerender } = render(<FooterLogoUnit>Side</FooterLogoUnit>);
  expect(screen.getByRole<HTMLAnchorElement>('link').href).toBe('https://www.undp.org/');
  rerender(<FooterLogoUnit link='https://www.undp.org/kenya'>Side</FooterLogoUnit>);
  expect(screen.getByRole<HTMLAnchorElement>('link').href).toBe('https://www.undp.org/kenya');
  expect(container.firstElementChild?.hasAttribute('link')).toBe(false);
  expect(screen.getByText('Side')).toBeTruthy();
});

test('shows the copyright, its children and the terms of use', () => {
  render(
    <FooterCopyrightUnit>
      <a href='/privacy'>Privacy</a>
    </FooterCopyrightUnit>,
  );
  expect(screen.getByText('© United Nations Development Programme')).toBeTruthy();
  expect(screen.getAllByRole('link').map((link) => link.textContent)).toEqual([
    'Privacy',
    'Terms of use',
  ]);
  expect(getLink('Terms of use').href).toBe('https://www.undp.org/copyright-terms-use');
});

test('social media links go to UNDP unless there is a link, and open safely', () => {
  const socialMediaLinks = [
    { socialMedia: 'linkedin' },
    { socialMedia: 'youtube', link: 'https://www.youtube.com/kenya' },
  ] as const;
  const { rerender } = render(
    <FooterSocialMediaIconUnit socialMediaLinks={[...socialMediaLinks]} />,
  );
  expect(getLink('linkedin logo').href).toBe('https://www.linkedin.com/company/undp');
  expect(getLink('youtube logo').href).toBe('https://www.youtube.com/kenya');
  expect(getLink('youtube logo').target).toBe('_blank');
  expect(getLink('youtube logo').rel).toContain('noopener');
  const icon = within(getLink('linkedin logo')).getByRole('img');
  expect(icon.getAttribute('src')?.endsWith('/linkedin-white.svg')).toBe(true);
  rerender(
    <FooterSocialMediaIconUnit socialMediaLinks={[...socialMediaLinks]} areIconsWhite={false} />,
  );
  expect(icon.getAttribute('src')?.endsWith('/linkedin.svg')).toBe(true);
});

const parts: [string, ElementType][] = [
  ['FooterContent', FooterContent],
  ['FooterLogoUnit', FooterLogoUnit],
  ['FooterMainNavUnit', FooterMainNavUnit],
  ['FooterCopyrightUnit', FooterCopyrightUnit],
];

test.each(parts)('%s: className and other props go to its wrapper', (_name, Part) => {
  const { container } = render(
    <Part className='my-part' data-test='yes'>
      Text
    </Part>,
  );
  const wrapper = container.firstElementChild as HTMLElement;
  expect(wrapper.classList.contains('my-part')).toBe(true);
  expect(wrapper.dataset.test).toBe('yes');
  expect(wrapper.contains(screen.getByText('Text'))).toBe(true);
});
