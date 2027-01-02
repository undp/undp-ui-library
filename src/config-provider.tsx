import { Direction } from 'radix-ui';
import { type ReactNode, useEffect } from 'react';

type SemanticGroupType = {
  base?: string;
  hover?: string;
  light?: string;
};

type CustomColorType = Record<string, string>;

type SurfaceScaleType = {
  base?: string;
  hover?: string;
  hard?: string;
  hardHover?: string;
  '2xs'?: string;
  xs?: string;
  sm?: string;
  md?: string;
  lg?: string;
  xl?: string;
  '2xl'?: string;
  '3xl'?: string;
  '4xl'?: string;
};

type StrokeScaleType = {
  base?: string;
  hover?: string;
  '2xs'?: string;
  xs?: string;
  sm?: string;
  md?: string;
  lg?: string;
  xl?: string;
  '2xl'?: string;
  '3xl'?: string;
  '4xl'?: string;
};

type ContentScaleType = {
  primary?: string;
  secondary?: string;
  tertiary?: string;
  quaternary?: string;
  placeholder?: string;
  disabled?: string;
  reverse?: string;
};

type HeadingSizeScaleType = {
  base?: string;
  sm?: string;
  xs?: string;
};

type BlueScaleType = {
  100?: string;
  200?: string;
  300?: string;
  400?: string;
  500?: string;
  600?: string;
  700?: string;
};

type GrayScaleType = {
  100?: string;
  200?: string;
  300?: string;
  400?: string;
  500?: string;
  530?: string;
  560?: string;
  600?: string;
  650?: string;
  700?: string;
};

type AccentScaleType = {
  200?: string;
  400?: string;
  600?: string;
};

type FontSizeScaleType = {
  h1?: HeadingSizeScaleType;
  h2?: HeadingSizeScaleType;
  h3?: HeadingSizeScaleType;
  h4?: HeadingSizeScaleType;
  h5?: HeadingSizeScaleType;
  h6?: HeadingSizeScaleType;
  p?: HeadingSizeScaleType;
  '2xl'?: string;
  xl?: string;
  lg?: string;
  base?: string;
  sm?: string;
  xs?: string;
  '2xs'?: string;
};

type LineHeightScaleType = {
  h1?: string;
  h2?: string;
  h3?: string;
  h4?: string;
  h5?: string;
  h6?: string;
  p?: string;
  '2xl'?: string;
  xl?: string;
  lg?: string;
  base?: string;
  sm?: string;
  xs?: string;
};

type RoundedScaleType = {
  base?: string;
  sm?: string;
  md?: string;
  lg?: string;
  xl?: string;
  '2xl'?: string;
};

interface ConfigType {
  blue?: BlueScaleType;
  gray?: GrayScaleType;
  red?: AccentScaleType;
  orange?: AccentScaleType;
  yellow?: AccentScaleType;
  lime?: AccentScaleType;
  green?: AccentScaleType;
  teal?: AccentScaleType;
  azure?: AccentScaleType;
  violet?: AccentScaleType;
  pink?: AccentScaleType;

  foreground?: string;
  foregroundSoft?: string;
  background?: string;
  backgroundSoft?: string;
  ring?: string;
  cardHoverColor?: string;
  footerBackground?: string;

  categoricalMale?: string;
  categoricalFemale?: string;
  categoricalUrban?: string;
  categoricalRural?: string;
  categoricalChild?: string;
  categoricalAdolescent?: string;
  categoricalYoungAdult?: string;
  categoricalAdult?: string;
  categoricalOlderAdult?: string;

  error?: SemanticGroupType;
  warning?: SemanticGroupType;
  success?: SemanticGroupType;
  info?: SemanticGroupType;
  primary?: SemanticGroupType;
  secondary?: SemanticGroupType;
  tertiary?: SemanticGroupType;
  quaternary?: SemanticGroupType;

  content?: ContentScaleType;
  surface?: SurfaceScaleType;
  stroke?: StrokeScaleType;

  fonts?: {
    body?: string;
    heading?: string;
    sans?: string;
    mono?: string;
    serif?: string;
  };

  fontSize?: FontSizeScaleType;
  lineHeight?: LineHeightScaleType;

  rounded?: RoundedScaleType;

  disabledOpacityValue?: string;

  frostedBlur?: string;

  frostedOpacityValue?: string;

  hoverColorMixPercent?: string;

  lightenColorMixPercent?: string;

  customColors?: CustomColorType;
}

interface ConfigProviderPropsType {
  children: ReactNode;
  /** Your own colours, fonts and sizes. See the page "Theme configuration". It changes the whole page, not only what is inside. */
  config?: ConfigType;
  /** Turns the page around for a right-to-left language, such as Arabic. */
  isRtl?: boolean;
}

type ThemeVariablesType = Map<string, string>;

const setVar = (themeVariables: ThemeVariablesType, name: string, value?: string) => {
  if (value !== undefined) themeVariables.set(name, value);
};

const setSemanticGroup = (
  themeVariables: ThemeVariablesType,
  name: string,
  group?: SemanticGroupType,
) => {
  if (!group) return;
  setVar(themeVariables, `--${name}`, group.base);
  setVar(themeVariables, `--${name}-hover`, group.hover);
  setVar(themeVariables, `--${name}-light`, group.light);
};

const setAccentGroup = (
  themeVariables: ThemeVariablesType,
  name: string,
  group?: AccentScaleType,
) => {
  if (!group) return;
  setVar(themeVariables, `--${name}-200`, group['200']);
  setVar(themeVariables, `--${name}-400`, group['400']);
  setVar(themeVariables, `--${name}-600`, group['600']);
};

/** Changes the look of all the components, or turns the page around for a right-to-left language. Put it once around your app. */
export const ConfigProvider = ({ children, config, isRtl }: ConfigProviderPropsType) => {
  useEffect(() => {
    if (config) {
      const themeVariables: ThemeVariablesType = new Map();

      if (config.customColors) {
        Object.entries(config.customColors).forEach(([key, value]) => {
          setVar(themeVariables, `--${key}`, value);
        });
      }

      setVar(themeVariables, '--blue-100', config.blue?.['100']);
      setVar(themeVariables, '--blue-200', config.blue?.['200']);
      setVar(themeVariables, '--blue-300', config.blue?.['300']);
      setVar(themeVariables, '--blue-400', config.blue?.['400']);
      setVar(themeVariables, '--blue-500', config.blue?.['500']);
      setVar(themeVariables, '--blue-600', config.blue?.['600']);
      setVar(themeVariables, '--blue-700', config.blue?.['700']);

      setVar(themeVariables, '--gray-100', config.gray?.['100']);
      setVar(themeVariables, '--gray-200', config.gray?.['200']);
      setVar(themeVariables, '--gray-300', config.gray?.['300']);
      setVar(themeVariables, '--gray-400', config.gray?.['400']);
      setVar(themeVariables, '--gray-500', config.gray?.['500']);
      setVar(themeVariables, '--gray-530', config.gray?.['530']);
      setVar(themeVariables, '--gray-560', config.gray?.['560']);
      setVar(themeVariables, '--gray-600', config.gray?.['600']);
      setVar(themeVariables, '--gray-650', config.gray?.['650']);
      setVar(themeVariables, '--gray-700', config.gray?.['700']);

      setAccentGroup(themeVariables, 'yellow', config.yellow);
      setAccentGroup(themeVariables, 'red', config.red);
      setAccentGroup(themeVariables, 'green', config.green);
      setAccentGroup(themeVariables, 'azure', config.azure);
      setAccentGroup(themeVariables, 'orange', config.orange);
      setAccentGroup(themeVariables, 'lime', config.lime);
      setAccentGroup(themeVariables, 'teal', config.teal);
      setAccentGroup(themeVariables, 'violet', config.violet);
      setAccentGroup(themeVariables, 'pink', config.pink);

      setSemanticGroup(themeVariables, 'error', config.error);
      setSemanticGroup(themeVariables, 'warning', config.warning);
      setSemanticGroup(themeVariables, 'success', config.success);
      setSemanticGroup(themeVariables, 'info', config.info);
      setSemanticGroup(themeVariables, 'primary', config.primary);
      setSemanticGroup(themeVariables, 'secondary', config.secondary);
      setSemanticGroup(themeVariables, 'tertiary', config.tertiary);
      setSemanticGroup(themeVariables, 'quaternary', config.quaternary);

      setVar(themeVariables, '--content-primary', config.content?.primary);
      setVar(themeVariables, '--content-secondary', config.content?.secondary);
      setVar(themeVariables, '--content-tertiary', config.content?.tertiary);
      setVar(themeVariables, '--content-quaternary', config.content?.quaternary);
      setVar(themeVariables, '--content-placeholder', config.content?.placeholder);
      setVar(themeVariables, '--content-disabled', config.content?.disabled);
      setVar(themeVariables, '--content-reverse', config.content?.reverse);

      setVar(themeVariables, '--categorical-male', config.categoricalMale);
      setVar(themeVariables, '--categorical-female', config.categoricalFemale);
      setVar(themeVariables, '--categorical-urban', config.categoricalUrban);
      setVar(themeVariables, '--categorical-rural', config.categoricalRural);

      setVar(themeVariables, '--categorical-child', config.categoricalChild);
      setVar(themeVariables, '--categorical-adolescent', config.categoricalAdolescent);
      setVar(themeVariables, '--categorical-young-adult', config.categoricalYoungAdult);
      setVar(themeVariables, '--categorical-adult', config.categoricalAdult);
      setVar(themeVariables, '--categorical-older-adult', config.categoricalOlderAdult);

      setVar(themeVariables, '--surface', config.surface?.base);
      setVar(themeVariables, '--surface-hover', config.surface?.hover);
      setVar(themeVariables, '--surface-hard', config.surface?.hard);
      setVar(themeVariables, '--surface-hard-hover', config.surface?.hardHover);
      setVar(themeVariables, '--surface-2xs', config.surface?.['2xs']);
      setVar(themeVariables, '--surface-xs', config.surface?.xs);
      setVar(themeVariables, '--surface-sm', config.surface?.sm);
      setVar(themeVariables, '--surface-md', config.surface?.md);
      setVar(themeVariables, '--surface-lg', config.surface?.lg);
      setVar(themeVariables, '--surface-xl', config.surface?.xl);
      setVar(themeVariables, '--surface-2xl', config.surface?.['2xl']);
      setVar(themeVariables, '--surface-3xl', config.surface?.['3xl']);
      setVar(themeVariables, '--surface-4xl', config.surface?.['4xl']);

      setVar(themeVariables, '--stroke', config.stroke?.base);
      setVar(themeVariables, '--stroke-hover', config.stroke?.hover);
      setVar(themeVariables, '--stroke-2xs', config.stroke?.['2xs']);
      setVar(themeVariables, '--stroke-xs', config.stroke?.xs);
      setVar(themeVariables, '--stroke-sm', config.stroke?.sm);
      setVar(themeVariables, '--stroke-md', config.stroke?.md);
      setVar(themeVariables, '--stroke-lg', config.stroke?.lg);
      setVar(themeVariables, '--stroke-xl', config.stroke?.xl);
      setVar(themeVariables, '--stroke-2xl', config.stroke?.['2xl']);
      setVar(themeVariables, '--stroke-3xl', config.stroke?.['3xl']);
      setVar(themeVariables, '--stroke-4xl', config.stroke?.['4xl']);

      setVar(themeVariables, '--body-font', config.fonts?.body);
      setVar(themeVariables, '--sans-font', config.fonts?.sans);
      setVar(themeVariables, '--heading-font', config.fonts?.heading);
      setVar(themeVariables, '--mono-font', config.fonts?.mono);
      setVar(themeVariables, '--serif-font', config.fonts?.serif);

      setVar(themeVariables, '--foreground', config.foreground);
      setVar(themeVariables, '--foreground-soft', config.foregroundSoft);
      setVar(themeVariables, '--background', config.background);
      setVar(themeVariables, '--background-soft', config.backgroundSoft);
      setVar(themeVariables, '--ring', config.ring);
      setVar(themeVariables, '--card-hover-color', config.cardHoverColor);
      setVar(themeVariables, '--footer-background', config.footerBackground);

      setVar(themeVariables, '--disabled-opacity-value', config.disabledOpacityValue);

      (['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p'] as const).forEach((heading) => {
        const sizes = config.fontSize?.[heading];
        setVar(themeVariables, `--font-size-${heading}`, sizes?.base);
        setVar(themeVariables, `--font-size-${heading}-sm`, sizes?.sm);
        setVar(themeVariables, `--font-size-${heading}-xs`, sizes?.xs);
      });
      setVar(themeVariables, '--font-size-2xl', config.fontSize?.['2xl']);
      setVar(themeVariables, '--font-size-xl', config.fontSize?.xl);
      setVar(themeVariables, '--font-size-lg', config.fontSize?.lg);
      setVar(themeVariables, '--font-size-base', config.fontSize?.base);
      setVar(themeVariables, '--font-size-sm', config.fontSize?.sm);
      setVar(themeVariables, '--font-size-xs', config.fontSize?.xs);
      setVar(themeVariables, '--font-size-2xs', config.fontSize?.['2xs']);

      setVar(themeVariables, '--line-height-h1', config.lineHeight?.h1);
      setVar(themeVariables, '--line-height-h2', config.lineHeight?.h2);
      setVar(themeVariables, '--line-height-h3', config.lineHeight?.h3);
      setVar(themeVariables, '--line-height-h4', config.lineHeight?.h4);
      setVar(themeVariables, '--line-height-h5', config.lineHeight?.h5);
      setVar(themeVariables, '--line-height-h6', config.lineHeight?.h6);
      setVar(themeVariables, '--line-height-p', config.lineHeight?.p);
      setVar(themeVariables, '--line-height-2xl', config.lineHeight?.['2xl']);
      setVar(themeVariables, '--line-height-xl', config.lineHeight?.xl);
      setVar(themeVariables, '--line-height-lg', config.lineHeight?.lg);
      setVar(themeVariables, '--line-height-base', config.lineHeight?.base);
      setVar(themeVariables, '--line-height-sm', config.lineHeight?.sm);
      setVar(themeVariables, '--line-height-xs', config.lineHeight?.xs);

      setVar(themeVariables, '--rounded-base', config.rounded?.base);
      setVar(themeVariables, '--rounded-sm', config.rounded?.sm);
      setVar(themeVariables, '--rounded-md', config.rounded?.md);
      setVar(themeVariables, '--rounded-lg', config.rounded?.lg);
      setVar(themeVariables, '--rounded-xl', config.rounded?.xl);
      setVar(themeVariables, '--rounded-2xl', config.rounded?.['2xl']);

      setVar(themeVariables, '--frosted-blur', config.frostedBlur);
      setVar(themeVariables, '--frosted-opacity-value', config.frostedOpacityValue);

      setVar(themeVariables, '--hover-color-mix-percent', config.hoverColorMixPercent);
      setVar(themeVariables, '--lighten-color-mix-percent', config.lightenColorMixPercent);

      const { style } = document.documentElement;
      themeVariables.forEach((value, name) => {
        style.setProperty(name, value);
      });
      // Remove them when the config changes or on unmount, so the defaults in the CSS apply again.
      return () => {
        themeVariables.forEach((_, name) => {
          style.removeProperty(name);
        });
      };
    }
  }, [config]);

  useEffect(() => {
    if (!isRtl) return;
    const root = document.documentElement;
    const previousDir = root.dir;
    root.dir = 'rtl';
    return () => {
      root.dir = previousDir;
    };
  }, [isRtl]);

  return (
    <Direction.Provider dir={isRtl ? 'rtl' : 'ltr'}>
      <div dir={isRtl ? 'rtl' : undefined}>{children}</div>
    </Direction.Provider>
  );
};
