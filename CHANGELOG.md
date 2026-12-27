# Changelog

[中文更新日志](./CHANGELOG.zh-CN.md)

Mapseek UI is distributed through GitHub Pages and the shadcn registry. Version numbers match Git tags.

## [0.1.7] - 2026-12-27

### Changed

- **English-first documentation.** Switched the default documentation site locale from Chinese to English at `/` and moved Chinese pages to `/zh-CN` (`*.zh-CN.mdx` and `meta.zh-CN.json`). Switched `README.md`, `CHANGELOG.md`, and `examples/vite-ai/README.md` to English by default with companion `README.zh-CN.md`, `CHANGELOG.zh-CN.md`, and `examples/vite-ai/README.zh-CN.md` files. Set showcase demo default `locale` props to `"en"`.
- **Documentation copy and parity.** Rewrote headings in sentence case, split semicolon-joined prose, replaced boilerplate demo descriptions, and removed unused label exports from `dialog.mdx`. Backfilled `0.1.3` and `0.0.1` in both changelog files and synced drifted `border`, `border-strong`, and `input` frontmatter tokens in `DESIGN.zh-CN.md` with `DESIGN.md`.
- **Docs tooling and tests.** Updated `docs-check-utils`, `check-docs-i18n`, `check-docs-examples`, `docs-visual-qa`, and Vitest suites to validate English default routes and `.zh-CN.mdx` pairs.

## [0.1.6] - 2026-12-27

### Added

- **Query Builder.** Added composable query builder primitives (`QueryBuilder`, `QueryBuilderGroup`, `QueryBuilderRuleList`, `QueryBuilderRule`, `QueryBuilderConnector`, `QueryBuilderCombinator`, `QueryBuilderNegate`, `QueryBuilderField`, `QueryBuilderOperator`, `QueryBuilderValue`, `QueryBuilderAddRule`, `QueryBuilderAddGroup`, `QueryBuilderRemove`) with client-side record matching (`matchesQuery`) and multi-dialect parameterized SQL output (`formatQuery`). Built on Base UI, Popover, and Select, with third-party attribution, bilingual docs, showcase demos, and unit tests.

### Fixed

- **AI Attachments and Attachment.** Stopped `AI Attachments` from overwriting the underlying `data-slot`, which dropped card padding, mismatched list item sizing, and triggered whole-card hover highlights. Fixed vertical `Attachment` thumbnails being overridden by horizontal width classes.

## [0.1.5] - 2026-12-26

### Added

- **Timeline.** Added timeline primitives (`Timeline`, `TimelineItem`, `TimelineHeader`, `TimelineDate`, `TimelineTitle`, `TimelineIndicator`, `TimelineSeparator`, `TimelineContent`) supporting vertical and horizontal layouts, `default`, `icon`, and `dot` indicator variants, Base UI `render` composition, and RTL layout, along with bilingual docs, showcase demos, and unit tests.

## [0.1.4] - 2026-12-26

### Fixed

- **AttrTableSheet.** Opens at 40% of the actual viewport height on first mount. Resizing the window keeps the dragged height, and leaving fullscreen restores it within the current viewport cap.
- **BandStat.** Aligns x-axis ticks with bin midpoints, preserves small numeric deltas at large offsets, and avoids arithmetic overflow on extreme signed values. Tooltips show both the pixel range and count on keyboard focus or hover.

## [0.1.3] - 2026-12-25

### Added

- **Trace.** Added `registry/ui/trace.tsx` (`Trace`, `TraceLine`, `TraceIcon`, `TraceTitle`, `TraceDescription`, `TraceCollapsible`, `TraceCollapsibleTrigger`, `TraceCollapsibleContent`) with semantic typography tokens, Tabler icons, running shimmer animation, `motion-reduce` support, logical directional styles, bilingual docs, demos, and tests.

### Changed

- **AI components.** Rebuilt `Model Selector` on shadcn Base UI `DropdownMenu` and `InputGroup`. Updated `checkpoint`, `confirmation`, `message`, `prompt-input`, `attachments`, and `file-tree` to compose local UI primitives. Moved `queue`, `plan`, `reasoning`, `sources`, `task`, `chain-of-thought`, `tool`, `subagent`, `stack-trace`, and `test-results` onto `Trace`.
- **Border contrast.** Lightened `--border`, `--input`, `--border-strong`, and `--sidebar-border` in light and dark themes to match shadcn/ui lightness, and updated `DESIGN.md` and generated theme CSS.
- **Checkable menu items.** Removed persistent green backgrounds from checked items in `DropdownMenu`, `ContextMenu`, `Select`, `Combobox`, `Command`, and `SplitToolPicker`. Kept the `text-primary` checkmark and neutral `bg-accent/50` hover and highlight state.
- **SchemaForm, Toolbox, and RasterStylePanel.** Replaced native `<input type="number">` fields in `SchemaForm` and `Toolbox` with `InputNumber` (passing through `autoComplete`). Added a `%` suffix to `RasterStylePanel` percentile stretch inputs and split NoData into a type `Select` (`none`, custom value, `NaN`, `Inf`, `-Inf`) plus `InputNumber`.
- **Docs site.** Trimmed the home and theming pages and removed the radius switcher (`4px / 3px / 0px`) from the demo preview toolbar.

### Fixed

- Fixed font-size inheritance in `Trace`, `TraceCollapsibleContent`, and `TraceCollapsibleTrigger`, duplicate arrows in `Sources`, and leftover card borders in demos.
- Fixed checkmarks turning dark on hover or focus in `Command`, `DropdownMenu`, and `ContextMenu`.
- Fixed `RadioGroup` default layout to stack vertically with `grid w-full gap-2`.

## [0.1.2] - 2026-12-25

### Changed

- **Menu selection and spacing.** Aligned `DropdownMenuCheckboxItem`, `DropdownMenuRadioItem` (default variant), `ContextMenuCheckboxItem`, `ContextMenuRadioItem`, and `SelectItem` with `ComboboxItem` (`bg-selection-bg`, `text-primary`, and `text-primary` checkmark). Added `flex flex-col gap-0.5` (2px) to lists and groups in `DropdownMenu`, `ContextMenu`, `Select`, and `Combobox` so hovered rows do not bleed into adjacent selected rows.
- **Small control radius.** Set the `xs` tier of `Button`, `IconButton`, `Input`, and `Select` back to `rounded-md` (4px) and updated `DESIGN.md` and `DESIGN.zh-CN.md`.

### Fixed

- **ColorPicker percentage input.** Widened `PercentageInput` to `w-16`, added `pe-5` for `%`, and applied `font-mono tabular-nums` with `focus-visible:z-10` so `100%` is not clipped by adjacent inputs or focus rings.
- **Switch thumb alignment.** Changed the `default` track height from `18.4px` to `18px` to eliminate the subpixel offset that pushed the thumb downward.

## [0.1.1] - 2026-12-25

### Changed

- **Overlay and container borders.** Standardized `Dialog`, `AlertDialog`, `Popover`, `DropdownMenu`, `ContextMenu`, `Select`, `Command`, and `Card` outer borders to `border border-border` (removing the double border on `DialogContent variant="panel"`) to match `HoverCard`, `Sheet`, `Toast`, and `Table`.
- **Radii and CardTabs.** Aligned `CardTabs` active styling with `Tabs`, standardized `Card`, `Dialog`, `AlertDialog`, `Command`, and `Table` to `rounded-lg`, `Badge` to `rounded-sm`, and `xs` `Button`, `IconButton`, `Input`, and `Select` controls to `rounded-sm`.
- **Expanded vs selected state.** Set `aria-expanded` and default hover states in `Button`, `Menubar`, `Accordion`, `TableRow`, `Sidebar`, `SplitToolPicker`, and `ToggleConfigPopover` to neutral `bg-accent/50`, keeping `bg-selection-bg` and `text-primary` for persistent selection.
- **Focus rings, invalid states, and reduced motion.** Replaced hardcoded `ring-3` and `ring-[3px]` classes with `ring-(length:--focus-ring-width)`. Added symmetric light and dark `aria-invalid` styles to `NativeSelect`, `Select`, `RadioGroup`, `ButtonRadioGroup`, `Toggle`, `IconButton`, and `InputOTP`, and added `motion-reduce` handling to overlays, `Skeleton`, and `Switch`.
- **ConfirmDialog.** Rebuilt `ConfirmDialog` on `AlertDialog` so it exposes `role="alertdialog"`.

### Fixed

- **UI primitives.** Stopped `FormItem`, `FormLabel`, and `FormControl` from overwriting child `data-slot` attributes (which broke `Field` and `InputGroup` composition). Fixed `Alert` icon grid alignment and added `info`, `success`, and `warning` variants. Fixed `NavigationMenuTrigger` chevron rotation, `TabsTrigger variant="line"` border shadow bleed, `ComboboxContent` `z-3000` z-index overflow, `InputGroupButton size="sm"` height overflow, and `NativeSelect` width stretching. Fixed `aria-hidden` wrapping `sr-only` inside `BreadcrumbEllipsis` and `PaginationEllipsis`, keyboard focus rings and labels on `ColorPicker` Hue and Opacity sliders, `aria-live` feedback in icon-only `CopyButton`, and hover bleed on `TableHeader` rows.
- **AI elements and GIS blocks.** Merged `ChainOfThought` into one `<Collapsible>` to fix ARIA bindings. Added keyboard focus rings to `FileTree`, `LazyMarkdown`, `Subagent`, `TestResults`, and `StackTrace`, distinct icons for `Subagent`, `role="progressbar"` for `TestResults`, and `aria-busy` for `Terminal`. Moved `MapControls` tooltips to a portal so parent containers do not clip them. Added injectable `sqlLabel` and `sqlPlaceholder` props to `FilterPanel`, applied `tabular-nums` and `text-label-md` to `ProcessingTimeline`, `FilterPanel`, `LayerGroup`, and `CustomColormapEditor`, removed duplicate native `title` attributes from `AttrInspector` and `ServiceEndpointRow`, and added RTL logical properties and `data-slot` attributes.
- **Documentation.** Updated outdated type-scale and radius tables in `DESIGN.md` and `DESIGN.zh-CN.md`, documented new localization and variant props, and regenerated the API catalog and theme assets.

## [0.1.0] - 2026-12-24

### Breaking changes

- **Removed `sonner`.** Upstream shadcn/ui Base UI standardized on `toast`. Use `@mapseek/toast` instead.
- **Consolidated GIS blocks (32 down to 22).** Merged `custom-colormap` into `@mapseek/raster-style-panel` (`CustomColormapDialog`) and `coordinate-system-combobox` into `@mapseek/crs-picker` (`CrsCombobox`).
- **Removed redundant blocks.** Removed `app-top-bar`, `geojson-view`, `layer-editor-group`, `layer-style-editor`, `loading-screen`, `number-range-input`, `placeholder-glyph`, `resource-detail-drawer`, `resource-grid`, `resource-status`, `stat-strip`, `style-color-input`, `style-filter-editor`, `style-function-editor`, and `toolbar`.
- **Refactored `toolbox`.** Switched to `renderDetail?: (tool: ToolboxTool) => ReactNode` and `canRun?: boolean`.
- **Removed the legacy `showcase` app.** Previews and source code now live in `packages/docs`.

### Added

- **UI primitives.** Added `form`, `input-otp`, `resizable`, `sidebar`, and `toast`.
- **AI elements.** Added `ai-chain-of-thought`, `ai-chat`, `ai-checkpoint`, `ai-context`, `ai-file-tree`, `ai-stack-trace`, `ai-subagent`, `ai-terminal`, and `ai-test-results`, grouped under "AI & Chat" in the docs.
- **Adaptive `InputNumber` controls.** Added `controls?: "auto" | "inline" | "compact" | "stacked" | "none"` (default `"auto"`). Widths `>= 140px` show inline `− / +`, `84px–139px` show compact inline `− / +`, and `< 84px` stack `+ / −`.
- **`HoverCardContent` variants.** Added `variant?: "default" | "flush"` to match `PopoverContent`.
- **`NotificationCenter` filtering.** Added optional `timestamp`, `all`, `filterEmptyTitle`, and `filterEmptyDescription` props, status filter tabs, and failure badges.

### Changed and fixed

- **Visual updates.** Reworked the `NotificationCenter` header, filter bar, notification rows, and skeleton. Aligned `AI Context` (`flush` layout, full-width dividers, muted footer) and `AI Message` / `AI Conversation` radii with Vercel AI Elements and shadcn. Added `aria-expanded` and `data-popup-open` active highlights and `bg-card` to `Menubar`. Adjusted `MapSwitcher` grid gaps and `SchemaForm` badge radii. Fixed hover ghosting in `BandStat` and `ChartTooltip`.
- **Accessibility and runtime fixes.** Removed nested `<button>` hydration errors in `StackTrace` and shared one `<Collapsible>` for `aria-controls`. Fixed React controlled/uncontrolled warnings when passing `defaultValue` to `InputOTP`. Changed `InputGroupAddon` to `<div role="group">` so buttons are not nested inside `role="button"`. Fixed blank date pickers on first open in `AddFieldForm` and `AttrInspector`, duplicate keys in `MapSwitcherShowcase` and `CrsPickerShowcase`, and horizontal overflow on narrow mobile screens in the `Tabs` demo.
- **Engineering and docs.** Added automated API catalog generation and bilingual docs checks across Biome, Oxlint, TypeScript, and Vitest.

## [0.0.2] - 2026-08-05

- Published the initial stable registry and GitHub Pages documentation site.

## [0.0.1] - 2026-08-09

- Published the initial Mapseek UI documentation and registry setup.
