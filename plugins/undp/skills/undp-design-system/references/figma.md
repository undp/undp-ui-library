# From a Figma design

1. **Name each part of the design** as a component of the design system, before you write code. Use [choosing.md](choosing.md).
2. **Build it with those components and their props.** Don't copy the pixels, positions or CSS that Figma gives. A few pixels of difference is fine if the component is right.
3. **What the design shows goes before the defaults of this skill**, such as a custom top of the page or another text size. The exceptions are padding, cards and colours: see below.

## What is different from the design system

- **Colours:** use the closest design system colour first. Then list every other colour of the design with that alternative, and warn that it is not part of the design system:

  | In the design | Used now |
  | --- | --- |
  | `#1E5FBF`, background of the header | `secondary` |

  Only if the user still wants the original, add it to `customColors` in `ConfigProvider`, and use it from there:

  ```tsx
  <ConfigProvider config={{ customColors: { 'theme-health': '#e8843a' } }}>
  ```

- **Section padding:** keep the padding of `PageSection`, and name the difference.
- **Cards:** use the closest card of the library unchanged, and name the difference. Add small classes only if the user insists.

## What a design often doesn't show

Add these, and name them in your list of choices: the page on a phone, loading, errors, no results, long titles, and the focus and hover states. The components already have focus and hover.
