# Dashboards

## Which layout

- **Free layout** ([dashboard.tsx](../examples/dashboard.tsx)): the default. A `PageSection` with the filters at the top, and a `Grid` with charts in `Container`s.
- **`VisualizationWidget`** ([dashboard-widget.tsx](../examples/dashboard-widget.tsx)): when people look at **the same data with the same settings in different views**, such as a map, a ranking, a trend and a table. The header changes the view, and the sidebar holds the settings for all views.

Charts that tell a story in steps go in a `VizCarousel`.

## Filters

- Put the filters above or next to what they change. A filter that only changes one chart goes in the box of that chart.
- Start with a useful choice already made, not with an empty dashboard.
- Say in the title of a chart what people see now, such as the country and the year.

## Charts

Read the type file of a chart in `@undp/data-viz` before you use it.

| To show | Use |
| --- | --- |
| Compare countries or groups | `SimpleBarGraph` from `/BarGraph`, `horizontal` for long names |
| Change over time | `SimpleLineChart`, `MultiLineChart` |
| Countries on a map | `ChoroplethMap` |
| Places on a map | `DotDensityMap` |
| The gap between two groups | `DumbbellChart` |
| Parts of a whole, two or three parts | `DonutChart` |
| How values are spread | `Histogram`, `BeeSwarmChart` |
| Two values for each item | `ScatterPlot` |

- Give every chart a title, an `ariaLabel` and its `sources`.
- Keep the default colours. For groups with a fixed meaning, use the same colours in every chart. The design system has colours for sex, age and urban or rural, such as `var(--color-categorical-female)`.
- Don't use colour as the only difference: also show labels or values.
- If exact numbers matter, also offer a `Table`.
- Keep the borders and the notes of maps as the chart library shows them. Don't use other map data without asking.

## World map

`ChoroplethMap` loads the UN world map by itself, so leave out `mapData` and `mapProperty`. They are only for your own map file. The `id` of each item is the ISO 3166 code with three letters, such as `KEN`.

```tsx
<ChoroplethMap
  data={[{ id: 'KEN', x: 'Lower middle' }, { id: 'FIN', x: 'High' }]}
  graphTitle='Income group of each country'
  ariaLabel='World map with the income group of each country'
  scaleType='categorical'
  colorDomain={['Low', 'Lower middle', 'Upper middle', 'High']}
  colorLegendTitle='Income group'
  sources={[{ source: '[Name of the source, year]' }]}
  height={520}
/>
```

For numbers, leave out `scaleType` and give the limits between the colours in `colorDomain`, such as `[20, 40, 60, 80]`.

A wrong `id` or `mapProperty` gives an empty map **without an error**: only the borders and the legend show.
