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

test('only FooterContent limits the width, and className can change it', () => {
  const { rerender } = render(
    <Footer>
      <FooterContent>Content</FooterContent>
    </Footer>,
  );
  const content = screen.getByText('Content');
  expect(content.parentElement).toBe(screen.getByRole('contentinfo'));
  expect(content.classList.contains('sm:w-[83.333%]')).toBe(true);
  rerender(
    <Footer>
      <FooterContent className='sm:w-full'>Content</FooterContent>
    </Footer>,
  );
  expect(content.classList.contains('sm:w-full')).toBe(true);
  expect(content.classList.contains('sm:w-[83.333%]')).toBe(false);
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

test.each([
  [undefined, 'United Nations Development Programme', 'Terms of use'],
  ['en', 'United Nations Development Programme', 'Terms of use'],
  ['fr', 'Programme des Nations Unies pour le développement', "Conditions d'utilisation"],
  ['es', 'Programa de las Naciones Unidas para el Desarrollo', 'Términos de uso'],
] as const)('locale %s translates the name, the copyright and the terms of use', (locale, name, terms) => {
  const { container } = render(
    <>
      <FooterLogoUnit locale={locale} />
      <FooterCopyrightUnit locale={locale} />
    </>,
  );
  expect(screen.getByRole('heading').innerHTML.replace('<br>', ' ')).toBe(name);
  expect(screen.getByText(`© ${name}`)).toBeTruthy();
  expect(getLink(terms).href).toBe('https://www.undp.org/copyright-terms-use');
  expect(container.lastElementChild?.hasAttribute('locale')).toBe(false);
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
