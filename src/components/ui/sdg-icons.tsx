import {
  SDG1,
  SDG2,
  SDG3,
  SDG4,
  SDG5,
  SDG6,
  SDG7,
  SDG8,
  SDG9,
  SDG10,
  SDG11,
  SDG12,
  SDG13,
  SDG14,
  SDG15,
  SDG16,
  SDG17,
} from '../icons/icons';

interface SDGIconsPropsType {
  /** Number of the goal. */
  sdg:
    | '1'
    | '2'
    | '3'
    | '4'
    | '5'
    | '6'
    | '7'
    | '8'
    | '9'
    | '10'
    | '11'
    | '12'
    | '13'
    | '14'
    | '15'
    | '16'
    | '17'
    | 1
    | 2
    | 3
    | 4
    | 5
    | 6
    | 7
    | 8
    | 9
    | 10
    | 11
    | 12
    | 13
    | 14
    | 15
    | 16
    | 17;
  /**
   * Width and height in pixels.
   * @default 161
   */
  size?: number;
  /** With `true`, the icon is white on the colour of the goal. With `false`, only the icon has that colour. */
  hasBackground: boolean;
}

/**
 * The official icon of one of the 17 Sustainable Development Goals (SDGs).
 *
 * For a bar with the colours of the goals, use `SDGBorder`.
 *
 * Its name for screen readers is only "SDG 1 icon", so write the name of the goal next to it.
 */
function SDGIcons(props: SDGIconsPropsType) {
  const { sdg, size, hasBackground } = props;
  switch (`${sdg}`) {
    case '1':
      return <SDG1 size={size} hasBackground={hasBackground} />;
    case '2':
      return <SDG2 size={size} hasBackground={hasBackground} />;
    case '3':
      return <SDG3 size={size} hasBackground={hasBackground} />;
    case '4':
      return <SDG4 size={size} hasBackground={hasBackground} />;
    case '5':
      return <SDG5 size={size} hasBackground={hasBackground} />;
    case '6':
      return <SDG6 size={size} hasBackground={hasBackground} />;
    case '7':
      return <SDG7 size={size} hasBackground={hasBackground} />;
    case '8':
      return <SDG8 size={size} hasBackground={hasBackground} />;
    case '9':
      return <SDG9 size={size} hasBackground={hasBackground} />;
    case '10':
      return <SDG10 size={size} hasBackground={hasBackground} />;
    case '11':
      return <SDG11 size={size} hasBackground={hasBackground} />;
    case '12':
      return <SDG12 size={size} hasBackground={hasBackground} />;
    case '13':
      return <SDG13 size={size} hasBackground={hasBackground} />;
    case '14':
      return <SDG14 size={size} hasBackground={hasBackground} />;
    case '15':
      return <SDG15 size={size} hasBackground={hasBackground} />;
    case '16':
      return <SDG16 size={size} hasBackground={hasBackground} />;
    case '17':
      return <SDG17 size={size} hasBackground={hasBackground} />;
    default:
      return <div />;
  }
}

export { SDGIcons };
