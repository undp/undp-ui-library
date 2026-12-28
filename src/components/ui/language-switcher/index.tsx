import {
  LanguageSelect,
  LanguageSelectContent,
  LanguageSelectItem,
  LanguageSelectTrigger,
  LanguageSelectValue,
} from './language-select';

function LanguageSwitcher(props: {
  options: {
    label: string;
    id: string;
  }[];
  defaultValue: string;
  value?: string;
  onValueChange?: (_d: string) => void;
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
