# Changelog

## 4.0.1

Some props and types have a new name again. Props that are true or false now start with `is`, `has` or `show`, and every type ends in `Type`. Each prop does the same as before.

The old names no longer work, and TypeScript reports them. In a project without TypeScript, search for them yourself, because an old name has no effect there.

Do you update from version 3? Follow [4.0.0](#400) too. Where both have a name for the same thing, use the one from 4.0.1.

### Renamed props

| Component | Before | Now |
| --- | --- | --- |
| ConfigProvider | `rtl` | `isRtl` |
| Card, PageWideCard, AvatarFallback | `border` | `hasBorder` |
| Card, CardImage, FeaturedCard, ResourceCardImage | `hoverColor` | `hasHoverColor` |
| PageHeader | `minHeight` | `hasMinHeight` |
| Modal, DrawerContent, DropdownMenuContent, TooltipContent, LanguageSwitcher | `inPortal` | `isInPortal` |
| DrawerHeader | `indented` | `isIndented` |
| DropdownMenuItem, DropdownMenuLabel, DropdownMenuSubTrigger | `inset` | `isInset` |
| NavigationMenu | `viewport` | `hasViewport` |
| DropdownSelect | `truncateLabel` | `isLabelTruncated` |
| DropdownSelect | `maxTagCount` | `maxNoOfTags` |
| Search | `searchOnlyOnClick` | `isSearchOnlyOnClick` |
| Pagination | `total` | `noOfItems` |
| VizCarousel | `slideNo` | `showSlideNo` |
| VisualizationWidgetBodySidebar | `enabled` and `defaultCollapsed` in `collapsible` | `isEnabled` and `isDefaultCollapsed` |
| SDGIcons | `background` | `hasBackground` |

`hoverColor` keeps its name on StatCard, StatCardValue and the other components where it takes the name of a colour.

### Renamed types

| Before | Now |
| --- | --- |
| `ButtonProps` | `ButtonPropsType` |
| `ButtonColor` | `ButtonColorType` |
| `CheckboxVariantProps` | `CheckboxVariantPropsType` |
| `MultiValueOption` | `MultiValueOptionType` |
| `SingleValueOption` | `SingleValueOptionType` |
| `OnChangeValue` | `OnChangeValueType` |
| `ToastActionElement` | `ToastActionElementType` |
| `ToastProps` | `ToastPropsType` |

### Cards as links

Card and StatCard have a new prop `asChild`. With a link inside, the whole card is that link. A link around the card still works. The documentation has a new page about `asChild`.

```tsx
<Card asChild>
  <a href='/countries'>…</a>
</Card>
```

`asChild` is no longer a prop of AccordionTrigger, NavigationMenuTrigger and DropdownMenuSubTrigger. It never worked there, because they add their own arrow.

### Headings

The number in StatCard, StatsPanel and Metric is now an `h3` and not an `h2`, so that the levels follow each other. It looks the same. If your own CSS or tests look for an `h2` there, change them.

## 4.0.0

Many props have a new name in this version, so that the same thing has the same name in every component. TypeScript reports most of them. **It can't find the changes under [Check these yourself](#check-these-yourself).**

### Renamed props

| Component | Before | Now |
| --- | --- | --- |
| Input, Textarea, InputGroup, DropdownSelect, Checkbox, CheckboxGroup, RadioGroup, date pickers | `variant` | `borderWeight` |
| Search | `inputVariant` | `borderWeight` |
| Input, Search, date pickers | `inputSize` | `size` |
| Switch | `size='small'`, `size='normal'` | `size='sm'`, `size='base'` |
| Avatar | `size='default'` | `size='base'` |
| P, H1 to H6 | `alignment='left'`, `alignment='right'` | `alignment='start'`, `alignment='end'` |
| Pagination, VisualizationWidgetHeader | `onChange` | `onValueChange` |
| FileUpload | `onFileChange` | `onValueChange` |
| HeaderLogoUnit | `logoLocale` | `locale` |
| SegmentedControl | `buttonStyle` | `styles` |
| `toast()` | `variant: 'destructive'` | `variant: 'error'` |

### Date pickers

| Component | Before | Now |
| --- | --- | --- |
| All date pickers | `disablePopover` | `disabled` |
| All date pickers | `disabled` (days that people can't pick) | `disabledDates` |
| DatePicker, DateTimePicker | `selected` | `value` |
| DatePicker, DateTimePicker | `onSelect` | `onValueChange`, which only gets the date |
| DatePicker, DateTimePicker | `placeHolder` | `placeholder` |
| All date pickers | `popOverTrigger`, `popOverContent` and `popOverTriggerIcon` in `classNames` | `popoverTrigger`, `popoverContent` and `popoverTriggerIcon` |

### Classes for one part

These props are now keys of `classNames`. For example, `titleClassName='my-title'` is now `classNames={{ title: 'my-title' }}`.

| Component | Before | Now in `classNames` |
| --- | --- | --- |
| CardImage, ResourceCardImage | `imageClassNames` | `image` |
| Checkbox, CheckboxGroupItem | `labelClassName`, `checkBoxClassName`, `checkIconClassName` | `label`, `checkbox`, `icon` |
| RadioGroupItem | `radioClassName`, `labelClassName` | `radio`, `label` |
| Modal | `titleClassName`, `descriptionClassName`, `footerClassName`, `overlayClassName`, `closeButtonClassName` | `title`, `description`, `footer`, `overlay`, `closeButton` |
| DrawerContent | `overlayClassName`, `closeButtonClassName` | `overlay`, `closeButton` |
| Search | `inputClassName`, `buttonClassName` | `input`, `button` |
| PageSection | `containerClassName` | `container` |
| SDGCardButton | `indexClassName`, `textClassName` | `index`, `text` |
| SDGBorder | `barClassName` | `bar` |
| SliderUI | `sliderClassName`, `trackClassName`, `railClassName`, `handleClassName` | `slider`, `track`, `rail`, `handle` |
| Stepper | `unfinishedStepsClassName`, `finishedStepsClassName`, `activeStepsClassName` | `unfinished`, `finished`, `active` |
| VisualizationWidgetHeader | `activeItemClass`, `hoverItemClass` | `active`, `hover` |
| VisualizationWidgetBodySidebar | `triggerButtonClassName` | `triggerButton` |

- **VisualizationWidgetBodySidebar:** `triggerButtonStyles` is now `styles={{ triggerButton: … }}`.
- **HeaderMenuDropdown:** the keys of `classNames` are now `trigger`, `menu` and `item`, and not `triggerClassName` and so on. The keys of `styles` have the same new names.

### Renamed exports

- `SdgBorder` is now `SDGBorder`.
- `CheckBoxVariantProps` is now `CheckboxVariantProps`.

### Removed

These props do nothing, so you can delete them:

- Code: `marginBottom`
- Card: `variant`. The space under the tag is now right with and without an image.
- VizCarousel: `progressBar` and `progressBarBg` in `classNames` and `styles`
- Sidebar: `activeItemClass` and `hoverItemClass`. Use `classNames.active` and `classNames.hover`.
- Date pickers: `popOverTriggerButton` in `classNames`
- CheckboxGroupItem: `checked` and `defaultChecked`. Use `value` or `defaultValue` on the CheckboxGroup.

These need another solution:

- H5: `size`. For `size='base'`, use `className='text-h5-xs'`.
- Avatar and RadioGroup: the colour `amber`
- PageHeader: `backgroundColor` takes the name of a colour, and not a CSS colour. `minHeight` is only `true` or `false`: set another height with `className`.
- Input, Search and InputGroupInput: the HTML attribute `size`
- Button: `endIcon='arrow-2'` only works with the variants `link` and `link-reverse`, and the variant `icon` only takes `none`.
- DropdownSelect: `<DropdownSelect<MyOption> isMulti>` is a type error. Use `<DropdownSelect<MyOption, true> isMulti>`, or leave out the types.
- `generateRandomId` from `@undp/design-system-react/cn`

### Check these yourself

TypeScript does not report these changes.

- **Forms:** a Button no longer submits a form by itself. Add `type='submit'`.
- **Modal, Drawer, Tooltip and LanguageSwitcher** now open at the end of the page. If a form is around a Modal or Drawer, move the form inside it, or set `inPortal={false}`.
- **Footer:** the parts no longer have their own width. Put a `FooterContent` around them, or they take the full width.
- **Date pickers:** `disablePopover` did nothing before. Under its new name `disabled`, it does disable the date picker.
- **Date pickers** no longer call `onValueChange` when they first appear.
- **Search:** `ref` is now the input, and not the element around it.
- **SegmentedControl:** if you set `value`, the choice only changes when you change `value`.
- **BubbleContent:** classes for round corners no longer work. Use `rounded` on the Bubble.
- **Text sizes and margins:** a text size or bottom margin in `className` now works on every screen. Before, larger screens kept the default. A text size also no longer changes the line height.
- **Next.js:** a file that uses MessageScroller now needs `'use client'`.

### Changed look

- PageWideCard shows the image above the text on screens below 640px.
- MarkdownRenderer shows lists and tables in the same text size as paragraphs.
- The default Separator is darker.
- Card has less space under the tag: 16px, with and without an image.
- DrawerHeader lines up with the DrawerBody. Add `indented` to keep the title further to the right, as before.
- Drawer has the same space on both sides when it opens from the top or the bottom.
- StatCard uses the hover colour of the other cards.
- VisualizationWidget always shows its filters above the chart in a small space, and people can't close them there.
- P and H1 to H6 start on the right on right-to-left pages.

### New

- **Date pickers:** `defaultValue` on DatePicker and DateTimePicker, and `value` on DateTimeRangePicker.
- **DropdownSelect:** `onChange` has the type of one option without `isMulti={false}`, so you no longer need `any` there.
- **Pagination:** `page`, to control the page yourself.
- **Card and FeaturedCard:** `hoverColor={false}` turns off the hover effect. StatCardValue and StatsPanelCardValue take `hoverColor='none'`.
- **ResourceCard and FeatureShowcaseCard:** text for the images, with `imageAlt` and `headerImageAlt`.
- **Footer:** `locale` for French and Spanish.
- **Status colours** (`error`, `warning`, `info` and `success`) for RadioGroup, SegmentedControl, SliderUI, Spinner and VisualizationWidget.
- **New in the main import:** LazyMount, ToastAction, TableFooter, DrawerPortal, DrawerOverlay, CalendarDayButton, `buttonVariants` and `markerVariants`.
- **Accessibility:** many components work better with the keyboard and with screen readers, such as Carousel, VizCarousel, FileUpload, Pagination and Stepper.
- **Right-to-left:** `rtl` on ConfigProvider now also works for menus and other parts that open, and for the carousels.
- **Server rendering:** DropdownSelect and Drawer work with it.
- **Documentation:** every component and prop has a description at [react.design.undp.org](https://react.design.undp.org/).
