# Lazy-load AI messages in Vite

[中文](./README.zh-CN.md)

This example shows how to load Markdown and Shiki syntax highlighting on demand in a React, Tailwind CSS 4, and Vite 7 or 8 project initialized with shadcn. Configure `@mapseek` following the [repository README](../../README.md). The code assumes `@/` maps to `src/`.

## Install components

```sh
pnpm dlx shadcn@latest add @mapseek/ai-message @mapseek/ai-code-block @mapseek/ai-markdown
```

## Wire the entry and styles

Replace `src/main.tsx` with [main.tsx](main.tsx) and copy both `@source` directives from [app.css](app.css) into your Tailwind stylesheet, adjusting relative paths for that stylesheet's directory. If your stylesheet is `src/index.css`, update `import "./app.css"` in the entry file to `import "./index.css"`.

- Install only `ai-code-block` if you only need syntax highlighting. Keep the installed `code-block-shiki.ts` for the full language catalog and Oniguruma.
- Install only `ai-markdown` if you only need Markdown. Import `LazyMessageResponse` from `lazy-markdown` so initial hydration renders escaped plain text and loads the parser on the client. Import `MessageResponse` from `markdown` when you need full server-rendered HTML on first paint. Avoid statically importing `markdown` on routes that rely on lazy loading.
- Render plain text with normal React text nodes. `LazyMessageResponse` keeps showing plain text while loading without triggering an outer `Suspense` fallback. If the chunk fails to download, it keeps displaying readable text and offers a `Retry Markdown` button to retry once connectivity returns.

In [main.tsx](main.tsx), the initial branch renders plain text and mounts the rich Markdown branch on first visit, retaining state when switching back. Set `forceMount` on `MessageBranchContent` if hidden branches must render ahead of time.

## Bundler configuration

Keep your default Vite configuration. Dynamic imports handle code splitting without patching Shiki. Enable gzip or Brotli compression on your static asset server.

- Vite 7 uses Rollup. Do not add Vite 8's `rolldownOptions`.
- Vite 8 uses Rolldown. To cache the Markdown parser in a dedicated chunk, follow the [Vite 8 section in AI Markdown](../../packages/docs/content/docs/components/ai-markdown.mdx#vite-8). Do not combine `codeSplitting` with an existing `manualChunks` setting.
- Keep dynamic import boundaries in other bundlers instead of collapsing all third-party dependencies into one entry bundle.
- Vite reports uncompressed JS sizes. Some Shiki grammars (such as C++ and Emacs Lisp) and WASM loaders can exceed 500 kB. Check emitted chunk sizes against your hosting limits after upgrading Vite or Shiki.

## Verification

Run `pnpm build` and `pnpm preview`, then inspect network requests:

1. Initial plain text requests no Shiki grammars, WASM, or Markdown chunks. Selecting `unknown` keeps raw text visible without loading the highlighter.
2. Select `c++`, `elisp`, `json`, and `typescript` in turn. Confirm highlighting matches the source and re-selecting a loaded language triggers no extra request.
3. Reload and open only Markdown. Confirm bold formatting renders and no Shiki assets download. Switching back and forth reuses the loaded module.
