---
name: undp-design-system
description: Build or change web pages with the UNDP design system for React (@undp/design-system-react). Use for any UNDP website, microsite, page, dashboard, data explorer or form, for turning a Figma design into UNDP code, and for any change in a project that has @undp/design-system-react or @undp/data-viz in its package.json.
---

# UNDP design system

Build UNDP pages from the components of `@undp/design-system-react` and the charts of `@undp/data-viz`. A good page looks like UNDP because it uses the components **as they are**: styled through their props, not through custom classes.

## How to work

For a small change in an existing page, such as a text, a colour or one component, do only what was asked, with steps 1, 3 and 5. The check is then shorter: only the page that changed, at 375 and 1300 pixels, with axe once at each width, and by hand only the part that changed. If the rest of the page breaks a rule of this skill, leave it and say so in one line.

1. **See what is there.** Read `package.json` for the version of the library, and one or two existing pages. If there is no project yet, follow [new-project.md](references/new-project.md). Before you change existing code, read [coding-guidelines.md](references/coding-guidelines.md).
   Done when you know the version, and how this project names, imports and routes its pages.
2. **Plan the page.** Decide what people need to do on it and in which order, and make each part a `PageSection`. Read [choosing.md](references/choosing.md) to choose the components. For a page with charts or a map, also read [dashboards.md](references/dashboards.md). For a Figma design, also read [figma.md](references/figma.md). For an app that another website shows in its page, or a site with only one page, also read [embedded.md](references/embedded.md).
   Done when every part of the page has a component.
3. **Look up every component you will use** in its type file (see below).
   Done when each prop you write is one you have read, not one you remember.
4. **Build it.** Before you create a file or name a type, read [code-style.md](references/code-style.md). Start from the closest example, and add, remove or reorder sections for the content. The examples show how components work together. They are not templates: a form, an article or a search page can look different, with the same rules.

   | Page | Example |
   | --- | --- |
   | Home | [home.tsx](examples/home.tsx) |
   | Country, project or other detail page | [detail.tsx](examples/detail.tsx) |
   | Dashboard with a free layout | [dashboard.tsx](examples/dashboard.tsx) |
   | The same data in different views | [dashboard-widget.tsx](examples/dashboard-widget.tsx) |
   | Resources or other list with filters | [resources.tsx](examples/resources.tsx) |
   | About or other text page | [about.tsx](examples/about.tsx) |
   | Contact or other page with a form | [contact.tsx](examples/contact.tsx) |
   | Breadcrumb for all of them | [page-breadcrumb.tsx](examples/page-breadcrumb.tsx) |

   Use the defaults of this skill for details, and list them at the end instead of asking. Ask first only if the answer changes what you build, such as which page the user means or where the data comes from.
5. **Check it** with "Check the result" below.
   Done when every point there passes, or you have said which one you couldn't check.

## Look up a component

The installed package describes itself. Every component has a type file with what it is for, when to use another one, and what each prop does:

```
node_modules/@undp/design-system-react/dist/<Name>.d.ts
node_modules/@undp/data-viz/dist/<Name>.d.ts
```

Read up to the line `export { }`. The file name is the import path. If the package is not installed, install it or run `npm pack` in a temporary folder. Examples of each component are at https://react.design.undp.org/.

**Which version?** The examples are for version 4.0.1 or higher. Version 4.0.0 has other names for some props, such as `border` for `hasBorder` and `inPortal` for `isInPortal`: update it to 4.0.1, and rename them with the [changelog](https://github.com/undp/undp-ui-library/blob/main/CHANGELOG.md). If a project uses version 3, stay on it unless the user asks for an upgrade, and follow the types of the installed version. Some names differ there: `Card` has a `variant` for with or without an image, `borderWeight` was `variant`, `DropdownSelect` needs `isMulti={false}` for the right type in `onChange`, and in `VisualizationWidgetHeader` `onValueChange` was `onChange`.

## Rules

What the user asks for goes before these rules. An app in another website has no header, footer or page title: see [embedded.md](references/embedded.md). What a design shows goes before them too, except for padding, cards and colours: see [figma.md](references/figma.md).

**Imports**
- Import from the path of the component: `import { Button } from '@undp/design-system-react/Button';`.

**Props before classes**
- Style a component with its props, and leave out `className`, `classNames` and `style` wherever you can. Look in the type file for a prop first, then for another component that fits better, such as `Spacer` for space.
- Classes are fine for what no prop can do: the place and width of a component, such as `max-w-3xl`, `w-full sm:w-72` or `h-full`, and the classes that this skill or its examples give. Name any other class on a component in your list of choices, with the reason.

**`asChild`**
- `asChild` gives the look and behaviour of a component to the one element inside it, and adds no element of its own. Put exactly one element directly inside.
- Use it with a link when the component goes to a page or file: `Button`, a `Card` or `StatCard` that is one link, `DropdownMenuItem`, `NavigationMenuLink`, `HoverCardTrigger`, `Marker` and `AttachmentTrigger`.
- Use it with a `Button` in `DropdownMenuTrigger`, `PopoverTrigger`, `TooltipTrigger`, `DrawerTrigger` and `DrawerClose`. Without it, they are buttons without style.
- Leave it out for an action, such as `<Button onClick={…}>`, and for a card with no link or more than one.
- Never put a link or button in another link or button. In a card that is a link, "Read more" is a `<Button asChild>` with a `span`.

**Sections**
- Every part of a page is a `PageSection` with its own padding, unchanged.
- To show where a new part starts, change `backgroundColor` between `background` and `surface`.
- Keep long text easy to read with `max-w-3xl` on the text itself, so that it still starts at the same left edge as the other sections.
- Inside a section, make space with `Spacer`, the `gap` of a `Grid` and `marginBottom`.
- Put `<Spacer size='2xl' />` between a title or intro text and the `Grid` with cards, row of filters, chart or `VisualizationWidget` after it. The space under a heading is made for text, and is too small there.

**Top of the page**
- Home and detail pages start with a `PageHeader`.
- On the home page it has a photo behind the text. `className='bg-surface-2xl bg-blend-multiply'` darkens the photo, so that white text is easy to read on any photo: see [home.tsx](examples/home.tsx). The photo comes from the user. Until you have it, use `backgroundColor='secondary'` without those classes, and say at the end that the photo is missing.
- The page title is `<H1 size='sm'>`, one on each page. Its letters are wide: a word of 10 letters or more, such as "Development", is cut off in a `PageHeader` on a phone. Choose shorter words there.
- Every page except home has a `Breadcrumb`.
- Every page has its own title in the browser tab, such as "Countries | Access to energy", and every site has a page for addresses that don't exist: see [new-project.md](references/new-project.md).

**Banner**
- A short text right after the `PageHeader` is always a `Banner`, such as an introduction to the site. Short means a title of at most 5 words and at most two paragraphs. Every `Banner` stays within that: a longer text is a `PageSection`.
- One `Banner` on each page. Add another only if the page really needs it, and give the reason in your list of choices.
- For a coloured `Banner`, use `backgroundColor='secondary'` if the primary colour of the site is a shade of red, which is the default of the library. Otherwise, use `primary`.
- If it touches a `PageHeader` or section of the same colour, use `surface`, so that people see where it starts.
- Its sides have less space than a `PageSection`. Use the classes in [home.tsx](examples/home.tsx), so that both start at the same left edge.

**Footer**
- Every site ends with a `Footer` that has the `FooterCopyrightUnit`: the line with the copyright and the terms of use.
- Other links in it come from the user. Leave them out until you have them.

**Cards**
- Use the cards of the library unchanged, for everything that looks like a card. If the user insists on another look, add a few small classes with `className`.
- Look of a `Card`, by the background of its section:

  | Section | Card |
  | --- | --- |
  | White (`background`) | Grey without a line: `backgroundColor='surface' hasBorder={false}` |
  | White, for stories, news, blog posts or cards with an image | White with the line at the top: the defaults |
  | Grey (`surface`) | White with the line at the top: the defaults |

  All cards in one `Grid` have the same look.
- What the card links to decides how it is built:

  | The card goes to | Build it like this |
  | --- | --- |
  | One page | The whole card is the link: `<Card asChild>` with the link in it, around all parts of the card. It has "Read more", "Learn more" or the text of the user in the `CardFooter`. That text is a `<Button asChild>` with a `span` in it, because a button in a link is not valid HTML. See [home.tsx](examples/home.tsx) |
  | More than one link or action | `hasHoverColor={false}` on the card, and a `<Button asChild>` with a real link for each |
  | Nothing | `hasHoverColor={false}`, and no button |

- A button in a card is `variant='link'` to go to a page, or `variant='text'` for an action such as "Show on map". Both have `padding='none'`, so that they line up with the text.
- A publication with a cover is a `ResourceCard`. Without a cover, it is a `Card` without a `CardImage`.
- The whole `ResourceCard` is already a link. If it also shows a link text, that is "Download" with the download icon, in a `span`:

  ```tsx
  <ResourceCardFooter className='px-6 pb-6'>
    <Button asChild variant='link' padding='none' endIcon='download'>
      <span>Download</span>
    </Button>
  </ResourceCardFooter>
  ```

- `StatCard` is grey, so put it in a white section.
- A `StatCard` only shows a number: it is not a link, and has no link or button in it, unless the user asks for one. Then use `<StatCard asChild>` with the link in it, for all cards in the `Grid`, and say in the description where it goes. Keep its default `hoverColor`.

**Buttons**
- At most one primary button in each section, for the most important action. The rest are `variant='outline'` or `variant='link'`.
- For a link to another page, use `<Button asChild>` with a real link.
- A button with only an icon is `variant='icon'` in its default colour, `surface-md`, with an `aria-label` that says what it does.

**Forms and filters**
- In dashboards and filters, use the light look: `borderWeight='light'` on fields, and `variant='light'` on `SegmentedControl`.
- In forms, use the normal look, or the light one if the normal one draws too much attention on that page. All fields of one form have the same look.
- Every field has a `Label` with `htmlFor`, also if it has a placeholder.
- Build a form that people send like [contact.tsx](examples/contact.tsx). Its button needs `type='submit'`, or nothing happens. Each error is under its field and says how to fix it, and the first field with an error gets the focus. If sending fails, the text that people wrote stays.
- Where a form sends its data comes from the user. Until you know it, say at the end that the form doesn't send anything yet. Only show "Thank you" after the server has answered.

**Responsive**
- Set the columns of a `Grid` for each screen size, starting from `base: 1`: cards `{ base: 1, md: 2, lg: 3 }`, publications `{ base: 1, sm: 2, lg: 3, xl: 4 }`, key numbers `{ base: 1, sm: 2, '2xl': 4 }`.
- The numbers in a `StatCard` are wide. Four columns only fit from `2xl`, and only for numbers of up to 5 characters, such as `2,450`. For longer numbers, use at most three columns, or write them shorter, such as `1.2M`.
- In a flex row, add `flex-wrap`, and give fields a width such as `w-full sm:w-72`.

**Text**
- Set the size, weight and space of `H1` to `H6` and `P` with their props.
- Choose a heading for its level, not for its size. `CardTitle` is not a heading: put an `h2` or `h3` in it.

**Colours**
- Use design system colours: the props first, then classes such as `bg-surface` or `text-content-secondary`.
- If the user wants another colour, warn once that it is not part of the design system. If they keep it, add it once in the `customColors` of `ConfigProvider`.

**Charts**
- Every chart and map comes from `@undp/data-viz`.

**LazyMount**
- Render everything directly. Use `LazyMount` only for a component that is heavy, such as a map with a lot of data or a long page full of charts, **and** low on the page, **and** where you can say what the page gains. Measure it if you can.
- Give it a height and a `placeholder` of the same height, or the page jumps.

**Loading, errors and no results**
- While data loads, show a `Spinner` with a text for screen readers, or a `Skeleton`. If it fails, show an `ErrorState` that says what went wrong.
- If a search or filter finds nothing, say so where the results would be, with a button that clears the filters: see [resources.tsx](examples/resources.tsx). A chart without data gets a text in its place, and not empty axes.

**Content**
- Missing text: write a short draft, and call it a draft in your answer.
- Missing numbers, quotes, names, sources and covers: use a clear placeholder such as `[00]` or `[Name of the source, year]`. Real people read UNDP pages as facts, so an invented number is worse than a gap.
- Sites are in English, unless the user asks for more languages. Then set `lang` on the `<html>` element to the language that people see.
- For Arabic or another right-to-left language, put `isRtl` on the `ConfigProvider`. In your own classes, use `ms-`, `me-`, `ps-`, `pe-`, `text-start` and `text-end`, and not left and right, so that they turn around too. Look at the pages in that language as well when you check the screen sizes.

## Check the result

Run or open each of these:

- [ ] The type check, the linter and the build pass
- [ ] **Screen sizes:** open every page that you built or changed in a browser at 320, 375, 800, 1300 and 1600 pixels wide. Save a screenshot of the full page at each width, with a name such as `home-375.png`, and look at it. The page doesn't scroll sideways, no text runs out of its box, no column is very narrow or very wide, and the menu, filters and buttons work. Look first at long words, and at large numbers in cards just after the number of columns goes up
- [ ] **WCAG 2.2 AA, automatic:** run axe-core on the same pages at 375 and 1300 pixels, with the tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa` and `wcag22aa`. Run it again with each menu, modal and drawer open. It finds no violations, and you looked at each result that it calls `incomplete`, such as text over an image
- [ ] **WCAG 2.2 AA, by hand**, because axe can't see these: everything works with only the keyboard, in a logical order and with a visible focus. Every field, chart and button with only an icon has a name that makes sense. Headings go down one level at a time. Nothing is shown with colour alone
- [ ] Every map and chart shows its data, not only its title and legend
- [ ] Every form: send it empty, with a mistake, with a server that fails, and correctly. Every search and filter: also look at it with no results

If the project has no browser tests, run these from a temporary folder with Playwright and `axe-core`, and leave the `package.json` of the project as it is. Fix what you find and check again. If the cause is in the library, report it instead.

Then go through "Rules" and [code-style.md](references/code-style.md) one heading at a time, and compare each rule with your code. Name each rule that you didn't follow, with the reason. The ones that slip most often: more than one primary button in a section, changed padding on a `PageSection`, a class where a prop exists, a card built from `div`s, a missing `Spacer` above cards or filters, and cards that don't stand out from their section.

## When you are done

Keep it short:

1. What you built, and where
2. **Choices you can change:** the ones that you made yourself, each with the alternative. Always name the breadcrumb, the look of the fields, the layout of a dashboard and any `LazyMount` with its reason. For example: "Breadcrumb on the page: I can remove it", "Free layout: I can use a VisualizationWidget"
3. **Screen sizes:** the pages and widths that you tested, what you fixed, and what is still wrong. Share the screenshots of every page at every width, taken after your last change: show them in the answer if you can, or else give the full path of each. Keep them out of the files that get committed
4. **WCAG 2.2 AA:** the result of axe and of the check by hand, what you fixed, and each problem that is left with its place and criterion, such as "1.4.3 Contrast". Say "no problems found" and not "compliant": only a full audit can say that
5. What is a draft or a placeholder
6. What you couldn't check. A check that you didn't run is never a pass
