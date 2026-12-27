# Mapseek UI

[中文](./README.zh-CN.md) · [Documentation](https://mapseekai.github.io/mapseek-ui/) · [Design Rules](./DESIGN.md) · [Changelog](./CHANGELOG.md)

Mapseek UI is a shadcn source registry for map, GIS, and spatial data applications. It provides 120 installable components across UI primitives, GIS workbench blocks, and AI chat elements, plus a semantic OKLCH theme and shared utilities.

## What is included

- **70 UI primitives (`registry/ui`).** Base UI controls and Tabler Icons covering forms, overlays, navigation, tables, charts, `ColorInput`, `InputNumber`, `JsonViewer`, `Timeline`, `QueryBuilder` (with client-side `matchesQuery` and parameterized SQL `formatQuery`), and base chat elements (`Message`, `Bubble`, `Attachment`, `Marker`, `MessageScroller`, `Trace`).
- **22 GIS and spatial blocks (`registry/blocks`).** Controlled panels built for map workspaces:
  - Map and spatial tools: `MapControls`, `MapSearch`, `MapCoordinateStatus`, `MapSwitcher`, `CrsPicker` (with `CrsCombobox`), `PixelProbe`, `BandStat`, `Toolbox`, `SplitToolPicker`.
  - Layers and styling: `LayerPanel`, `RasterStylePanel` (with `CustomColormapDialog`), `ToggleConfigPopover`.
  - Attributes and schemas: `AttrTable`, `AttrInspector`, `AddFieldForm`, `SchemaForm`, `JsonEditor`, `FilterPanel`.
  - Resources and operations: `ServiceEndpointRow`, `ProcessingTimeline`, `StorageMeter`, `NotificationCenter`.
- **28 AI and chat elements (`registry/ai-elements`).** Composable blocks for AI assistants: `Conversation`, `Message`, `PromptInput`, `Markdown` (`MessageResponse` and `LazyMessageResponse`), `CodeBlock` (on-demand Shiki), `Tool`, `Reasoning`, `ChainOfThought`, `Plan`, `Task`, `Queue`, `Artifact`, `InlineCitation`, `Sources`, `Suggestion`, `Question`, `Confirmation`, `ModelSelector`, `Checkpoint`, `Context`, `FileTree`, `Subagent`, `StackTrace`, `Terminal`, `TestResults`, `Attachments`, `Shimmer`, and `Chat`.

## Capabilities

- **Source-owned installation.** Every item installs as plain TypeScript and CSS source through the shadcn CLI so your team owns styling, behavior, and upgrades directly.
- **Controlled GIS architecture.** Domain blocks accept data and callbacks from your host app instead of bundling map instances, network clients, or state stores. All user-facing copy is injectable through `labels` props.
- **Modular AI rendering.** Chat layout, interactive prompts, Markdown, and syntax highlighting install separately and require no specific AI SDK. Use `MessageResponse` for synchronous SSR Markdown or `LazyMessageResponse` to load the parser only when rich replies appear.
- **Accessible by default.** Built on Base UI with keyboard navigation, focus rings, RTL logical properties, reduced-motion handling, and WCAG AA contrast tokens in light and dark modes.

## Usage

### 1. Register the `@mapseek` registry

Ensure shadcn is initialized in your project (`pnpm dlx shadcn@latest init`), then add `@mapseek` to `components.json`:

```json
{
  "registries": {
    "@mapseek": "https://mapseekai.github.io/mapseek-ui/r/{name}.json"
  }
}
```

### 2. Install theme tokens and components

```bash
pnpm dlx shadcn@latest add @mapseek/theme
pnpm dlx shadcn@latest add @mapseek/button @mapseek/layer-panel
```

Install AI and chat elements only as needed:

```bash
pnpm dlx shadcn@latest add @mapseek/ai-conversation @mapseek/ai-message @mapseek/ai-prompt-input
pnpm dlx shadcn@latest add @mapseek/ai-markdown @mapseek/ai-code-block
```

### 3. Import and render

Primitives install to `@/components/ui`, blocks to `@/components/blocks`, and AI elements to `@/components/ai-elements`:

```tsx
import { Button } from "@/components/ui/button"
import { LayerPanel, type LayerData } from "@/components/blocks/layer-panel"
import { LazyMessageResponse } from "@/components/ai-elements/lazy-markdown"
```

When using `@mapseek/ai-markdown` with Tailwind CSS, add both `@source` entries to your main stylesheet (adjust relative paths to match your stylesheet location):

```css
@source "../node_modules/streamdown/dist/*.js";
@source "../node_modules/@streamdown/cjk/dist/*.js";
```

See the [Vite lazy-loading example](./examples/vite-ai/README.md) for a runnable setup with on-demand Markdown and Shiki highlighting.

## Local development

Requires Node.js `>=20.19` and pnpm `10.14.0`.

```bash
pnpm install
pnpm docs:dev
```

`pnpm docs:dev` starts the documentation site at <http://localhost:3000/> (`/` for English, `/zh-CN` for Chinese).

Common workspace commands:

```bash
pnpm docs:build          # Build registry JSON and static docs site
pnpm lint:all            # Run Biome and Oxlint (@shadcn/lint) checks
pnpm design:lint         # Validate DESIGN.md tokens
pnpm typecheck           # Typecheck workspace and docs app
pnpm registry:validate   # Validate registry manifests
pnpm test                # Run Vitest unit and browser suites
```

## Repository structure

- `registry/`: component, block, AI element, theme, and utility source files.
- `packages/docs/`: Fumadocs documentation site and interactive showcases.
- `examples/`: standalone consumer examples.
- `scripts/`: registry build, validation, and documentation check scripts.

## Third-party notices

Attribution and licenses for adapted upstream components are listed in [THIRD_PARTY_NOTICES.md](./registry/lib/THIRD_PARTY_NOTICES.md) and installed alongside `@mapseek/utils`.
