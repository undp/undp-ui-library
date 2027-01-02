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
  onValueChange?: (language: string) => void;
  /**
   * Adds the list at the end of the page. With `false`, it stays where you put it in the page.
   * @default true
   */
  isInPortal?: boolean;
}) {
  const { options, value, onValueChange, defaultValue, isInPortal = true } = props;
  return (
    <LanguageSelect onValueChange={onValueChange} value={value} defaultValue={defaultValue}>
      <LanguageSelectTrigger aria-label='Switch language'>
        <LanguageSelectValue />
      </LanguageSelectTrigger>
      <LanguageSelectContent isInPortal={isInPortal}>
        {options.map((option) => (
          <LanguageSelectItem key={option.id} value={option.id}>
            {option.label}
          </LanguageSelectItem>
        ))}
      </LanguageSelectContent>
    </LanguageSelect>
  );
}

export { LanguageSwitcher };
