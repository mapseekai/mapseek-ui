---
version: "0.0.1"
name: Mapseek UI
description: "A compact, micro-radius design system for GIS analysis, map styling, data inspection, and resource management. It uses neutral OKLCH surfaces, a reserved green action color, Geist Sans for interface copy paired with Geist Mono for technical data, and a token-driven radius scale that switches cleanly to zero radius."
colors:
  background: "oklch(0.9760 0.0030 149)"
  foreground: "oklch(0.2200 0.0120 149)"
  card: "oklch(1 0 0)"
  card-foreground: "oklch(0.2200 0.0120 149)"
  popover: "oklch(1 0 0)"
  popover-foreground: "oklch(0.2200 0.0120 149)"
  primary: "oklch(0.5350 0.1680 149)"
  primary-foreground: "oklch(1 0 0)"
  secondary: "oklch(0.9320 0.0090 149)"
  secondary-foreground: "oklch(0.2600 0.0450 149)"
  muted: "oklch(0.9420 0.0050 149)"
  muted-foreground: "oklch(0.4600 0.0200 149)"
  accent: "oklch(0.9350 0.0040 149)"
  accent-foreground: "oklch(0.2200 0.0120 149)"
  destructive: "oklch(0.5550 0.1950 25)"
  warning: "oklch(0.5550 0.1550 60)"
  info: "oklch(0.5400 0.1650 245)"
  border: "oklch(0.9220 0.0040 149)"
  border-strong: "oklch(0.8400 0.0060 149)"
  input: "oklch(0.9220 0.0040 149)"
  input-surface: "transparent"
  ring: "oklch(0.5350 0.1680 149)"
  selection-bg: "oklch(0.9150 0.0520 149)"
  selection-bg-mid: "oklch(0.8750 0.0720 149)"
  selection-bg-deep: "oklch(0.8300 0.0900 149)"
typography:
  headline-lg:
    fontFamily: "Geist Variable, -apple-system, BlinkMacSystemFont, PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, ui-sans-serif, system-ui, sans-serif"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  headline-md:
    fontFamily: "Geist Variable, -apple-system, BlinkMacSystemFont, PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, ui-sans-serif, system-ui, sans-serif"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  headline-sm:
    fontFamily: "Geist Variable, -apple-system, BlinkMacSystemFont, PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, ui-sans-serif, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body-base:
    fontFamily: "Geist Variable, -apple-system, BlinkMacSystemFont, PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, ui-sans-serif, system-ui, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-lg:
    fontFamily: "Geist Variable, -apple-system, BlinkMacSystemFont, PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, ui-sans-serif, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-lg-medium:
    fontFamily: "Geist Variable, -apple-system, BlinkMacSystemFont, PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, ui-sans-serif, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0px
  body-md:
    fontFamily: "Geist Variable, -apple-system, BlinkMacSystemFont, PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, ui-sans-serif, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.3333
    letterSpacing: 0px
  body-md-medium:
    fontFamily: "Geist Variable, -apple-system, BlinkMacSystemFont, PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, ui-sans-serif, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.3333
    letterSpacing: 0px
  body-md-strong:
    fontFamily: "Geist Variable, -apple-system, BlinkMacSystemFont, PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, ui-sans-serif, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.3333
    letterSpacing: 0px
  body-sm:
    fontFamily: "Geist Variable, -apple-system, BlinkMacSystemFont, PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, ui-sans-serif, system-ui, sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-sm-medium:
    fontFamily: "Geist Variable, -apple-system, BlinkMacSystemFont, PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, ui-sans-serif, system-ui, sans-serif"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0px
  label-sm:
    fontFamily: "Geist Variable, -apple-system, BlinkMacSystemFont, PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, ui-sans-serif, system-ui, sans-serif"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.04em"
  label-md:
    fontFamily: "Geist Variable, -apple-system, BlinkMacSystemFont, PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, ui-sans-serif, system-ui, sans-serif"
    fontSize: 10px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.04em"
  data-display:
    fontFamily: "Geist Mono Variable, ui-monospace, SF Mono, Menlo, Consolas, PingFang SC, Microsoft YaHei, monospace"
    fontSize: 42px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontFeature: '"tnum" 1, "zero" 1'
rounded:
  none: 0px
  sm: 2px
  md: 4px
  lg: 6px
  xl: 8px
  full: 9999px
spacing:
  hairline: 1px
  micro: 2px
  xs: 4px
  sm: 6px
  md: 8px
  lg: 12px
  xl: 16px
  2xl: 24px
  3xl: 32px
components:
  app-shell:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    typography: "{typography.body-md-medium}"
    rounded: "{rounded.md}"
    height: 32px
    padding: 0px 10px
  button-primary-hover:
    backgroundColor: "color-mix(in oklch, {colors.primary}, transparent 20%)"
    textColor: "{colors.primary-foreground}"
  button-secondary:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.secondary-foreground}"
    typography: "{typography.body-md-medium}"
    rounded: "{rounded.md}"
    height: 32px
    padding: 0px 10px
  button-outline:
    backgroundColor: "{colors.card}"
    textColor: "{colors.foreground}"
    typography: "{typography.body-md-medium}"
    rounded: "{rounded.md}"
    height: 32px
    padding: 0px 10px
  button-destructive:
    backgroundColor: "color-mix(in oklch, {colors.destructive}, transparent 90%)"
    textColor: "{colors.destructive}"
    typography: "{typography.body-md-medium}"
    rounded: "{rounded.md}"
    height: 32px
    padding: 0px 10px
  button-xs:
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    height: 24px
    padding: 0px 8px
  button-sm:
    typography: "{typography.body-md-medium}"
    rounded: "{rounded.md}"
    height: 28px
    padding: 0px 10px
  button-lg:
    typography: "{typography.body-md-medium}"
    rounded: "{rounded.md}"
    height: 36px
    padding: 0px 10px
  icon-button-xl:
    rounded: "{rounded.md}"
    size: 40px
  accent-surface:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-foreground}"
    rounded: "{rounded.md}"
  input:
    backgroundColor: "{colors.input-surface}"
    textColor: "{colors.foreground}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    height: 32px
    padding: 0px 10px
  input-border:
    backgroundColor: "{colors.input}"
    height: 1px
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
  divider-strong:
    backgroundColor: "{colors.border-strong}"
    height: 1px
  focus-ring:
    backgroundColor: "{colors.ring}"
    size: 3px
  selected-surface:
    backgroundColor: "{colors.selection-bg}"
    textColor: "{colors.foreground}"
  selected-surface-emphasized:
    backgroundColor: "{colors.selection-bg-mid}"
    textColor: "{colors.foreground}"
  selected-surface-strong:
    backgroundColor: "{colors.selection-bg-deep}"
    textColor: "{colors.foreground}"
  warning-status:
    textColor: "{colors.warning}"
  info-status:
    textColor: "{colors.info}"
  card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.card-foreground}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: 16px
  popover:
    backgroundColor: "{colors.popover}"
    textColor: "{colors.popover-foreground}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: 12px
  badge:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    typography: "{typography.body-sm-medium}"
    rounded: "{rounded.sm}"
    height: 20px
    padding: 0px 8px
  tag:
    rounded: "{rounded.sm}"
    height: 20px
  table-header:
    backgroundColor: "{colors.muted}"
    textColor: "{colors.muted-foreground}"
    typography: "{typography.body-md-medium}"
    height: 40px
---

# Mapseek UI design rules

[中文版本](./DESIGN.zh-CN.md)

## Overview

Mapseek UI is a compact, micro-radius component library for GIS analysis, map styling, data inspection, and resource management. Maps, rasters, charts, coordinates, schemas, and resource metadata carry the visual weight. Interface chrome stays neutral and uses 1px borders to separate regions.

The palette pairs near-neutral surfaces with a single green reserved for primary actions, keyboard focus, and persistent selection. Geist Sans sets interface copy and dense panels, and Geist Mono aligns coordinates, identifiers, counts, and numeric data.

Key rules:

- Neutral light and dark canvases. Green signals state or action only.
- Geist Variable (with CJK sans-serif fallbacks) for UI copy and headings. Geist Mono Variable for coordinates, identifiers, statistics, and code.
- Micro-radius scale derived from `--radius: 0.25rem` (`sm: 2px`, `md: 4px`, `lg: 6px`, `xl: 8px`). Override `--radius: 0rem` to switch to zero radius.
- Compact 24px, 28px, 32px, 36px, and 40px control sizes on a 4px spacing grid. Reserve the 40px `xl` tier for top-level icon toolbars.
- Borders and surface contrast define structure. Cards, accented panels, map controls, and overlays add a single-layer shadow.
- Selected, loading, empty, error, and disabled states never rely on color alone.
- Desktop-first layouts stay usable when the viewport narrows.

### Source of truth

- `registry/theme/registry.json` owns runtime theme variables, including dark-theme values, shadows, elevations, motion, charts, categories, and sidebar tokens.
- `registry/ui/` owns primitive variants, sizing, keyboard behavior, and accessibility.
- `registry/ai-elements/` owns AI chat and agent workflow elements built on Base UI primitives and Mapseek tokens.
- `registry/blocks/` composes primitives into GIS and resource-management panels.
- `packages/docs/` is the visual acceptance site. Embedded demos live in `packages/docs/src/showcases/`.
- The front matter above mirrors the main light-theme variables consumed by components. For runtime extensions not listed here, use `registry/theme/registry.json` instead of adding a competing token.

## Colors

Mapseek uses a green-axis OKLCH palette surrounded by low-chroma neutrals. The primary green identifies a meaningful active state, while maps, raster previews, charts, and symbology remain the visual emphasis.

### Action, state, and text

- **Primary** (`{colors.primary}`) is the single high-emphasis action, selected navigation treatment, keyboard focus source, and limited progress accent. Its foreground is `{colors.primary-foreground}`.
- **Focus ring** uses `{colors.ring}` at 20% opacity and a 3px width across keyboard-focusable controls.
- **Secondary** (`{colors.secondary}`) and **accent** (`{colors.accent}`) provide lower-emphasis actions and grouped choices. Their foregrounds are the matching `*-foreground` tokens.
- **Interaction and selection** use separate surfaces. Ordinary interactive elements use `{colors.accent}` at 50% opacity, matching the documentation sidebar hover state. `{colors.accent}` is a neutral gray whose 50% overlay darkens hovered text to `{colors.foreground}`, separating pointer hover from persistent green selection. Persistent selections and active controls use `{colors.selection-bg}` with `{colors.primary}` text and may step toward `{colors.selection-bg-deep}`. They keep their selection surface and primary text on hover instead of applying the ordinary hover fill, and they pair the fill with selected semantics, an edge, a checkmark, or another persistent indicator. `aria-expanded` disclosure triggers are not persistent selections. While open, they use their normal hover surface and text treatment. Card-type elements (resource cards, icon tiles) are an exception: both hover and selected use a `{colors.primary}` 5% fill with a 1px primary ring, and selected keeps the fill and ring with selected semantics or a checkmark. Drag and resize handles (splitter strips, reorder grips) use a `{colors.primary}` tint (for example 40%) on hover because the neutral 50% accent fill is hard to see on thin handles.
- **Transparency mixing.** When mixing one semantic color token with `transparent`, specify the alpha (for example, primary at 80%). Both `color-mix(in oklch, ...)` and Tailwind opacity utilities that compile to `color-mix(in oklab, ...)` produce the same result for a single color. When mixing two visible colors, specify the interpolation space explicitly, and include the hue interpolation method for OKLCH.
- **Destructive**, **warning**, and **info** are semantic signals, not decorative categories. Pair them with text or an icon. Destructive actions use a tinted fill rather than solid red.

### Surfaces, borders, and dark theme

- **Background** (`{colors.background}`) is the application floor. **Card** and **popover** are separate surfaces with their matching foreground tokens.
- **Muted** supports table headers, metadata bands, and empty-state placeholders. It is not the default hover fill. Do not use `{colors.muted-foreground}` for essential small text.
- **Border** is the default 1px line. **Border-strong** is for emphasized boundaries and active drop targets.
- Input and selection controls use `{colors.input}` for their border and `{colors.input-surface}` for their fill. The light theme keeps the fill transparent.
- Dark mode reuses the same semantic names with the `.dark` values in `registry/theme/registry.json` rather than inverting colors mechanically. Dark panels stay slightly lighter than the application floor, and editable inputs use a subtle translucent fill.
- **Emphasis fills invert their foreground, not their base.** In dark mode, `{colors.primary}`, `{colors.destructive}`, and sidebar-primary keep their brightened brand hues while their foregrounds switch to dark text (`oklch(0.1400 0.0120 149)` or `oklch(0.1000 0 0)`). White text on the brightened fills drops below 3:1 contrast, while dark text stays near 7:1. Do not switch foregrounds back to white without darkening the fill.
- **Light-theme semantic contrast.** In light mode, `{colors.primary}` (`oklch(0.5350 0.1680 149)`) with `{colors.primary-foreground}` and on `{colors.card}` measures 4.72:1, clearing WCAG AA (4.5:1). `{colors.warning}`, `{colors.info}`, and `{colors.destructive}` also meet WCAG AA contrast on light surfaces.

### Data palettes

Chart and category palettes are runtime extensions. Keep their declared order in `registry/theme/registry.json` unless the data domain defines a fixed semantic mapping. Color ramps, satellite imagery, and map symbology are content palettes and never redefine interface tokens.

## Typography

Mapseek uses **Geist Variable** (with system CJK sans-serif fallbacks) for interface copy and headings, paired with **Geist Mono Variable** for technical data such as coordinates, filenames, field names, timestamps, storage figures, and code-like values. Keeping both families inside Geist preserves a single visual language while giving prose and structured data clear typographic separation.

### Hierarchy

| Token | Size | Weight | Line height | Letter spacing | Use |
|---|---:|---:|---:|---:|---|
| `{typography.headline-lg}` | 18px | 600 | 1.2 | -0.02em | Page and major panel titles |
| `{typography.headline-md}` | 15px | 600 | 1.25 | -0.02em | Dialog and section titles |
| `{typography.headline-sm}` | 14px | 500 | 1.3 | -0.01em | Card titles and grouped controls |
| `{typography.body-base}` | 16px | 400 | 1.5 | 0 | Root document scale and prose-oriented surfaces |
| `{typography.body-lg}` | 14px | 400 | 1.5 | 0 | Prominent interface copy and resource names |
| `{typography.body-lg-medium}` | 14px | 500 | 1.5 | 0 | Emphasized resource names and identifiers |
| `{typography.body-md}` | 14px | 400 | 1.3333 | 0 | Content text in tables, fields, and panels, plus compact (`xs`) button labels |
| `{typography.body-md-medium}` | 14px | 500 | 1.3333 | 0 | Interactive controls, tabs, badges, and table headers |
| `{typography.body-md-strong}` | 14px | 600 | 1.3333 | 0 | Panel and section titles within dense surfaces |
| `{typography.body-sm}` | 12px | 400 | 1.5 | 0 | Metadata, counts, and compact status text |
| `{typography.body-sm-medium}` | 12px | 500 | 1.5 | 0 | Emphasized metadata and compact table headers |
| `{typography.label-sm}` | 11px | 500 | 1.2 | 0.04em | Compact taxonomy and eyebrow labels |
| `{typography.label-md}` | 10px | 500 | 1.2 | 0.04em | Short taxonomy and section labels |
| `{typography.data-display}` | 42px | 600 | 1 | -0.02em | Exceptional data or specimen previews |

### Type rules

- Use weights 400, 500, and 600. `data-display` is an exception for large numeric previews, not a page-heading style.
- **Scale naming.** `label-sm` is 11px and `label-md` is 10px. Do not swap them by name. `body-lg` and `body-md` are both 14px and differ only in line height (1.5 vs 1.3333). Pick by content density.
- Apply uppercase tracking only to short taxonomy or eyebrow labels, never to sentences or buttons.
- Use tabular numerals for coordinates, statistics, storage, timestamps, and counts.
- Long identifiers and data values must truncate with a discoverable full value or scroll horizontally. Never shrink them below readable size.
- Do not introduce a contrasting display face. Build hierarchy from size, weight, spacing, and structure.

## Layout

The layout system is desktop-first on a 4px grid, with 2px and 6px steps for fine alignment. Keep related controls close and separate independent groups.

### Spacing system

- `{spacing.hairline}` (1px): rules and borders.
- `{spacing.micro}` (2px): icon offsets and tightly coupled state details.
- `{spacing.xs}` (4px) and `{spacing.sm}` (6px): compact toolbar and control gaps.
- `{spacing.md}` (8px) and `{spacing.lg}` (12px): field groups, row padding, and small containers.
- `{spacing.xl}` (16px): standard card, dialog, and panel padding.
- `{spacing.2xl}` (24px) and `{spacing.3xl}` (32px): major separations and spacious empty states.

### Application structure

- The common shell is **top bar -> navigation or resource rail -> working canvas -> contextual panel or overlay**.
- Toolbars use one control height per cluster. Keep persistent actions in the top bar or a panel footer. A centered `xl` icon-tool cluster has a reserved middle column. At intermediate desktop widths, collapse secondary context before it overlaps the center controls.
- Sidebars and editors have fixed widths, a 1px border, and independent scrolling. The main working area takes the remaining width and keeps `min-width: 0`.
- Resource grids use `auto-fill` with domain-specific minimum card widths. Tables use a bounded container with horizontal scrolling instead of compressed columns.
- Field rows can be vertical, inline, or responsive. Editor layouts keep a fixed label column and a flexible content column when space allows.
- Required field names use `FieldLabel required` or `FieldLegend required`. These primitives append a destructive-red `*` directly after the label text. Keep native `required` or `aria-required` on the control itself.

### Responsive behavior

- Below 640px, stack dialog actions, keep 16px viewport margins, collapse multi-column grids, and move secondary panel content behind an explicit trigger.
- Between 640px and 1023px, keep the working canvas primary. Collapse or overlay secondary rails when they crowd the map, table, or editor.
- At 1024px and above, use the full desktop shell with persistent sidebars, toolbars, working canvas, and contextual panels.
- Wrap toolbars only at action-group boundaries. Move low-frequency actions into an overflow menu.

## Elevation & Depth

Mapseek relies on 1px borders and surface contrast, with single-layer shadows where depth separates floating UI. Keep the 1px border as the structural edge. Shadows reinforce hierarchy rather than replacing borders.

| Level | Treatment | Use |
|---|---|---|
| Flat | Background only | App shell, map canvas, content regions |
| Structured | 1px `{colors.border}`, optional single-layer shadow (`--shadow-xs` / `--shadow-sm`) | Panels, tables, cards, grouped controls, emphasized containers |
| Selected | Selection fill plus primary edge or indicator | Current row, resource, layer, or navigation item |
| Floating | Popover surface with 1px border/ring plus `--elevation-popup` (menus/popovers) or `--elevation-modal` (dialogs/sheets) | Menus, popovers, dialogs, sheets, toasts |
| Map floating | Bordered surface with clear contrast plus `--shadow-map-float` | Controls directly above map content |

- Tooltips are an exception. They use an inverted surface (`{colors.foreground}` fill with `{colors.background}` text and no border) so hints stay distinct from interactive popovers and menus.
- **Decorative shadows.** Soft, single-layer shadows (`--shadow-2xs`–`--shadow-md`, `--shadow-map-float`, `--elevation-popup`, `--elevation-modal`) are allowed on cards, emphasized containers, map controls, and overlays. In dark mode, `--shadow-color` darkens alongside `--elevation-popup` and `--elevation-modal`. Avoid heavy blurred drop shadows, colored glows, or stacked shadows on nested containers.
- Dialog scrims are light (`black/10`) and may use a small blur so spatial context stays visible.
- Primitives use short transitions on opacity, color, and small transforms. Honor reduced motion and avoid long animations for routine UI.
- Use the `z-index` tiers below instead of ad-hoc values:

| Tier | Use |
|---|---|
| `z-[1]` / `z-10` | Local stacking (sticky headers, group headers, focused button-group/tab items) |
| `z-20` | App top bar, panel headers, and local action badges |
| `z-30` | In-workspace embedded sheets (for example `AttrTableSheet`) |
| `z-50` | Standalone popovers, modals, and drawers (Popover, Dropdown, ContextMenu, Select, Dialog, AlertDialog, Sheet, Tooltip) |

## Shapes

Mapseek uses a **token-driven micro-radius scale** derived from `--radius` (default `0.25rem` = 4px). Overriding `--radius: 0rem` in the theme restores zero-radius corners across every primitive without changing component source code.

| Token | Formula | Default | Use |
|---|---|---:|---|
| `{rounded.none}` | `0px` | 0px | Edge-flush panels, drawers (`Sheet`), scrollbars, row/grid buttons |
| `{rounded.sm}` | `calc(var(--radius) * 0.5)` | 2px | Checkboxes, badges, tags, kbd, sliders, progress, skeletons, menu items |
| `{rounded.md}` | `var(--radius)` | 4px | Standard and `xs` buttons, inputs, selects, toggles, tooltips, bubbles, toasts |
| `{rounded.lg}` | `calc(var(--radius) * 1.5)` | 6px | Cards, tables, popovers, dropdown/context menus, command panels, alerts, dialogs, alert dialogs, artifacts |
| `{rounded.xl}` | `calc(var(--radius) * 2)` | 8px | Reserved upper cap for inline corner radius |
| `{rounded.full}` | `9999px` | 9999px | Circular status dots, avatars, radio controls, pill switches, dismiss buttons |

- Keep inline corner radii at or below `8px` at default scale. Do not add large pill buttons or `>= 12px` card radii.
- Icon-only controls are square and follow the 24px, 28px, 32px, 36px, and 40px (`xl`) size scale. The `xl` tier uses a 20px icon and belongs in toolbars with an inner row at least 40px high.
- Tabler Icons are the default icon set. Keep icon size and stroke consistent within a toolbar or row.
- Separators are 1px. Do not stack outlines, use thick strokes, or add decorative frames.
- Keep `packages/docs/public/img/mapseek.png` transparent and unmodified.
- Place checkerboards, color ramps, glyph samples, and map thumbnails only inside bounded data-preview regions.

## Components

Components follow a fixed ownership order: theme -> primitives -> domain blocks -> product screens. The theme defines tokens, primitives define reusable controls, blocks compose GIS workflows, and applications supply data and actions.

### Styling ownership and lint

Run `pnpm lint:all` after changes. Oxlint (`.oxlintrc.json`) runs `shadcn/no-restyle`, `shadcn/no-raw-colors`, `shadcn/no-unknown-classes`, and `shadcn/require-static-classes`. `packages/docs/src/showcases` and `examples` also enforce `shadcn/no-inline-styles`. `shadcn/no-restyle` checks primitive call sites while `registry/ui` owns the component styles. Use `className` for placement, width, overflow, and responsive layout. Put reusable appearance and state in primitive props:

- `Button`: `variant="plain"` for background-free text actions, `field` for input-like triggers, `card` for resource previews, `menu` for selectable options, `nav` and `nav-leaf` for sidebar navigation rows, `row` for interactive data rows, and `map` for opaque map controls. Use `selected` for persistent selection and `tone` for muted, primary, or destructive text. Keep `aria-pressed`, `aria-current`, or matching selection semantics at the call site.
- `Button` content, tile, card, and menu sizes own padding and gaps. `motion="none"` disables row-action press movement. `reveal` keeps hover actions visible on focus and touch. The small `dismiss` variant is the circular overlay exception for removing color stops.
- `FieldGroup`, `Field`, and `FieldSet` use `density` for compact spacing. `FieldGroup` panel, section, and options variants own their borders and padding.
- `Input` uses `controlSize`, `leadingIcon`, and `numeric`. `InputNumber` uses `reserveControls` to keep control space stable. Avoid descendant-selector overrides.
- `PopoverContent` flush, bare, and compact variants and `DialogContent` flush and panel variants own content spacing. `ToggleGroupItem selection="soft" | "solid"`, category and status `Badge` variants, and `Progress tone="warning" | "destructive"` keep state colors inside primitives.

Use ordinary wrappers for one-off borders or spacing around headless layout primitives. Do not disable lint rules or move arbitrary styles into alternate props to bypass them.

### Buttons and actions

- **`button-primary`** is a 32px green action with 14px medium type and 10px horizontal padding. Use one primary action per local task. Hover lowers primary intensity, press translates by 1px, and focus adds a visible ring. Compact 24px `button-xs` is the exception and uses 14px regular type.
- **Outline, secondary, ghost, and link variants** establish hierarchy without adding a second action color. Use `link` for inline navigation or low-chrome actions.
- **`button-destructive`** uses a tinted destructive surface, `border-destructive/10` border, and destructive text. Hover raises both surface and border to `hover:bg-destructive/20` and `hover:border-destructive/20`. Ask for confirmation when an action is irreversible or hard to recover.
- **`button-group`** joins related `Button` controls along a shared edge. It supports horizontal and vertical layouts, collapses interior borders, and raises a focused child above its neighbors.
- **Icon buttons** are square and sized 24–40px. `xl` is 40px with a 20px icon for top-level toolbars with a 40px inner row. Always provide an accessible name, and add a tooltip when the icon alone is ambiguous.

### Forms and selection

- **`input`** is 32px high with `{rounded.md}`, 14px regular type, a 1px input border, 10px horizontal padding, and a transparent light-theme fill. Placeholder text hints at format and never replaces a label.
- **Transparent input contrast contract.** `input`, `textarea`, `input-group` (including the combobox input), `select-trigger`, `native-select`, and `combobox-chips` use `{colors.input-surface}`. Evaluate text contrast after compositing with the host surface. Place them only on `background`, `card`, or `popover`, and keep text contrast at or above 4.5:1 in every supported theme. Do not place them on primary, destructive, imagery, maps, charts, or unlisted colored surfaces. `muted` is not an approved host unless explicitly added to the contrast matrix. Select and combobox popups stay opaque on `{colors.popover}`, and individual chips keep their own state fill.
- **`field`** composes label, description, control, and error. Invalid controls set `aria-invalid` and show visible error text. `FieldError` announces with `role="alert"`.
- **`button-radio-group`** is a connected radio control. Its default selected state uses solid `{colors.primary}` with `{colors.primary-foreground}` text. Its `soft` selected state uses `{colors.selection-bg}` with `{colors.primary}` text and stays selected on hover. Heights match `xs`/`sm`/`default`/`lg` (24/28/32/36px).
- **Checkbox, switch, slider, select, combobox, toggle, and tabs** keep their Base UI keyboard semantics. Checked and selected states need a persistent indicator beyond hover.
- **Compact selection controls separate visible size from pointer target size.** Checkbox and radio indicators are 16×16px and the slider thumb is 12×12px. Pseudo-elements expand their pointer targets to 40×32px, 32×32px, and 28×28px, so these indicators sit outside the 24/28/32/36px control-height scale. `textarea` has a 64px minimum height (two input rows) and grows with content, so its minimum height is also outside that scale.
- **`switch`** keeps compact tracks: `default` is 32×18px with a 16px thumb, and `sm` is 24×14px with a 12px thumb. Its `after` pointer target extends 8px above and below the track. These tracks are an explicit exception to the control-height scale.

### Containers and overlays

- **`card`** groups related content with a 1px `{colors.border}` border, `{rounded.lg}` radius, 16px default padding, and a 12px compact variant.
- **`dialog`** uses `DialogContent -> DialogHeader / DialogBody / DialogFooter`, 16px padding, a readable title, and end-aligned footer actions that stack on narrow screens.
- **`sheet`** handles long editing or detail flows. **Popover**, **dropdown**, **context menu**, **command**, and **tooltip** provide local floating choices without blocking the main canvas.

### Data and domain blocks

- **`table`** is bordered and scrolls horizontally. Its header is 40px high. Compact cells use 14px regular type, and headers use 14px medium type.
- **`badge`** is 20px high with 8px horizontal padding for short, high-emphasis states or counts. The default surface is primary green with primary-foreground text. `secondary`, tinted `destructive`, `outline` (primary border and text), `ghost`, and `link` cover lower emphasis levels.
- **`tag`** is a static short-text label derived from `Badge` for categories, brief metadata, and quiet status. Its `xs`/`sm`/`default`/`lg`/`xl` heights are 12px, 16px, 20px, 24px, and 28px. It uses soft tinted outlines for category colors (`green`, `blue`, `yellow`, `orange`, `purple`, `cyan`, `gray`) plus semantic `info` and `destructive` tones. It sits outside the 24–40px control scale, uses `{rounded.sm}` across tiers, and scales padding, gap, and direct SVG sizes together. Do not place long values in a `Tag`, and do not use it as a link or button.
- **Choosing `Badge` vs `Tag`.** Use `Badge` when a short status or count needs emphasis. Use `Tag` for static categories, metadata, and soft status labels next to dense content.
- **Progress, skeleton, empty, toast, and notification center** match feedback scope. Persistent state must not live only in a temporary toast.
- **MapControls, MapCoordinateStatus, and MapSwitcher** use map floating elevation and keep accessible labels or tooltips.
- **LayerPanel, AttrTable, AttrInspector, and JsonEditor** match primitive density, injectable labels, overflow handling, and state visibility.

### Chat and AI elements

- **Chat primitives** (`MessageScroller`, `Message`, `Bubble`, `Attachment`, `Marker`, `Trace`) and **`registry/ai-elements/*`** (`Conversation`, `PromptInput`, `Reasoning`, `Plan`, `Tool`, `Task`, `Queue`, `Sources`, `InlineCitation`, `Confirmation`, `CodeBlock`, `Shimmer`) inherit the micro-radius, 1px-border, and monospace tokens. Apply `wrap-anywhere` or `wrap-break-word` on message and tool bodies so long coordinates, file paths, and JSON do not overflow.
- **Conversation structure.** Compose threads with `MessageScroller`, `Message`, and `Bubble` (using `align` and `variant` for speaker and tone), files with `Attachment`, and dividers or system notes with `Marker`.
- **Collapsible process blocks.** Keep `Reasoning`, `Tool`, `Task`, `Plan`, `Queue`, and `Sources` compact with clear status indicators and persistent expand/collapse triggers.
- **Streaming shimmer.** `Shimmer` reuses `@keyframes mapseek-ai-shimmer` from `registry/theme/registry.json` and keeps `motion-safe` and `forced-colors` fallbacks.

## Do's and Don'ts

### Do

- Use semantic theme tokens and existing primitive variants before adding local styles.
- Align neighboring controls to one height and keep the 4px spacing grid.
- Reserve green for primary actions, keyboard focus, persistent selection, and high-value progress.
- Pair state color with text, an icon, a border, progress, or another structural indicator.
- Verify light mode, dark mode, keyboard navigation, RTL, narrow widths, overflow, reduced motion, and loading, empty, and error states.
- Update the theme, this document, bilingual docs, and the relevant showcase together when a visual contract changes.

### Don't

- Do not add marketing whitespace, display hero type, gradients, glassmorphism, or decorative blur.
- Do not use large corner radii (`>= 12px`) on controls, cards, panels, dialogs, menus, or fields. Drive radii through the `--radius` scale.
- Do not use heavy blurred drop shadows, colored glows, or stacked shadows on nested containers. Keep shadows secondary to 1px borders.
- Do not use primary green for unrelated categories, every chart series, or decoration.
- Do not copy color literals into components when a semantic token exists.
- Do not hide required actions behind unlabeled icons, hover-only reveals, or color-only indicators.
- Do not duplicate primitive behavior or embed hardcoded product copy and network calls inside domain blocks.
