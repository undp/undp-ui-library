import type { Meta, StoryObj } from '@storybook/react-vite';
import type React from 'react';

import { LanguageSwitcher } from '@/index';

type PagePropsAndCustomArgs = React.ComponentProps<typeof LanguageSwitcher>;

const meta: Meta<PagePropsAndCustomArgs> = {
  title: 'Components/Language Select',
  component: LanguageSwitcher,
  tags: ['autodocs'],
  args: {
    options: [
      {
        label: 'English',
        id: 'en',
      },
      {
        label: 'Français',
        id: 'fr',
      },
      {
        label: 'Español',
        id: 'es',
      },
    ],
    defaultValue: 'en',
  },
  render: ({ ...args }, { globals: { theme, direction, language } }) => {
    return (
      <div
        dir={direction}
        className={`p-4 ${theme} ${language} ${
          theme === 'dark' ? 'bg-surface-2xl' : 'bg-primary-white'
        }`}
      >
        <LanguageSwitcher
          {...args}
          onValueChange={(d) => {
            // biome-ignore lint/suspicious/noConsole: This is to test in storybook
            console.log('Change:', d);
          }}
        />
      </div>
    );
  },
};

export default meta;

type Story = StoryObj<typeof LanguageSwitcher>;

export const Default: Story = {
  // The trigger has no accessible name.
  parameters: { a11y: { test: 'todo' } },
};
