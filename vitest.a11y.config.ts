import path from 'node:path';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { playwright } from '@vitest/browser-playwright';
import { defineConfig } from 'vitest/config';

// Renders every story in Chrome and runs the axe checks of the a11y addon on it.
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    storybookTest({ configDir: path.join(import.meta.dirname, '.storybook') }),
  ],
  resolve: { alias: { '@': path.resolve(import.meta.dirname, './src') } },
  test: {
    browser: {
      enabled: true,
      headless: true,
      // Uses the installed Chrome, so there is no browser to download.
      provider: playwright({ launchOptions: { channel: 'chrome' } }),
      instances: [{ browser: 'chromium' }],
    },
  },
});
