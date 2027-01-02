# UNDP design system for react ![npm](https://img.shields.io/npm/v/@undp/design-system-react)

## Getting Started

[UNDP design system for react](https://react.design.undp.org/) is the implementation of [UNDP design system](https://design.undp.org/) in React. Before you start, we recommend that you learn React, and install Node.js 18 or higher.

We also assume that you have intermediate knowledge of HTML, CSS, JavaScript or TypeScript, and React.

**Note: your project needs React 19.2.3 or higher.**

- [Documentation of every component](https://react.design.undp.org/)
- [Package on npm](https://www.npmjs.com/package/@undp/design-system-react)
- [What changed in version 4](https://github.com/undp/undp-ui-library/blob/main/CHANGELOG.md), and how to update your project

### Installation

**Using npm**

```bash
npm i @undp/design-system-react
```

**Using yarn**

```bash
yarn add @undp/design-system-react
```

### Import the styles

The components have no styles without this CSS. Import it once in your project, and choose the way that fits:

**Without Tailwind CSS**

```ts
import '@undp/design-system-react/style.css';
```

**With Tailwind CSS v4**

Put this in your main CSS file, and don't import `style.css`:

```css
@import 'tailwindcss';
@import '@undp/design-system-react/tailwind.css';
```

You can then also use the colours and sizes of the design system in your own classes, such as `bg-primary`.

### Import the components

Import what you need:

```tsx
import { Checkbox } from '@undp/design-system-react';
```

You can also import from the file of one component:

```tsx
import { Checkbox } from '@undp/design-system-react/Checkbox';
```

## Fonts

The library doesn't include font files. Until you load them, the browser uses its default sans-serif font. The CSS expects these font families:

| Font family | Used for |
| --- | --- |
| `ProximaNova` | Body text |
| `SohneBreit` | Headings |

Load them with `@font-face` in your own CSS, using font files that your project is licensed to use. The `font-family` name must match exactly:

```css
@font-face {
  font-family: 'ProximaNova';
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url('./fonts/your-font-file.woff2') format('woff2');
}
```

Add one `@font-face` for each weight and style you use, for example 400, 600 and 700.

To use other fonts, load them and pass their names to `ConfigProvider`:

```tsx
<ConfigProvider config={{ fonts: { body: 'Inter', heading: 'Inter' } }}>
  <App />
</ConfigProvider>
```

<details>
<summary>Font classes for other languages</summary>

If your project imports `@undp/design-system-react/tailwind.css`, there are also font classes for other languages. Each one needs its own font family:

| Class | Font family |
| --- | --- |
| `font-sans-ar` | `Noto Sans Arabic` |
| `font-sans-az`, `font-sans-ne` | `Noto Sans` |
| `font-sans-bn` | `UN Bangla` |
| `font-sans-he` | `Noto Sans Hebrew` |
| `font-sans-hi` | `Noto Sans Devanagari` |
| `font-sans-ja` | `Noto Sans JP` |
| `font-sans-ka` | `Noto Sans Georgian` |
| `font-sans-km` | `Noto Sans Khmer` |
| `font-sans-ko` | `Noto Sans KR` |
| `font-sans-my` | `Noto Sans Myanmar` |
| `font-sans-zh` | `Noto Sans SC` |

</details>

## Themes and right-to-left

Wrap your app in one `ConfigProvider` to change colours, fonts and sizes. Anything you leave out keeps its default:

```tsx
import { ConfigProvider } from '@undp/design-system-react';
 
<ConfigProvider config={{ primary: { base: '#006eb5', hover: '#1f5a95' } }}>
  <App />
</ConfigProvider>
```

To change the theme while the app is running, pass a new object. Changing the existing one has no effect.

For languages such as Arabic, add `isRtl`. It changes the direction of the whole page, including open menus:

```tsx
<ConfigProvider isRtl>
  <App />
</ConfigProvider>
```

## Server rendering

### Next.js

Import `style.css` once, in `app/layout.tsx`:

```tsx
import '@undp/design-system-react/style.css';
 
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en'>
      <body>{children}</body>
    </html>
  );
}
```

Add `'use client'` at the top of every file that imports components from this library:

```tsx
'use client';
 
import { DatePicker } from '@undp/design-system-react';
 
export function Filters() {
  return <DatePicker />;
}
```

You can then use that file in any page, including server pages:

```tsx
import { Filters } from './filters';
 
export default function Page() {
  return <Filters />;
}
```

Without `'use client'`, the build fails for most components with the error `createContext is not a function`.

### TanStack Start

Load `style.css` in `src/routes/__root.tsx`. You don't need `'use client'`.

```tsx
/// <reference types="vite/client" />
import { createRootRoute, HeadContent, Outlet, Scripts } from '@tanstack/react-router';
import styleCss from '@undp/design-system-react/style.css?url';
 
export const Route = createRootRoute({
  head: () => ({
    links: [{ rel: 'stylesheet', href: styleCss }],
  }),
  component: () => (
    <html lang='en'>
      <head>
        <HeadContent />
      </head>
      <body>
        <Outlet />
        <Scripts />
      </body>
    </html>
  ),
});
```

## Use with AI

The plugin teaches an AI tool to build UNDP pages with this library. It helps the AI to choose the right components, follow the rules for pages, cards, forms and charts, and read the real props instead of guessing them. It also has example pages, and works with Figma designs.

It is one skill, `undp-design-system`, in the open [Agent Skills](https://agentskills.io) format, so it also works in tools other than Claude.

The skill is not part of the npm package. You install it separately, from GitHub.

### Claude Code

Run this in a Claude Code session:

```
/plugin marketplace add undp/undp-ui-library
/plugin install undp@undp-ui-library
/reload-plugins
```

To get the newest version later, run `/plugin marketplace update undp-ui-library`.

### Codex, Cursor, GitHub Copilot, Gemini CLI and others

Run this in the folder of your project. It uses the [skills](https://github.com/vercel-labs/skills) command line tool:

```bash
npx skills add undp/undp-ui-library
```

It asks which AI tools you use, and adds the skill to your project. Commit the new files, and everyone in your team has it. You can also name the tool in the command:

- **Codex:** `npx skills add undp/undp-ui-library -a codex`
- **Cursor:** `npx skills add undp/undp-ui-library -a cursor`
- **GitHub Copilot:** `npx skills add undp/undp-ui-library -a github-copilot`
- **Gemini CLI:** `npx skills add undp/undp-ui-library -a gemini-cli`

To get the newest version later, run `npx skills update`.

### An AI tool without skills

Copy the folder [`plugins/undp/skills/undp-design-system`](https://github.com/undp/undp-ui-library/tree/main/plugins/undp/skills/undp-design-system) to your project. Then ask the AI to read its `SKILL.md` before it starts.

### Use it

Ask for what you need. The AI uses the skill when your request is about a UNDP page:

```text
Build a page with our publications, with a search field and a filter for the country.
```

If it doesn't, name the skill:

- **Claude Code:** start your message with `/undp:undp-design-system`.
- **Other tools:** write "Use the undp-design-system skill" in your message.

At the end, the AI lists the choices it made, and which texts and numbers are only placeholders. Check these before you publish the page.

## TypeScript

The library has its own type definitions, so you don't need to install any.

## Dependencies

This library is built with:

- [React](https://react.dev/) (peer dependency)
- [Tailwind CSS](https://tailwindcss.com/) for the styles
- [shadcn/ui](https://ui.shadcn.com/) as the starting point of many components
- [Radix UI](https://www.radix-ui.com/) for accessible menus, dialogs and form fields
- [React DayPicker](https://daypicker.dev/) for the calendar and the date pickers
- [React Select](https://react-select.com/) for DropdownSelect
- [Embla Carousel](https://www.embla-carousel.com/) for the carousels
- [rc-slider](https://github.com/react-component/slider) for SliderUI
- [Vaul](https://vaul.emilkowal.ski/) for Drawer

npm installs all of them with the library, except React and Tailwind CSS.

## Work on the library

You need Node.js 22.12 or higher.

```bash
npm install
npm run storybook
```

Storybook shows every component at `http://localhost:6006`.

| Command | What it does |
| --- | --- |
| `npm test` | Runs the unit tests |
| `npm run test:a11y` | Checks the accessibility of every story. It needs Chrome on your computer. |
| `npm run lint` | Checks the code style, and fixes what it can |
| `npm run check` | Runs all the checks: code style, CSS classes, unit tests and accessibility. It also needs Chrome. |
| `npm run build` | Runs the unit tests, and then builds the library in `dist` |

Run `npm run check` before you open a pull request.

## Maintainers

This library is maintained by the UNDP Data team.

## Contact

* **Bugs and feature requests:** please [open an issue](https://github.com/undp/undp-ui-library/issues). This is the fastest way to reach us, and it lets others find the answer too.
* **Questions about using the library:** check the [documentation](https://react.design.undp.org) first, then open an issue.

## Licence

This library has the [MIT licence](https://github.com/undp/undp-ui-library/blob/main/LICENSE).
