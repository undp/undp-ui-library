# UNDP design system for react ![npm](https://img.shields.io/npm/v/@undp/design-system-react)

## Getting Started

[UNDP design system for react](https://react.design.undp.org/) is the implementation of [UNDP design system](https://design.undp.org/) in React. Before starting, it is recommended to learn React first, and correctly install and configure Node.js v18 or above.

We also assumes that you have intermediate knowledge about HTML, CSS, and JavaScript/TypeScript, and React.

**Note: The library uses react v19.2**

Detailed documentation can be found [here](https://react.design.undp.org/)

NPM Package can be found [here](https://www.npmjs.com/package/@undp/design-system-react)

### Installation

**Using npm**

```bash
npm i @undp/design-system-react
```

**Using yarn**

```bash
yarn add @undp/design-system-react
```

### Import

It is recommended to import what you need and the use it. For example, import the `Checkbox` like this:

```ts
import { Checkbox } from '@undp/design-system-react'
```

It is also recommended to import the css because some setting expect the CSS to be imported to look good. You can import the css file like this:

```ts
import '@undp/design-system-react/style.css';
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

For languages such as Arabic, add `rtl`. It changes the direction of the whole page, including open menus:

```tsx
<ConfigProvider rtl>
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

### TypeScript

UNDP visualization library provides a built-in ts definition, you don't need to install any type definitions.

### Dependencies

This component library is built using:

- ShadCN UI — A beautifully designed component collection built with accessibility and composability in mind.
- Tailwind CSS — A utility-first CSS framework for rapidly building custom user interfaces.
- rc-slider — For slider component.
- react-select — For multi-select component.
- React (of course!) (Peer dependency)

### Maintainers

This library is maintained by the UNDP Data team.

### Contact

* **Bugs and feature requests:** please [open an issue](https://github.com/undp/undp-ui-library/issues). This is the fastest way to reach us, and it lets others find the answer too.
* **Questions about using the library:** check the [documentation](https://react.design.undp.org) first, then open an issue.