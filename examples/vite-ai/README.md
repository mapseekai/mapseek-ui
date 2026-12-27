# Lazy-load AI messages in Vite

[中文](./README.zh-CN.md)

Start with a React, Tailwind CSS 4, and Vite 7 or 8 project that already has shadcn initialized. Configure `@mapseek` following the [repository README](../../README.md), or point it at a local registry during development. This example assumes `@/` maps to `src/`. If your project uses another alias, adjust the imports to match.

```sh
pnpm dlx shadcn@4.16.1 add @mapseek/ai-message @mapseek/ai-code-block @mapseek/ai-markdown
```

Replace the demo project's `src/main.tsx` with [main.tsx](main.tsx). Copy the two `@source` directives from [app.css](app.css) into your existing Tailwind stylesheet, adjust the relative paths for that stylesheet's location, and keep your existing theme and Tailwind imports. If your stylesheet is `src/index.css`, update `import "./app.css"` in the entry file to `import "./index.css"`. The demo mounts on `#root`. In a real app, copy only the message rendering code you need.

- If you only need syntax highlighting, install `ai-code-block`. Keep the bundled `code-block-shiki.ts`, which uses the full language alias catalog and Oniguruma. Do not copy the JSON-only showcase alias.
- If you only need Markdown, install `ai-markdown`. Import `LazyMessageResponse` from `lazy-markdown`. On the server and during initial hydration it renders escaped plain text, then loads the parser on the client. For full server-rendered HTML, import `MessageResponse` from `markdown` instead. Static imports of `markdown` in the initial route defeat lazy loading.
- Render plain text with normal React text nodes. The lazy entry shows plain text while loading and does not trigger an outer `Suspense` fallback. If the Markdown chunk fails to download, `LazyMessageResponse` keeps showing readable plain text for current and future updates. Once the network recovers, select `Retry Markdown` to request the chunk again. If a new deployment deleted the old chunk hash, retrying the same URL still fails. Keep an error boundary around rendering failures as usual.

In the demo, the initial branch renders plain text. Switching to Markdown mounts the rich branch on first visit and keeps its state when switching back. To pre-render hidden branches, set `forceMount` on `MessageBranchContent`. Branches already visited still receive prop updates. Importing `MessageResponse` statically causes the bundler to include the parser in the initial graph even before the branch mounts.

## Bundler configuration

Keep your existing Vite configuration. Components rely on dynamic imports and do not patch Shiki source files. Enable gzip or Brotli compression on your static asset server.

- Vite 7 uses Rollup. Do not add Vite 8's `rolldownOptions`.
- Vite 8 uses Rolldown. To cache the Markdown parser in its own chunk, see the [Vite 8 section in AI Markdown](../../packages/docs/content/docs/components/ai-markdown.mdx#vite-8). If you already configure `manualChunks`, do not combine it with `codeSplitting`, because existing chunk groups can stop applying.
- In other bundlers, preserve dynamic import boundaries. Do not force all third-party dependencies into one entry bundle.

### When rich content appears on first paint

Standalone charts, band statistics, JSON editors, and synchronous Markdown pages need their renderers on first paint. Defer mounting behind route splits, dialogs, or tabs when possible. Keep Vite's default chunking unless you have a strict file-size limit or a dedicated caching rule.

If you copied the experimental `consumerGroups` helper, remove its import and `groups` entries from your Vite config and keep your own rules. Pinning `rehype-harden` and `parse5` into one chunk forces entries that only need `rehype-harden` to download `parse5` early. After changing chunk groups, check network requests both on initial page load and on first feature use.

### Removing the unreleased build helper

The unreleased `@mapseek/vite-ai` helper is no longer distributed. If you tested it locally, remove `compactShikiGrammars()` and its import from your Vite config. If you still want the `markdown-parser` chunk group, add it directly from the AI Markdown docs linked above. Delete `mapseek-ai.vite.ts` once nothing references it. Component imports and props do not change.

### Chunk size warnings and host limits

Vite measures uncompressed JS files. Shiki's C++ grammar, Emacs Lisp grammar, and some WASM loader builds can exceed 500 kB. Actual transfer size depends on the requested language and its embedded grammars. Lazy loading does not shrink an individual grammar file and cannot guarantee that every emitted asset fits a host's per-file limit.

When upgrading your bundler or Shiki, record the lockfile versions, rebuild, and inspect every emitted chunk. If your hosting platform enforces a hard per-file limit, check the full build directory in CI. Do not split chunks by internal variable names, string literals, or private package paths.

## Verification

Run `pnpm build` and `pnpm preview`, then inspect network requests on the production build:

1. Initial plain text requests no Shiki grammars, WASM, or Markdown chunks. Selecting `unknown` keeps the raw text visible without downloading the highlighter.
2. Select `c++`, `elisp`, `json`, and `typescript` in turn. Confirm the highlighted output matches the source and re-selecting a loaded language triggers no duplicate download.
3. Reload the page and open only Markdown. Confirm the bold text renders and no Shiki assets download. Switching back and forth reuses the loaded module.
4. Re-check chunk sizes, build warnings, cache groups, and deployment base paths after upgrading Shiki or Vite.
