# Code style: folders, names, types and components

In a project that already has code, use the names and folders of that project, also where they differ from this page. This page is for new projects, and for what the project doesn't decide.

## Folders

```
src/
  components/               used on more than one page
    ResourceCard.tsx
  routes/
    About/
      about.route.tsx       the route
      about.lazy.tsx        the page
    Countries/
      countries.route.tsx
      countries.lazy.tsx
      components/           used only on this page
        CountryMap.tsx
  queries/                  loads data for more than one page
    useCountryData.ts
  locales/                  only with more than one language
    en/
      common.json           texts of the whole site
      provinces.json        texts of one topic
    es/
  stores/  integration/  utils/  styles/
  constants.ts
  types.ts
```

- Folders are lowercase, except the folder of a page or of a main part of an app, such as `About`.
- An app without a router has other folders: see [embedded.md](embedded.md).
- A file with a component has the name of the component: `CountryMap.tsx`. Other files are in `camelCase`. The files in `examples/` have short names of their own: rename them when you copy them. Write `.route.tsx`, without an `s`.
- Import files from the same folder or below it with `./`, and all others with `@/`, such as `@/components/ResourceCard`.
- Use exact capitals in names and imports: `Types.ts` and `types.ts` are the same file on Windows, but not on a Linux server.

## Names

| What | How | Example |
| --- | --- | --- |
| Variables, functions | `camelCase` | `latestYear` |
| Components | `PascalCase` | `CountryMap` |
| Types and interfaces | `PascalCase` with `Type` at the end | `CountryType` |
| Fixed lists and settings | `UPPER_CASE`, in `constants.ts` if more than one file uses them | `DEFENDER_COUNTRIES` |
| State | The setter repeats the whole name | `selectedTheme`, `setSelectedTheme` |
| True or false | Starts with `is`, `has` or `show` | `isError` |
| Hook that loads data | `use…Data` | `useCountryData` |
| Function that loads data | `get…` | `getCountryData` |
| Counts | `noOf…` | `noOfRespondents` |
| Component with a name that the library already uses | `El` at the end | `CardEl` |
| Item in `map`, `filter` and `find` | What it is | `country`. In the functions of a chart, `d` is fine |
| Fields from an API or a CSV file | The name from the source | `iso_code` |

Use one word for one thing in the whole project: `Resource` or `Report`, not both.

## Types

- Use `interface` wherever it can do the job, and extend it with `extends`. Use `type` only for what an `interface` can't do, such as a choice between fixed values: `type StatusType = 'pending' | 'approved'`. Use that instead of an `enum`.
- Every `interface` and `type` has a name that says what it holds, with `Type` at the end: `CountryType`, and `SurveyRowType` for a row of a table or data file. `Type` is enough, so leave out `Data` before it. The ending keeps a type apart from a component with the same name, and from types of the browser such as `Location`.
- Never use `any`. Use `as` only for data that you load, where TypeScript can't know the type: `(await response.json()) as CountryType`.
- Look at the real data before you write its type: open the file, call the API or read its documentation. Make a field optional if it is missing in some items. If you can't see the data, ask the user for an example. If its shape can change, load it as `unknown` and check it before you use it.
- Types that more than one file uses go in `types.ts`. Others stay in the file that uses them.

## Components

- Write a component as a `function` with a named export, also in an `index.tsx`. Only `App` has a default export. Its props are in place, unless another file uses them too: then they are an `interface` such as `CardPropsType`.

  ```tsx
  export function CountryMap({ country, isCompact = false }: { country: string; isCompact?: boolean }) {
  ```

- Write a short action directly in the JSX. A longer one is a function that starts with `handle`, such as `handleLogin`.
- Split a file when a part of it is used again, or when it gets longer than about 300 lines.
- Show something only in some cases with `&&` after a real true or false: `items.length > 0 && <List />`. With `items.length &&`, the page shows a "0".
- Write code without comments. If the user asks for them, only explain why, not what the code does.

## Data and state

- Code that loads data starts in the file of the page. If several files of that page use it, move it to its own file next to the page, such as `routes/Countries/useCountryData.ts`. If several pages use it, move it to `src/queries/`.
- The file that loads the data also shows the loading and error states. Then it passes the data as props to another component that shows it, such as `GraphEl`.
- Data files have their own public GitHub repo, so that people can update them without changing the app. Its address is `DATA_URL` in `constants.ts`. Until the user gives you that repo, keep the files in `public/data` and name it in your list of choices.
- Keep filters and other choices in `useState`, and in a store if several components need them. If people may want to share a link to what they see, ask the user if the filters should be in the URL.
- A store uses zustand. It has one hook for each value, and one for all its actions. A component then only updates when a value that it uses changes:

  ```ts
  interface ActionsType {
    setYear: (year: number) => void;
  }

  interface StoreType {
    year: number;
    actions: ActionsType;
  }

  const useStore = create<StoreType>((set) => ({
    year: 2024,
    actions: { setYear: (year) => set({ year }) },
  }));

  export const useYear = () => useStore((state) => state.year);
  export const useSettingsActions = () => useStore((state) => state.actions);
  ```

## Tests

Write tests for a website only if the user asks for them.
