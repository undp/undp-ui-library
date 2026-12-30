---
name: undp-design-system
description: Build or change web pages with the UNDP design system for React (@undp/design-system-react). Use for any UNDP website, microsite, page, dashboard, data explorer or form in React, for turning a Figma design into UNDP code, and for changes in a project that has @undp/design-system-react or @undp/data-viz in its package.json.
---

# UNDP design system

Build UNDP pages from the components of `@undp/design-system-react` and the charts of `@undp/data-viz`. A good page looks like UNDP because it uses the components as they are, not because of custom styling.

## How to work

1. **See what is there.** Read `package.json` for the version of the library, and look at one or two existing pages. No project yet: read [references/new-project.md](references/new-project.md).
2. **Choose the components** with [references/choosing.md](references/choosing.md).
3. **Look up each component before you use it.** Never write props from memory (see below).
4. **Look at the examples** in `examples/`. They show how the components work together. They are not templates, and not the only pages you can build:

   | Page | Example |
   | --- | --- |
   | Home | [home.tsx](examples/home.tsx) |
   | Country, project or other detail page | [detail.tsx](examples/detail.tsx) |
   | Dashboard with a free layout | [dashboard.tsx](examples/dashboard.tsx) |
   | The same data in different views | [dashboard-widget.tsx](examples/dashboard-widget.tsx) |
   | Resources or other list with filters | [resources.tsx](examples/resources.tsx) |
   | About or other text page | [about.tsx](examples/about.tsx) |
   | Breadcrumb for all of them | [page-breadcrumb.tsx](examples/page-breadcrumb.tsx) |

   If one fits, start from it, and add, remove or reorder sections for the content. If none fits, such as for a form, an article, an event or a search page, don't force the page into one. Decide what people need to do on the page and in which order, make a `PageSection` for each part, and choose the components with `choosing.md`. The rules below are the same for every page.

   For a dashboard, also read [references/dashboards.md](references/dashboards.md). For a Figma design, also read [references/figma.md](references/figma.md).
5. **Build first, then list your choices.** Don't stop to ask about details. Use the defaults of this skill, and end with the list in "When you are done".
6. **Check the result** with the checklist at the end.

For a small change in an existing page, only do what was asked. Don't restyle the rest. If the rest breaks a rule of this skill, say so in one line.

## Look up a component

The installed package describes itself. Every component has a type file with what it is for, when to use another one, and what each prop does:

```
node_modules/@undp/design-system-react/dist/<Name>.d.ts
node_modules/@undp/data-viz/dist/<Name>.d.ts
```

Read up to the line `export { }`. What comes after it is not useful. The file name is the import path. If the package is not installed, install it or run `npm pack` in a temporary folder. Examples of each component are at https://react.design.undp.org/.

**Version 3 or 4?** The examples are for version 4. If a project uses version 3, stay on it: don't upgrade unless the user asks. Follow the types of the installed version, because some names differ. For example, `Card` has a `variant` for with or without an image there, `borderWeight` was `variant`, `DropdownSelect` needs `isMulti={false}` for the right type in `onChange`, and in `VisualizationWidgetHeader` `onValueChange` was `onChange`.

## Rules

**Imports**
- Import from the path of the component: `import { Button } from '@undp/design-system-react/Button';`. Not from the package root.

**Sections**
- Every part of a page is a `PageSection`. Never change its padding, unless the user asks for it.
- To show where a new part starts, change `backgroundColor` between `background` and `surface`. Don't use lines or extra space for that.
- Keep long text easy to read with `max-w-3xl` on the text itself, so that it still starts at the same left edge as the other sections.
- Use `Spacer`, the `gap` of a `Grid` and `marginBottom` for space inside a section.
- Always put `<Spacer size='2xl' />` between a title or intro text and what comes after it, if that is a `Grid` with cards, a row of filters, a chart or a `VisualizationWidget`. The space under a heading is made for text, and is too small there.

**Top of the page**
- Home and detail pages start with a `PageHeader`. Only build a custom one if a design shows it.
- The page title is always `<H1 size='sm'>`, and there is one on each page.
- Every page except home has a `Breadcrumb`. Name it in your list of choices, so that the user can remove it.

**Footer**
- Every site ends with a `Footer`, and it always has the `FooterCopyrightUnit`: the line with the copyright and the terms of use. Only leave it out or change it if the user asks for it.
- Don't put placeholder text in it. Add other links only if the user gives them.

**Cards**
- Use the cards of the library, without changes. Don't build your own card from `div`s.
- Only if the user insists on another look: add a few small classes with `className`, and nothing more.
- Look of a `Card`, by the background of its section:

  | Section | Card |
  | --- | --- |
  | White (`background`) | Grey without a line: `backgroundColor='surface' border={false}` |
  | White, for stories, news, blog posts or cards with an image | White with the line at the top: the defaults |
  | Grey (`surface`) | White with the line at the top: the defaults |

  All cards in one `Grid` have the same look.
- If a card goes to one page, the whole card is the link. Put the link around the `Card`, and show "Read more", "Learn more" or the text of the user in the `CardFooter`. Leave that text out only if the user asks for it. Use a `span`, because a button in a link is not valid HTML:

  ```tsx
  <Link to='/about' className='block'>
    <Card className='h-full'>
      <CardHeader>…</CardHeader>
      <CardFooter>
        <Button asChild variant='link' padding='none'>
          <span>Read more</span>
        </Button>
      </CardFooter>
    </Card>
  </Link>
  ```

- If a card has more than one link or button, the card itself is not a link: use `<Button asChild>` with a real link for each, and `hoverColor={false}` on the card.
- A button in a card is always `variant='link'` or `variant='text'`, with `padding='none'` so that it lines up with the text: `link` to go to a page, `text` for an action such as "Show on map". Never `primary`, `outline` or `icon`, unless the user or a design asks for it.
- If a card goes nowhere, use `hoverColor={false}` and no button.
- Publications with a cover are a `ResourceCard`. Without a cover, use a `Card` without a `CardImage`, and don't make up a cover.
- If a `ResourceCard` has a link or button, it says "Download" and has `endIcon='download'`, unless the user or a design asks for something else. The whole `ResourceCard` is already a link, so use a `span` here too:

  ```tsx
  <ResourceCard href={url}>
    <ResourceCardImage imageSrc={cover} />
    <ResourceCardContent>…</ResourceCardContent>
    <ResourceCardFooter className='px-6 pb-6'>
      <Button asChild variant='link' padding='none' endIcon='download'>
        <span>Download</span>
      </Button>
    </ResourceCardFooter>
  </ResourceCard>
  ```

- `StatCard` is grey, so put it in a white section.

**Buttons**
- At most one primary button in each section, for the most important action. Use `variant='outline'` or `variant='link'` for the rest. In a card, only use `link` or `text`: see "Cards".
- For a link to another page, use `<Button asChild>` with a real link.

**Forms and filters**
- In dashboards and filters, use the light look: `borderWeight='light'` on fields, and `variant='light'` on `SegmentedControl`.
- In forms, use the normal look. If it draws too much attention on that page, use the light one. Never mix both in one form.
- Name the look in your list of choices, so that the user can change it.
- Every field has a `Label` with `htmlFor`. A placeholder is not a label.

**Responsive**
- Set the columns of a `Grid` for each screen size, starting from `base: 1`: `noOfCol={{ base: 1, md: 2, xl: 4 }}`. Never use the same number everywhere.
- Good starting points: cards `{ base: 1, md: 2, lg: 3 }`, publications `{ base: 1, sm: 2, lg: 3, xl: 4 }`, key numbers `{ base: 1, sm: 2, '2xl': 4 }`. The numbers in a `StatCard` are wide: four columns only fit from `2xl`, and only for numbers of up to 5 characters, such as `2,450`. For longer numbers, use at most three columns, or write them shorter, such as `1.2M`.
- In a flex row, add `flex-wrap`, and give fields a width such as `w-full sm:w-72`.

**Text**
- Use the props of `H1` to `H6` and `P` for size, weight and space. Don't change them with classes, unless a design shows it.
- Choose a heading for its level, not for its size. `CardTitle` is not a heading: put an `h2` or `h3` in it.

**Colours**
- Only use design system colours: the props first, then classes such as `bg-surface` or `text-content-secondary`. No hex values, and no `gray-200` and similar.
- Other colours only when the user asks for them, or keeps them after your warning. Then add them once in the `customColors` of `ConfigProvider`.

**Charts**
- Always `@undp/data-viz`. No other chart library, and no charts drawn by hand.

**LazyMount**
- Don't use it, unless it makes the page load significantly faster. Not using it is the default, also for charts.
- Only use it if all of these are true: the component is heavy, such as a map with a lot of data or a long page full of charts, it is low on the page, and you can say what the page gains. If you can measure it, measure the page with and without it.
- Never at the top of a page, and never for text, images, cards, tables or a few simple charts.
- Give it a height and a `placeholder` of the same height, or the page jumps. Name it in your list of choices, with the reason.

**Loading and errors**
- While data loads, show a `Spinner` with a text for screen readers, or a `Skeleton`. If it fails, show an `ErrorState` that says what went wrong.

**Content**
- Missing text: write a short draft, and call it a draft in your answer.
- Missing numbers, quotes, names and sources: use a clear placeholder such as `[00]` or `[Name of the source, year]`. Never invent them. Real people read UNDP pages as facts.
- Sites are in English, unless the user asks for more languages.

## Coding guidelines (Karpathy)

For all code that you write or change. From the [Karpathy guidelines](https://github.com/multica-ai/andrej-karpathy-skills/blob/main/skills/karpathy-guidelines/SKILL.md) (MIT), based on [Andrej Karpathy's observations](https://x.com/karpathy/status/2015883857489522876) on the mistakes of AI tools in code.

They are careful rather than fast. For very small tasks, use your judgment.

**If they don't agree with the rest of this skill, the rest of this skill counts.** So don't stop to ask about details such as the look or the layout: use the defaults, and name them in your list of choices. Only ask first if the answer changes what you build, such as which page the user means or where the data comes from.

### 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:
- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them - don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

### 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

### 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:
- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it - don't delete it.

When your changes create orphans:
- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

The test: Every changed line should trace directly to the user's request.

### 4. Goal-Driven Execution

**Define success criteria. Loop until verified.**

Transform tasks into verifiable goals:
- "Add validation" → "Write tests for invalid inputs, then make them pass"
- "Fix the bug" → "Write a test that reproduces it, then make it pass"
- "Refactor X" → "Ensure tests pass before and after"

For multi-step tasks, state a brief plan:
```
1. [Step] → verify: [check]
2. [Step] → verify: [check]
3. [Step] → verify: [check]
```

Strong success criteria let you loop independently. Weak criteria ("make it work") require constant clarification.

## Checklist

- [ ] The type check, the linter and the build pass
- [ ] Looked at in a browser at about 375, 800, 1300 and 1600 pixels wide: no text runs out of its box, no column is very narrow or very wide. Long words and large numbers in cards are the most common problem, just after the number of columns goes up
- [ ] One `H1`, and at most one primary button in each section
- [ ] Every button in a card is `link` or `text`, unless the user or a design asked for another one
- [ ] A link or button in a `ResourceCard` says "Download" and has the download icon, unless the user or a design asked for something else
- [ ] The footer has the copyright and the terms of use
- [ ] No padding on `PageSection`, no hex colours, no own cards, no real button in a link
- [ ] A `Spacer` between each title and the cards, filters or charts under it, and cards that stand out from their section
- [ ] Everything works with the keyboard, and every field and chart has a name

If you can't run something, say so. Don't say that you checked it.

## When you are done

Keep it short:

1. What you built, and where
2. **Choices you can change:** the ones that you made yourself, each with the alternative. For example: "Breadcrumb on the page: I can remove it", "Light fields: I can make them bold", "Free layout: I can use a VisualizationWidget"
3. What is a draft or a placeholder
4. What you couldn't check
