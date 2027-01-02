# An app in another website, or with only one page

For an app that other websites show inside their own page, such as a data explorer, and for a site with only one page. Both have no router.

## Folders

The same as in [code-style.md](code-style.md), with `sections/` instead of `routes/`. Each main part of the app has its own folder in `sections/`, and `components/` is only for what more than one part uses:

```
src/
  App.tsx                   such as the tabs that change the part
  sections/
    Provinces/
      index.tsx             loads the data
      GraphEl.tsx           shows it
    Departments/
      index.tsx
      GraphEl.tsx
  components/
    DataList.tsx            used by more than one part
```

For a part that people choose, use `SegmentedControl` or `Tabs`.

## Only for an app in another website

- Leave out the `Header`, `Footer`, `PageHeader`, `Breadcrumb` and `H1`: the other website has them. Start with the content, such as a `VisualizationWidget`, without a `PageSection` around it, because the other website sets the space.
- Make it work in both ways. The `README.md` of a new project has the code for each:

  | Way | What the app needs |
  | --- | --- |
  | `iframe` | `main.tsx` sends its height to the other website. `create-app` adds this: keep it |
  | Script and `div` | All content is in `<div className='undp-container'>`, and the PostCSS script in `vite.config.ts` keeps the styles in there |

- With a script and `div`, everything outside `.undp-container` has no styles. By default, modals, tooltips and menus are added at the end of the page, so set `isInPortal={false}` on every component that has this prop. `Popover` and the date pickers don't have it, and lose their styles there: use a `Modal` or `Tooltip` with the prop instead of a `Popover`, and a `DropdownSelect` for a year or month. In an `iframe`, all of them work.
- If the other website shows parts of the app in different places, give each part its own `div` with an `id`, and start them all with one function in `main.tsx`. A part without its `div` on the page is left out:

  ```tsx
  function mount(id: string, Component: FC) {
    const element = document.getElementById(id);
    if (!element) return;
    createRoot(element).render(
      <StrictMode>
        <Component />
      </StrictMode>,
    );
  }

  mount('provinces-map', ProvincesMap);
  mount('provinces-ranking', ProvincesRanking);
  ```

- With a script and `div`, the app shares the address of the page with the other website. Only add, change or remove the parameters of the app itself, by name, and leave all others.
- Load files with a full address, such as `DATA_URL`. An address such as `/data/file.json` looks for the file on the other website.
- Check both ways before you are done: open the app in an `iframe`, and with the script in an HTML page that has styles of its own.
