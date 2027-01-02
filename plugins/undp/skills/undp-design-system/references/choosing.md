# Which component

The name is also the import path, unless the table says something else. Read its type file before you use it.

## Page

| Need | Use | Not |
| --- | --- | --- |
| Bar at the top with logo and menu | `Header` | |
| Large title at the top of a page | `PageHeader` | `Banner` |
| Path to the page | `Breadcrumb` | |
| One part of a page | `PageSection` | a `div` or `section` with padding |
| A short text right after the `PageHeader`, or one message that must stand out | `Banner`, one on each page. Read its rules in `SKILL.md` first | `PageHeader` |
| Any other coloured band between sections | `PageSection` with a dark `backgroundColor`, so that its text starts at the same left edge | `Banner` |
| A box with a background, inside a section | `Container` | |
| Columns | `Grid` | your own CSS grid |
| Space between blocks | `Spacer` | empty elements, margins |
| A line between blocks | `Separator` | |
| Links to the pages of one section | `Sidebar` | `Header` |
| Block at the bottom of the site | `Footer` | |

## Items and numbers

| Need | Use |
| --- | --- |
| A project, story or page in a list | `Card` in a `Grid`. The look depends on the section: see the rules for cards in `SKILL.md` |
| A publication with a cover | `ResourceCard` in a `Grid` |
| A publication without a cover | `Card` without a `CardImage` |
| One item with an image behind the text | `FeaturedCard` |
| One item over the full page width | `PageWideCard` |
| Important numbers between other content | `StatCard` in a `Grid` |
| Up to four numbers in a dark band | `StatsPanel` |
| A few highlights with a text next to them | `FeatureShowcase` |
| A row of cards to move sideways | `Carousel`. Prefer a `Grid`, because people then see everything |
| A list of titles that open | `Accordion` |
| The same kind of content in tabs | `Tabs` |
| Rows and columns of data | `Table` |
| A short label such as a status | `Badge` |

## Let people choose

| Need | Use |
| --- | --- |
| One of 2 to 4 options, with a direct effect | `SegmentedControl` |
| One of a few options, in a form | `RadioGroup` |
| One option from a long list | `DropdownSelect` with `isSearchable` |
| Some options from a short list | `CheckboxGroup` |
| Some options from a long list | `DropdownSelect` with `isMulti` |
| Accept something, or one option in a form | `Checkbox` |
| Turn something on or off, with a direct effect | `Switch` |
| A number on a scale | `SliderUI` |
| Search or filter by text | `Search` |
| One line of text, or more | `Input`, `Textarea` |
| A field with an icon, unit or button in it | `InputGroup` |
| A day, a range, with or without times | `DatePicker`, `DateRangePicker`, `DateTimePicker`, `DateTimeRangePicker` |
| Files | `FileUpload` |
| The language of the site | `LanguageSwitcher` |

`DropdownSelect` gives and takes the whole option, such as `{ label, value }`. Use `inputId` for its `Label`.

## On top of the page

| Need | Use |
| --- | --- |
| Something people must finish or close first | `Modal` |
| Details from the side, such as a long text | `Drawer` |
| Something small next to what people clicked | `Popover` |
| A hint of a few words | `Tooltip` |
| More about a link, on hover | `HoverCard` |
| A menu with actions | `DropdownMenu` |
| A short message that something is done | `Toaster` and `ToasterHooks` |

## States and other

| Need | Use |
| --- | --- |
| Loading | `Spinner` or `Skeleton` |
| Content that could not load | `ErrorState` |
| A very heavy map or a long page full of charts, low on the page | `LazyMount`. Read its rule in `SKILL.md` first |
| Many results | `Pagination` |
| Steps of a process | `Stepper` |
| Text from a CMS or an AI in Markdown | `MarkdownRenderer` |
| A chat | `MessageScroller`, `Message`, `Bubble`, `Marker`, `Attachment` |
| Headings, text, links | `Typography` (`H1` to `H6`, `P`, `A`), `List` (`Ul`, `Ol`, `Li`) |
| The SDGs | `SDGIcons`, `SDGCardButton`, `SDGBorder` |
| Join class names | `cn` |

If nothing fits, build it from these parts and design system colours, and name it in your list of choices.
