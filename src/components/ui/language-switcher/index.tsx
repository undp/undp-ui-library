import {
  LanguageSelect,
  LanguageSelectContent,
  LanguageSelectItem,
  LanguageSelectTrigger,
  LanguageSelectValue,
} from './language-select';

/**
 * A menu where people choose the language of the site.
 *
 * To choose a language in a form, use `DropdownSelect`.
 *
 * It only tells you what people choose: change the text of the page in `onValueChange`. Use `value` if you keep the state yourself.
 */
function LanguageSwitcher(props: {
  /** The languages. The `id` is the value, such as `fr`. Write each `label` in its own language, such as "Français". */
  options: {
    label: string;
    id: string;
  }[];
  /** The `id` of the language at the start. It is always needed, but has no effect if you also use `value`. */
  defaultValue: string;
  /** The `id` of the chosen language. Use it with `onValueChange` if you keep the state yourself. */
  value?: string;
  /** Runs with the `id` of the language that people choose. */
  onValueChange?: (_d: string) => void;
  /**
   * Adds the list at the end of the page. With `false`, it stays where you put it in the page.
   * @default true
   */
  inPortal?: boolean;
}) {
  const { options, value, onValueChange, defaultValue, inPortal = true } = props;
  return (
    <LanguageSelect onValueChange={onValueChange} value={value} defaultValue={defaultValue}>
      <LanguageSelectTrigger aria-label='Switch language'>
        <LanguageSelectValue />
      </LanguageSelectTrigger>
      <LanguageSelectContent inPortal={inPortal}>
        {options.map((d) => (
          <LanguageSelectItem key={d.id} value={d.id}>
            {d.label}
          </LanguageSelectItem>
        ))}
      </LanguageSelectContent>
    </LanguageSelect>
  );
}

export { LanguageSwitcher };
