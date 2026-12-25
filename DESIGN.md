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
  border: "oklch(0.8850 0.0080 149)"
  border-strong: "oklch(0.7650 0.0120 149)"
  input: "oklch(0.8250 0.0110 149)"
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
    backgroundColor: "{colors.background}"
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
    rounded: "{rounded.sm}"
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
    padding: 10px
  badge:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    typography: "{typography.body-md-medium}"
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

# Mapseek UI Design Rules

[Chinese version](./DESIGN.zh-CN.md)

## Overview

Mapseek UI is the working interface for GIS analysis, map styling, data inspection, and resource management. Its character is **precision-first technical minimalism**: compact, calm, and explicit about state. It should feel like a calibrated professional instrument, not a marketing site. Maps, rasters, charts, coordinates, schemas, and resource metadata are the visual content; chrome exists to organize and operate on that content.

The defining visual rhythm is a near-neutral canvas, micro-radius 1px-bounded surfaces, and a restrained green that only signals the current action, focus, or selection. Geist Sans keeps interface copy and long panels crisp and scannable, while Geist Mono keeps coordinates, identifiers, counts, and data values aligned during long desktop sessions.

**Key characteristics:**

- Neutral light and dark canvases; green is functional rather than decorative.
- Geist Variable (with CJK sans-serif fallbacks) for UI copy and headings; Geist Mono Variable for coordinates, identifiers, statistics, and code.
- Token-driven micro-radius scale derived from `--radius: 0.25rem` (`sm: 2px`, `md: 4px`, `lg: 6px`, `xl: 8px`); override `--radius: 0rem` to revert to zero radius.
- Compact 24px, 28px, 32px, 36px, and 40px control sizes on a 4px spacing rhythm; reserve the 40px `xl` tier for top-level icon-tool clusters.
- Use borders and surface contrast as the structural base, and pair cards, accented panels, map controls, and floating overlays with single-layer shadows.
- Selected, loading, empty, error, and disabled states never rely on color alone.
- Desktop-first data and panel layouts remain understandable when space narrows.

### Source of Truth

- `registry/theme/registry.json` owns the runtime theme variables, including dark-theme values, shadow and elevation scales, motion, charts, categories, and sidebar tokens.
- `registry/ui/` owns primitive variants, sizing, keyboard behavior, and accessibility.
- `registry/blocks/` composes primitives into GIS and resource-management patterns.
- `packages/docs/` is the visual acceptance surface (embedded demos live in `packages/docs/src/showcases/`).
- This front matter mirrors the primary light-theme variables consumed by components. When a runtime extension is not represented here, use `registry/theme/registry.json`; do not create a competing token.

## Colors

Mapseek uses a green-axis OKLCH palette surrounded by low-chroma neutrals. The primary green identifies a meaningful active state, while maps, raster previews, charts, and symbology remain the visual emphasis.

### Action, State, and Text

- **Primary** (`{colors.primary}`) is the single high-emphasis action, selected navigation treatment, keyboard focus source, and limited progress accent. Its foreground is `{colors.primary-foreground}`.
- **Focus ring** uses `{colors.ring}` at 20% opacity and a 3px width consistently across keyboard-focusable controls.
- **Secondary** (`{colors.secondary}`) and **accent** (`{colors.accent}`) provide lower-emphasis actions and grouped choices. Their foregrounds are the matching `*-foreground` tokens.
- **Interaction and selection** use separate surfaces: ordinary interactive elements use `{colors.accent}` at 50% opacity, matching the documentation sidebar hover treatment. `{colors.accent}` is now a neutral gray whose 50% overlay darkens hovered text to `{colors.foreground}`, separating ordinary pointer hover in hue from persistent green selection. Persistent selections and active controls use the full `{colors.selection-bg}` token with `{colors.primary}` text and may progress toward `{colors.selection-bg-deep}`; they retain both their state surface and primary text on hover instead of applying the ordinary hover treatment. They must also use selected semantics, an edge, a checkmark, or another lasting indicator. `aria-expanded` disclosure triggers are not persistent selections: while open, they use exactly their normal hover surface and text treatment. Card-type elements (resource cards, icon tiles) are an exception for prominence: both hover and selected use a `{colors.primary}` 5% fill with a 1px primary ring; the selected state persists the same fill and ring as its lasting indicator, paired with selected semantics or a checkmark. Drag and resize handles (splitter strips, reorder grips) are another exception: their hover uses a `{colors.primary}` tint (e.g. 40%) as an action affordance, since the neutral 50% accent fill is not legible on thin handles.
- **Transparency mixing.** For a single semantic color token mixed with `transparent`, specify the intended alpha (for example, primary at 80%). `color-mix(in oklch, ...)` and Tailwind opacity utilities that compile to `color-mix(in oklab, ...)` are equivalent in this single-color case and both conform. This exception does not extend to mixing two visible colors: their interpolation space must be explicit, and an OKLCH mix must also state its hue interpolation method.
- **Destructive**, **warning**, and **info** are semantic signals, not decorative categories. Pair them with text or an icon; destructive actions remain tinted rather than solid red.

### Surfaces, Borders, and Dark Theme

- **Background** (`{colors.background}`) is the application floor; **card** and **popover** are discrete elevated surfaces with their matching foreground tokens.
- **Muted** supports table headers, metadata bands, and empty-state scaffolding; it is not the default interactive hover fill. Do not use `{colors.muted-foreground}` for essential small text.
- **Border** is the default 1px structure; **border-strong** is reserved for emphasized boundaries and active drop targets.
- Input and selection-control input surfaces use `{colors.input}` for their border and `{colors.input-surface}` for their fill. The light theme deliberately keeps the fill transparent.
- Dark mode reuses the same semantic names with the `.dark` values in the runtime theme; it is not a mechanical inversion. Dark panels remain only slightly lighter than the application floor, and editable inputs use a quiet translucent fill.
- **Emphasis fills invert their foreground, not their base.** In dark mode, `{colors.primary}`, `{colors.destructive}`, and sidebar-primary keep their brand hues (slightly brightened), while their foregrounds switch to dark text (`oklch(0.1500 0.0100 149)` / `oklch(0.1000 0 0)`). This is deliberate: white text on the brightened fills falls below a 3:1 contrast ratio, while dark text holds roughly 7:1. Do not "fix" the inversion back to white without darkening the base color.
- **Light-theme semantic contrast.** In light mode, `{colors.primary}` (`oklch(0.5350 0.1680 149)`) with `{colors.primary-foreground}` and on `{colors.card}` measures 4.72:1, clearing the WCAG AA 4.5:1 baseline. `{colors.warning}`, `{colors.info}`, and `{colors.destructive}` are calibrated to meet WCAG AA contrast on light surfaces as well.

### Data Palettes

Chart and category palettes are runtime extensions. Preserve their declared order in `registry/theme/registry.json` unless the data domain supplies a stable semantic mapping. Color ramps, satellite imagery, and map symbology are content palettes and never redefine the interface palette.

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
| `{typography.body-md}` | 14px | 400 | 1.3333 | 0 | Content text in tables, fields, and panels; compact (`xs`) button labels |
| `{typography.body-md-medium}` | 14px | 500 | 1.3333 | 0 | Interactive controls, tabs, badges, and table headers |
| `{typography.body-md-strong}` | 14px | 600 | 1.3333 | 0 | Panel and section titles within dense surfaces |
| `{typography.body-sm}` | 12px | 400 | 1.5 | 0 | Metadata, counts, and compact status text |
| `{typography.body-sm-medium}` | 12px | 500 | 1.5 | 0 | Emphasized metadata and compact table headers |
| `{typography.label-sm}` | 11px | 500 | 1.2 | 0.04em | Compact taxonomy and eyebrow labels |
| `{typography.label-md}` | 10px | 500 | 1.2 | 0.04em | Short taxonomy and section labels |
| `{typography.data-display}` | 42px | 600 | 1 | -0.02em | Exceptional data or specimen previews |

### Type Rules

- Use weights 400, 500, and 600. The data-display token is an exception, not a general page-heading style.
- **Legacy scale naming:** `label-sm` (11px) is intentionally larger than `label-md` (10px) for backward compatibility. Do not swap them by name. `body-lg` and `body-md` share the 14px size and differ only in line height (1.5 vs 1.3333); pick by content density.
- Apply uppercase tracking only to brief taxonomy or eyebrow labels, never to sentences or buttons.
- Use tabular numerals for coordinates, statistics, storage, timestamps, and counts.
- Long identifiers and data values must truncate with a discoverable full value or scroll horizontally; never shrink them into unreadability.
- Do not introduce a contrasting editorial or geometric display face. Hierarchy comes from size, weight, spacing, and structure.

## Layout

The layout system is desktop-first and built on a 4px baseline, with 2px and 6px intermediate steps for exact alignment. Keep related controls close and preserve breathing room between independent groups.

### Spacing System

- `{spacing.hairline}` (1px): rules and borders.
- `{spacing.micro}` (2px): icon correction and tightly-coupled state details.
- `{spacing.xs}` (4px) and `{spacing.sm}` (6px): compact toolbar and control gaps.
- `{spacing.md}` (8px) and `{spacing.lg}` (12px): field groups, row padding, and small containers.
- `{spacing.xl}` (16px): standard card, dialog, and panel padding.
- `{spacing.2xl}` (24px) and `{spacing.3xl}` (32px): major separations and spacious empty states.

### Application Structure

- The common shell is **top bar → navigation or resource rail → working canvas → contextual panel or overlay**.
- Toolbars use one control height per cluster. Keep persistent actions in the top bar or a panel footer. A centered `xl` icon-tool cluster has a reserved middle column; at intermediate desktop widths, collapse secondary context before it can overlap the center controls.
- Sidebars and editors have stable widths, a 1px boundary, and independent scrolling. The primary working area owns remaining width and must retain `min-width: 0` behavior.
- Resource grids use `auto-fill` with domain-specific minimum card widths. Tables use an explicit bounded container and horizontal overflow rather than compressed columns.
- Field rows can be vertical, inline, or responsive, but editor layouts retain a stable label column and a flexible content column when space permits.
- Required field names use `FieldLabel required` or `FieldLegend required`. These primitives append a destructive-red `*` directly after the human-readable name; preserve the matching native `required` or `aria-required` semantics on the control itself.

### Responsive Behavior

- Below 640px, stack dialog actions, preserve 16px viewport margins, collapse multi-column grids, and move secondary panel content behind an explicit trigger.
- Between 640px and 1023px, preserve the working canvas first; collapse or overlay secondary rails when they would make the map, table, or editor unusable.
- At 1024px and above, use the complete desktop shell with persistent sidebars, toolbars, working canvas, and contextual panels.
- Toolbars may wrap only at meaningful action-group boundaries. Prefer an overflow menu for low-frequency actions.

## Elevation & Depth

Mapseek is **border-first and surface-first**, paired with single-layer decorative and elevation shadows where depth helps orient the user. Always keep a 1px border as the structural boundary; shadows reinforce hierarchy rather than replacing borders.

| Level | Treatment | Use |
|---|---|---|
| Flat | Background only | App shell, map canvas, content regions |
| Structured | 1px `{colors.border}`, optional single-layer shadow (`--shadow-xs` / `--shadow-sm`) | Panels, tables, cards, grouped controls, emphasized containers |
| Selected | Selection fill plus primary edge or indicator | Current row, resource, layer, or navigation item |
| Floating | Popover surface with 1px border/ring plus `--elevation-popup` (menus/popovers) or `--elevation-modal` (dialogs/sheets) | Menus, popovers, dialogs, sheets, toasts |
| Map floating | Bordered surface with clear contrast plus `--shadow-map-float` | Controls directly above map content |

- Tooltips are an intentional exception: they use an inverted surface (`{colors.foreground}` fill with `{colors.background}` text, no border) so hints stay visually distinct from interactive popovers and menus.
- **Decorative shadows.** Soft, single-layer shadows (`--shadow-2xs`–`--shadow-md`, `--shadow-map-float`, `--elevation-popup`, `--elevation-modal`) are permitted on cards, emphasized containers, map controls, and overlays. In dark mode, `--shadow-color` darkens automatically alongside `--elevation-popup` and `--elevation-modal`. Avoid heavy blurred drop shadows, colored neon glows, or stacking shadows on nested containers.
- Dialog scrims are light (`black/10`) and may use a small blur so spatial context remains visible.
- Existing primitives use short, functional transitions. Prefer opacity, color, and small transforms; honor reduced motion and do not invent long choreography for routine UI.
- Use the established `z-index` tiers below instead of incrementing `z-index` ad hoc:

| Tier | Use |
|---|---|
| `z-[1]` / `z-10` | Local stacking (sticky headers, group headers, focused button-group/tab items) |
| `z-20` | App top bar, panel headers, and local action badges |
| `z-30` | In-workspace embedded sheets (e.g. `AttrTableSheet`) |
| `z-50` | Standalone popovers and modals (Popover, Dropdown, ContextMenu, Select, Dialog, AlertDialog, Tooltip) |
| `z-[1060]` | Global slide-over drawer (`Sheet`) |

## Shapes

Mapseek uses a **token-driven micro-radius scale** derived from `--radius` (default `0.25rem` = 4px). Overriding `--radius: 0rem` in the theme restores a crisp zero-radius aesthetic across every primitive without changing component source code.

| Token | Formula | Default | Use |
|---|---|---:|---|
| `{rounded.none}` | `0px` | 0px | Edge-flush panels, drawers (`Sheet`), scrollbars, row/grid buttons |
| `{rounded.sm}` | `calc(var(--radius) * 0.5)` | 2px | Checkboxes, badges, tags, kbd, sliders, progress, skeletons, `xs` buttons, menu items |
| `{rounded.md}` | `var(--radius)` | 4px | Standard buttons, inputs, selects, toggles, tooltips, bubbles, toasts |
| `{rounded.lg}` | `calc(var(--radius) * 1.5)` | 6px | Cards, tables, popovers, dropdown/context menus, command panels, alerts, artifacts |
| `{rounded.xl}` | `calc(var(--radius) * 2)` | 8px | Dialogs and alert dialogs |
| `{rounded.full}` | `9999px` | 9999px | Circular status dots, avatars, radio controls, pill switches, dismiss buttons |

- Keep inline corner radii restrained (`<= 8px` at default scale); do not introduce large consumer-style pill buttons or `>= 12px` card radii.
- Icon-only controls are square and follow the 24px, 28px, 32px, 36px, and 40px (`xl`) size scale. The `xl` tier uses a 20px icon and is reserved for toolbars with an inner row at least 40px high.
- Tabler Icons are the default icon language. Within a toolbar or row, keep icon size and stroke consistent.
- Separators are 1px; do not stack outlines, use thick strokes, or add decorative frames to create hierarchy.
- Preserve `public/img/mapseek.png` in its full, transparent, unmodified form.
- Checkerboards, color ramps, glyph samples, and map thumbnails belong only inside clearly bounded data-preview regions.

## Components

Components follow a fixed ownership model: theme → primitives → domain blocks → product screens. The theme defines semantic values, primitives define reusable behavior, blocks define GIS composition, and products supply data and business actions.

### Styling ownership and lint

Run `pnpm lint:all` after changes. `shadcn/no-restyle`, `shadcn/no-raw-colors`,
`shadcn/no-unknown-classes`, and `shadcn/require-static-classes` run via Oxlint
(`.oxlintrc.json`); `packages/docs/src/showcases` and `examples` also enforce `shadcn/no-inline-styles`.
`shadcn/no-restyle` checks primitive consumers while `registry/ui` owns the implementations.
Keep `className` for placement, width, overflow,
and responsive layout. Put reusable appearance and state in primitive props:

- `Button`: `variant="plain"` for background-free text actions, `field` for input-like
  triggers, `card` for resource previews, `menu` for selectable options, `nav`/`nav-leaf`
  for sidebar navigation rows, `row` for interactive data rows, and `map` for opaque map controls. Use `selected` for persistent
  selection and `tone` for muted, primary, or destructive text. Preserve `aria-pressed`,
  `aria-current`, or the relevant selection semantics at the call site.
- `Button` content, tile, card, and menu sizes own padding and gaps; `motion="none"`
  suppresses row-action movement. `reveal` keeps hover actions visible on focus and touch.
  The tiny `dismiss` variant is the circular overlay exception for color-stop removal.
- `FieldGroup`, `Field`, and `FieldSet` use `density` for compact spacing.
  FieldGroup panel/section/options variants own their borders and padding.
- `Input` uses `controlSize`, `leadingIcon`, and `numeric`; `InputNumber` uses
  `reserveControls` for stable control space. Avoid descendant-selector overrides.
- `PopoverContent` flush/bare/compact and `DialogContent` flush/panel variants own
  content spacing. `ToggleGroupItem selection="soft" | "solid"`, category/status Badge
  variants, and `Progress tone="warning" | "destructive"` keep state colors in primitives.

Use ordinary wrappers for one-off borders or content spacing around headless layout
primitives. Do not disable lint or move arbitrary styles into alternate props to bypass it.

### Buttons and Actions

- **`button-primary`** is a 32px green action with 14px medium type and 10px horizontal padding. Use one dominant primary action per local task. Hover lowers primary intensity; press can translate by 1px; focus adds a visible ring. The compact 24px `button-xs` is the explicit exception: it uses 14px regular type.
- **Outline, secondary, ghost, and link variants** preserve hierarchy without creating a new action color. `link` is for genuine inline navigation or low-chrome actions.
- **`button-destructive`** uses a tinted destructive surface, `border-destructive/10` border, and destructive text. Hover raises both surface and border to `hover:bg-destructive/20` and `hover:border-destructive/20`; ask for confirmation when an action is irreversible or difficult to recover.
- **`button-group`** connects related Button controls on one shared edge. It may be horizontal or vertical, collapses adjacent interior borders, and raises a focused child above its neighbours.
- **Icon buttons** are square and sized 24–40px. `xl` is 40px with a 20px icon, for a top-level toolbar that affords a 40px inner row. They need an accessible name and, where the symbol is not self-evident, a tooltip.

### Forms and Selection

- **`input`** is 32px high, uses micro-radius (`{rounded.md}`), 14px regular type, a 1px input border, 10px horizontal padding, and a transparent light-theme fill. Placeholder text supports, but never replaces, a label.
- **Transparent input contrast contract.** `input`, `textarea`, `input-group` (including the combobox input), `select-trigger`, `native-select`, and `combobox-chips` use `{colors.input-surface}`, so evaluate their text contrast after compositing with the host surface. They may appear only on `background`, `card`, or `popover`, and each supported theme must meet a 4.5:1 text contrast ratio. Do not place them on primary, destructive, imagery, maps, data visualizations, or any unlisted colored surface. `muted` is not an approved host until it is explicitly added to the contrast matrix. Select and combobox popups remain opaque `{colors.popover}` surfaces; individual chips retain their own state fill.
- **`field`** composes label, description, control, and error. Invalid controls expose `aria-invalid` and visible error copy; `FieldError` announces with `role="alert"`.
- **`button-radio-group`** is a connected radio selection control. Its default selected state is solid `{colors.primary}` with `{colors.primary-foreground}` text; its `soft` selected state uses `{colors.selection-bg}` with `{colors.primary}` text and remains selected on hover. It supports 24/28/32/36px (`xs`/`sm`/`default`/`lg`) heights.
- **Checkbox, switch, slider, select, combobox, toggle, and tabs** keep their existing Base UI keyboard semantics. Checked and selected states require a persistent indicator beyond hover.
- **Compact selection controls separate visible size from pointer target size.** Checkbox and radio indicators are 16×16px, while the slider thumb is 12×12px. Their pseudo-elements expand the pointer targets to 40×32px, 32×32px, and 28×28px respectively, so the visible indicators do not belong to the 24/28/32/36px single-line and icon-control scale. `textarea` is a multi-line input with a 64px minimum height (two default input rows) and grows with its content; its minimum height is likewise outside that scale.
- **`switch`** retains compact visual tracks: `default` is 32×18.4px with a 16px thumb, and `sm` is 24×14px with a 12px thumb. Its `after` pointer target extends 8px above and below the visual track; these tracks are an explicit exception to the general control-height scale.

### Containers and Overlays

- **`card`** groups related content with a 1px `{colors.border}` boundary and `{rounded.lg}` radius, 16px default spacing, and a 12px compact variant.
- **`dialog`** uses `DialogContent → DialogHeader / DialogBody / DialogFooter`, 16px padding, a readable title, and end-aligned footer actions that stack on narrow screens.
- **`sheet`** serves long editing or detail workflows; **popover**, **dropdown**, **context menu**, **command**, and **tooltip** offer local floating choices without obscuring the active task.

### Data and Domain Blocks

- **`table`** is bordered and horizontally scrollable. Its header is 40px high; compact cells preserve readable 14px regular data type, while headers use 14px medium type.
- **`badge`** is 20px high with 8px horizontal padding and holds short, high-emphasis states or counts. The default surface is primary green with primary-foreground text; `secondary`, tinted `destructive`, `outline` (primary border and text), `ghost`, and `link` variants cover the remaining hierarchy.
- **`tag`** is a Badge-derived, static short-text label for low-noise categories, brief metadata, and lightweight state. Its `xs`/`sm`/`default`/`lg`/`xl` heights are 12px, 16px, 20px, 24px, and 28px. It uses soft tinted outlines supporting category colors (`green`/`blue`/`yellow`/`orange`/`purple`/`cyan`/`gray`) plus semantic `info` and `destructive` tones. This is a label exception to the 24–40px control-height scale; every tier retains zero radius and scales padding, gap, and direct SVG dimensions together. Do not put long values in a Tag, and do not use it as a link or button.
- **Choosing `Badge` vs `Tag`.** Pick `Badge` when a short status or counter needs high emphasis; pick `Tag` for static taxonomy, metadata, and soft semantic status labels that should stay quiet alongside dense content.
- **Progress, skeleton, empty, toast, and notification center** match feedback scope. Persistent state must not live only in a temporary toast.
- **MapControls, MapCoordinateStatus, and MapSwitcher** use map-specific floating elevation and retain labels or tooltips.
- **LayerPanel, AttrTable, AttrInspector, and JSONEditor** keep data density, injected labels, overflow handling, and state visibility consistent with the primitives.

### Chat and AI Elements

- **Chat primitives** (`MessageScroller`, `Message`, `Bubble`, `Attachment`, `Marker`) and **`registry/ai-elements/*`** (`Conversation`, `PromptInput`, `Reasoning`, `Plan`, `Tool`, `Task`, `Queue`, `Sources`, `InlineCitation`, `Confirmation`, `CodeBlock`, `Shimmer`) inherit the micro-radius, 1px-border, monospaced contract. Apply `wrap-anywhere` or `wrap-break-word` on message and tool bodies so long coordinates, file paths, and JSON never overflow.
- **Conversation structure.** Compose threads with `MessageScroller` + `Message` + `Bubble` (using `align` and `variant` for speaker and semantic tone), files with `Attachment`, and system notes or dividers with `Marker`.
- **Collapsible process blocks.** Keep `Reasoning`, `Tool`, `Task`, `Plan`, `Queue`, and `Sources` compact with clear status semantics and persistent expand/collapse affordances.
- **Streaming shimmer.** `Shimmer` reuses `@keyframes mapseek-ai-shimmer` from `registry/theme/registry.json` and must preserve `motion-safe` and `forced-colors` fallbacks.

## Do's and Don'ts

### Do

- Use semantic theme tokens and existing primitive variants before adding local styles.
- Keep neighboring controls aligned to one established height and preserve the 4px spacing rhythm.
- Use green only for primary action, current focus, selection, and high-value progress.
- Pair state color with text, an icon, a border, progress, or another structural change.
- Verify light mode, dark mode, keyboard navigation, RTL, narrow widths, overflow, reduced motion, and loading/empty/error states.
- Update the theme, this document, bilingual documentation, and the relevant showcase together when a public visual contract changes.

### Don't

- Do not introduce marketing-page whitespace, hero typography, gradients, glassmorphism, or decorative blur.
- Do not use large consumer-style corner radii (`>= 12px`) on controls, cards, panels, dialogs, menus, or fields; always drive radii through the `--radius` token scale.
- Avoid heavy blurred drop shadows, colored glows, or stacked shadows across nested containers; restrained decorative shadows must remain secondary to 1px borders.
- Do not use primary green for unrelated categories, every chart series, or passive ornament.
- Do not copy color literals into components when a semantic token exists.
- Do not hide essential actions behind an unlabeled icon, hover-only treatment, or color-only affordance.
- Do not duplicate primitive behavior or embed non-injectable product copy and network behavior inside domain blocks.
