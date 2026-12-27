# Mapseek UI

[中文](./README.zh-CN.md) · [Documentation](https://mapseekai.github.io/mapseek-ui/) · [Changelog](./CHANGELOG.md)

Mapseek UI is a shadcn source registry of UI primitives, GIS workbench blocks, and AI chat components for map and spatial data applications.

## Requirements

- Node.js `>=20.19`
- pnpm `10.14.0`

## Local development

```bash
pnpm install
pnpm docs:dev
```

`pnpm docs:dev` starts the documentation site at <http://localhost:3000/>. English is served at `/` and Chinese at `/zh-CN`.

Common checks:

```bash
pnpm typecheck
pnpm lint
pnpm lint:shadcn
pnpm test
pnpm registry:validate
```

`pnpm lint` runs Biome. `pnpm lint:shadcn` runs `@shadcn/lint` through Oxlint, and `pnpm lint:all` runs both in sequence. Rules live in `.oxlintrc.json`:

- `shadcn/no-restyle` allows layout classes at component call sites and requires visual styling to live in component variants, sizes, or `registry/ui` definitions.
- `shadcn/no-raw-colors` blocks raw color literals where semantic tokens exist.
- `shadcn/no-unknown-classes` checks utility classes against an allowlist of required hook classes and skips test files.
- `shadcn/require-static-classes` covers `registry/blocks`, `packages/docs/src/showcases`, and `examples` so dynamic class strings do not bypass `no-restyle`. Base UI callbacks, CSS Modules, and named slot pass-through files are exempt.
- `shadcn/no-inline-styles` applies to `packages/docs/src/showcases` and `examples`.

Generated files and build artifacts are excluded from linting. None of these checks modify source files. When a block needs a new visual style, extend the primitive's semantic props first and consume them from the block.

Build the documentation site and registry output:

```bash
pnpm docs:build
```

### Verify documentation examples in isolation

`pnpm verify:examples` rebuilds the registry and showcase sources, then creates a temporary Vite project for each example. Each project installs only the target component, its transitive dependencies, and the extra packages listed for that example. The script mounts the example export in a React entry, runs TypeScript checking and a production build, and deletes the temporary directory afterward. Interactive behavior requires separate browser verification.

A full run installs dependencies for every example. During development, pass one or more names to check only those examples in isolated projects:

```sh
pnpm verify:examples add-field-form attachment ai-markdown
```

## Install from the registry

Add the `@mapseek` registry to your application's `components.json`:

```json
{
  "registries": {
    "@mapseek": "https://mapseekai.github.io/mapseek-ui/r/{name}.json"
  }
}
```

Then install primitives, blocks, theme tokens, or utilities:

```bash
pnpm dlx shadcn@latest add @mapseek/button
pnpm dlx shadcn@latest add @mapseek/layer-panel
pnpm dlx shadcn@latest add @mapseek/theme
pnpm dlx shadcn@latest add @mapseek/utils
```

## Chat and AI components

Chat layouts, AI activity elements, and rich Markdown renderers are installed as separate items. To test against a local build, run `pnpm registry:build` and `pnpm registry:serve`, then point `@mapseek` in `components.json` to `http://127.0.0.1:4174/r/{name}.json`.

```bash
pnpm dlx shadcn@4.16.1 add @mapseek/message @mapseek/bubble
pnpm dlx shadcn@4.16.1 add @mapseek/ai-conversation @mapseek/ai-message @mapseek/ai-prompt-input
pnpm dlx shadcn@4.16.1 add @mapseek/ai-markdown
pnpm dlx shadcn@4.16.1 add @mapseek/ai-question
```

- Install `ai-suggestion` (quick prompts), `ai-question` (structured input), `ai-confirmation` (approval), or `ai-model-selector` (searchable picker) only when your UI uses them. Your application supplies the model list and handles submitted answers and approvals.
- Use `ai-plan` for plans, `ai-task` for step lists, `ai-queue` for queues, `ai-artifact` for generated outputs, and `ai-inline-citation` for inline source previews. None of these nine items require the AI SDK, Markdown, or Shiki.
- Popups read `--elevation-popup` and modals read `--elevation-modal`. Existing apps can merge light and dark variables from [the theme registry](registry/theme/registry.json) without losing local overrides. Pass `className="shadow-none"` to an exposed popup content slot to remove its shadow.
- General chat messages live in `@/components/ui/message` and align with `align`. AI messages live in `@/components/ai-elements/message` and distinguish roles with `from`. Both can coexist in the same app.
- Your application owns network requests, model calls, authentication, storage, and cancellation. Handle input in `onSubmit`, pass request state to `status`, and wire cancellation through `PromptInputSubmit`'s `onStop`. Files encode as data URLs on submit, so configure `accept`, `maxFileSize`, and `maxFiles`.
- For streaming Markdown, place `MessageResponse` from `ai-markdown` inside `MessageContent` and add the Tailwind `@source` paths documented in [AI Markdown](packages/docs/content/docs/components/ai-markdown.mdx). `ai-code-block` loads Shiki on demand and `ai-tool` depends on it. Plain text messages do not pull in either renderer.
- When initial messages are plain text, import `LazyMessageResponse` from `@/components/ai-elements/lazy-markdown` so the Markdown parser loads only when needed. Sites with HTTP compression can keep the default lazy loading. Shiki loads grammars on demand, and some async grammar chunks exceed 500 kB. Configure chunking in your app bundler as needed. See the [Vite lazy-loading example](examples/vite-ai/README.md).
- [Core chat primitives](registry/ui/registry.json) follow shadcn Base Lyra. [AI elements](registry/ai-elements/registry.json) adapt Vercel AI Elements to Base UI, Tabler icons, and Mapseek tokens. See [third-party notices](registry/lib/THIRD_PARTY_NOTICES.md) for attribution and licenses. Any component that depends on `@mapseek/utils` installs that notice file to `@lib/mapseek-ui-notices.md`.

### Migrating from Vercel AI Elements

When adapting examples from the [upstream registry](https://elements.ai-sdk.dev/api/registry/registry.json), follow the Mapseek imports and props. These differences affect projects that copy upstream JSX directly:

| Component | Mapseek integration |
| --- | --- |
| Suggestion | `onClick` receives the suggestion text. Horizontal scrolling uses a native container. The demo input requires `@mapseek/textarea`. |
| Question | Describe questions with `prompt`, `options`, and `textInput`. Control draft state with `value` and `onValueChange`, and receive valid answers in `onSubmit`. |
| Confirmation | Map application approval state to `state.status` and handle decisions in `onDecision`. Give each request a unique React key. |
| Model Selector | Pass `models`, the selected ID, and `onValueChange`. Provide local icons through `logo`. |
| Plan, Task | Keep collapsible composition. Use Base UI's `render` prop for custom triggers instead of nesting buttons. |
| Queue | Manage sorting and grouping in your application. Pass completion state only to `QueueItem`'s `completed` prop. |
| Artifact | Icon actions require `label`, and your application handles closing and reopening the panel. The demo reopen button requires `@mapseek/button`. |
| Inline Citation | Pass sources through `sources`. Click or keyboard activation opens the popover to switch sources, including on touch devices. |

Both upstream AI Elements and Mapseek write to `components/ai-elements` by default. If you already have files there, diff the target paths and callers before installing so you do not overwrite local edits.

## Repository layout

- `registry/`: component, block, theme, and utility source files.
- `packages/docs/`: documentation site and showcase source files (`packages/docs/src/showcases/`).
- `scripts/`: registry build, validation, and documentation check scripts.
- `examples/`: standalone consumer examples.
