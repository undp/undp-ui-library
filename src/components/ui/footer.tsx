import type React from 'react';
import { cn } from '@/lib/utils';
import { H5, P } from './typography';

/**
 * The dark block at the bottom of a site, with the UNDP logo, links and the copyright.
 *
 * Put a `FooterContent` in it, with a `FooterLogoUnit`, a `FooterMainNavUnit` and a `FooterCopyrightUnit`. Use one for each page, as the last part. Its text is light, so links in it need the class `text-content-reverse`.
 */
function Footer({ className, children, ...props }: React.HTMLAttributes<HTMLElement>) {
  return (
    <footer
      {...props}
      className={cn(
        'h-auto w-full bg-footer-background px-3 pt-14 pb-12 text-content-reverse',
        className,
      )}
    >
      {children}
    </footer>
  );
}

/** Holds the parts of the footer, and keeps them in the middle of the page. Without it, they take the full width. To change the width on larger screens, use a class such as `sm:w-full`. */
function FooterContent({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('mx-auto h-auto w-full sm:w-[83.333%]', className)} {...props}>
      {children}
    </div>
  );
}

/** The UNDP logo and name, with a line under it. Its children are at the end of the row, such as a `FooterSocialMediaIconUnit`. */
function FooterLogoUnit({
  className,
  link,
  children,
  locale = 'en',
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  /**
   * Page that the logo links to. It opens in a new tab.
   * @default https://www.undp.org/
   */
  link?: string;
  /** Language of the logo and the name. Use the same one for the `FooterCopyrightUnit`. */
  locale?: 'en' | 'fr' | 'es';
}) {
  return (
    <div
      {...props}
      className={cn(
        'mb-8 flex flex-wrap items-center justify-between gap-x-4 gap-y-6 border-b border-b-background px-3 pt-0 pb-12',
        className,
      )}
    >
      <div className='m-0 flex items-center gap-4'>
        <a href={link || 'https://www.undp.org/'} target='_blank' rel='noreferrer'>
          <img
            alt='undp logo'
            src={`https://cdn.jsdelivr.net/npm/@undp/design-system-assets/images/${locale === 'es' || locale === 'fr' ? 'pnud' : 'undp'}-logo-white.svg`}
            className='w-15'
          />
        </a>
        <H5 className='text-content-reverse' marginBottom='none'>
          {locale === 'es'
            ? 'Programa de las Naciones Unidas'
            : locale === 'fr'
              ? 'Programme des Nations Unies'
              : 'United Nations'}
          <br />
          {locale === 'es'
            ? 'para el Desarrollo'
            : locale === 'fr'
              ? 'pour le développement'
              : 'Development Programme'}
        </H5>
      </div>
      <div>{children}</div>
    </div>
  );
}

/** Space for the links of the site. It has no layout of its own. */
function FooterMainNavUnit({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div {...props} className={className}>
      {children}
    </div>
  );
}

/** The copyright and a link to the terms of use of UNDP. Its children come before that link, such as a link to your privacy page. */
function FooterCopyrightUnit({
  className,
  children,
  locale = 'en',
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  /** Language of the copyright and the terms of use link. Use the same one for the `FooterLogoUnit`. */
  locale?: 'en' | 'fr' | 'es';
}) {
  return (
    <div
      {...props}
      className={cn('mt-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-6', className)}
    >
      <P className='m-0 px-0 py-0 text-content-reverse text-sm md:m-0 md:text-base lg:text-base'>
        {locale === 'es'
          ? '© Programa de las Naciones Unidas para el Desarrollo'
          : locale === 'fr'
            ? '© Programme des Nations Unies pour le développement'
            : '© United Nations Development Programme'}
      </P>
      <div className='flex flex-wrap gap-x-4 gap-y-6'>
        {children}
        <a
          href='https://www.undp.org/copyright-terms-use'
          target='_blank'
          rel='noopener noreferrer'
          className='text-content-reverse text-sm opacity-100 hover:opacity-70 md:text-base'
        >
          {locale === 'es'
            ? 'Términos de uso'
            : locale === 'fr'
              ? "Conditions d'utilisation"
              : 'Terms of use'}
        </a>
      </div>
    </div>
  );
}

/** A row of icons that link to social media. Each link opens in a new tab. */
function FooterSocialMediaIconUnit({
  socialMediaLinks,
  areIconsWhite = true,
}: {
  /** The icons to show. Without a `link`, an icon links to the UNDP account. */
  socialMediaLinks: {
    socialMedia: 'twitter-x' | 'linkedin' | 'instagram' | 'youtube' | 'threads' | 'facebook';
    link?: string;
  }[];
  /** White icons for the dark footer. Use `false` on a light background. */
  areIconsWhite?: boolean;
}) {
  const DEFAULT_SOCIAL_MEDIA_LINKS = {
    facebook: 'https://www.facebook.com/UNDP',
    'twitter-x': 'https://x.com/UNDP',
    instagram: 'https://www.instagram.com/undp/',
    youtube: 'https://www.youtube.com/user/UNDP',
    linkedin: 'https://www.linkedin.com/company/undp',
    threads: 'https://www.threads.com/@undp',
  };
  return (
    <div className='flex flex-wrap items-center gap-x-6 gap-y-4'>
      {socialMediaLinks.map((socialMediaLink) => (
        <a
          key={socialMediaLink.socialMedia}
          href={socialMediaLink.link || DEFAULT_SOCIAL_MEDIA_LINKS[socialMediaLink.socialMedia]}
          target='_blank'
          rel='noopener noreferrer'
        >
          <img
            alt={`${socialMediaLink.socialMedia} logo`}
            src={`https://cdn.jsdelivr.net/npm/@undp/design-system-assets/images/${socialMediaLink.socialMedia}${areIconsWhite ? '-white' : ''}.svg`}
            className='h-5 w-5'
          />
        </a>
      ))}
    </div>
  );
}

export {
  Footer,
  FooterContent,
  FooterCopyrightUnit,
  FooterLogoUnit,
  FooterMainNavUnit,
  FooterSocialMediaIconUnit,
};
