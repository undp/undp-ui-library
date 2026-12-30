# Start a new project

Default: Vite, React, TypeScript, TanStack Router, TanStack Query and Tailwind. Use something else only if the user asks.

## Create it

```bash
npx @undp/create-app my-project
```

It asks questions in the terminal, and has no options to answer them in the command. If you can't use the arrow keys in your terminal, ask the user to run it, with these answers:

| Question | Answer |
| --- | --- |
| Starter | Vite · Router |
| TanStack Query | Yes |
| Multi language support | No, unless the site needs more languages |
| Libraries | All three: `@undp/data-viz`, `lucide-react` and the peer dependencies |
| Azure Static Web App config | Yes if the site will run on Azure Static Web Apps. If you don't know, choose No and list it as a choice |

If it asks for the version of a package or anything else, use the default.

## Before you build pages

1. Remove the demo: the `query-demo` route, its files in `src/routes`, the counter store and the logos in `App.tsx`.
2. Fill in the names in `src/components/Header.tsx`, `src/components/Footer.tsx` and `src/utils/metaDataDefinition.ts`. `SITE_URL` there and in `vite.config.ts` must be a full address, such as `https://example.org`, or the build fails.
3. Run the type check and the build once, and fix what fails before you add pages. A new project can fail because of newer versions of TypeScript or Biome. Remove the setting that the error names, and don't downgrade other packages.

## Setup that must stay

`src/styles/style.css`, in this order:

```css
@import "tailwindcss";
@import "@undp/design-system-react/tailwind.css";
@import "@undp/data-viz/tailwind.css";
```

- Without Tailwind in the project, import `@undp/design-system-react/style.css` instead.
- The fonts are in `public/fonts` and `src/styles/fonts.css`. They need a licence, or a site on a UNDP subdomain. Tell people outside UNDP about this.
- `Header` and `Footer` are in the root route, not in each page.
- Replace the demo texts in the footer. This is the standard one:

  ```tsx
  <Footer>
    <FooterContent>
      <FooterLogoUnit />
      <FooterCopyrightUnit />
    </FooterContent>
  </Footer>
  ```

## Links

Links between pages go through the router, or the whole site loads again. For a component of the library that is a link itself:

```tsx
const RouterMenuLink = createLink(HeaderMenuLink);

<RouterMenuLink to='/about'>About</RouterMenuLink>
```
