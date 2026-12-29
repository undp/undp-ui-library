import type React from 'react';

interface UNDPLogoProps extends Omit<React.ComponentProps<'img'>, 'src' | 'width'> {
  variant?: 'blue' | 'white';
  width?: number;
  locale?: 'en' | 'fr' | 'es';
}

function UNDPLogo({ variant = 'blue', width = 60, locale = 'en', ...props }: UNDPLogoProps) {
  return (
    <img
      alt='UNDP Logo'
      {...props}
      width={`${width}px`}
      src={`https://cdn.jsdelivr.net/npm/@undp/design-system-assets/images/${locale === 'es' || locale === 'fr' ? 'pnud' : 'undp'}-logo-${variant}.svg`}
    />
  );
}
UNDPLogo.displayName = 'UNDPLogo';

export { UNDPLogo };
