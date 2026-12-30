import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { fn } from 'storybook/test';
import { LanguageSwitcher, P } from '@/index';

const OPTIONS = [
  { id: 'en', label: 'English' },
  { id: 'fr', label: 'Français' },
  { id: 'es', label: 'Español' },
];

const TEXTS: Record<string, string> = {
  en: 'United Nations Development Programme',
  fr: 'Programme des Nations Unies pour le développement',
  es: 'Programa de las Naciones Unidas para el Desarrollo',
};

const meta = {
  title: 'Components/Language Select',
  component: LanguageSwitcher,
  tags: ['autodocs'],
  args: { options: OPTIONS, defaultValue: 'en', onValueChange: fn() },
} satisfies Meta<typeof LanguageSwitcher>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use `value` with `onValueChange` to change the text of the page. Set `lang` on the text, so that screen readers say it right. */
export const ChangesThePage: Story = {
  render: function Render() {
    const [language, setLanguage] = useState('en');
    return (
      <div className='flex flex-col items-start gap-4'>
        <LanguageSwitcher
          options={OPTIONS}
          defaultValue='en'
          value={language}
          onValueChange={setLanguage}
        />
        <P marginBottom='none' lang={language}>
          {TEXTS[language]}
        </P>
      </div>
    );
  },
};
