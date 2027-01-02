import type React from 'react';

interface UNDPLogoPropsType extends Omit<React.ComponentProps<'img'>, 'src' | 'width'> {
  /** Colour of the logo. Use `white` on a dark background. */
  variant?: 'blue' | 'white';
  /** Width in pixels. The height follows. */
  width?: number;
  /** Language of the logo: `fr` and `es` show the PNUD logo. */
  locale?: 'en' | 'fr' | 'es';
}

/**
 * The UNDP logo.
 *
 * At the top of a site, use `HeaderLogoUnit`. At the bottom, use `FooterLogoUnit`.
 *
 * Its name for screen readers is "UNDP Logo". Use `alt` to change it, for example to say where a link around it goes. The image comes from the internet (jsDelivr).
 */
const UNDPLogo = ({ variant = 'blue', width = 60, locale = 'en', ...props }: UNDPLogoPropsType) => {
  return (
    <img
      alt='UNDP Logo'
      {...props}
      width={`${width}px`}
      src={`https://cdn.jsdelivr.net/npm/@undp/design-system-assets/images/${locale === 'es' || locale === 'fr' ? 'pnud' : 'undp'}-logo-${variant}.svg`}
    />
  );
};
UNDPLogo.displayName = 'UNDPLogo';

export { UNDPLogo };
