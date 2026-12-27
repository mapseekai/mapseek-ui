# 在 Vite 项目中按需加载 AI 消息

[English](./README.md)

本示例演示如何在已初始化 shadcn 的 React、Tailwind CSS 4 与 Vite 7 或 8 项目中按需加载 Markdown 解析与 Shiki 代码高亮。先按[仓库说明](../../README.zh-CN.md)配置 `@mapseek`。示例假定 `@/` 指向 `src/`。

## 安装组件

```sh
pnpm dlx shadcn@latest add @mapseek/ai-message @mapseek/ai-code-block @mapseek/ai-markdown
```

## 接入入口与样式

用 [main.tsx](main.tsx) 替换 `src/main.tsx`，并将 [app.css](app.css) 中的两条 `@source` 指令复制到项目 Tailwind 样式表（按样式表目录调整相对路径）。如果样式表为 `src/index.css`，将入口中的 `import "./app.css"` 改为 `import "./index.css"`。

- 仅需代码高亮时，只安装 `ai-code-block`，并保留随附的 `code-block-shiki.ts` 以支持完整语言目录与 Oniguruma。
- 仅需 Markdown 时，只安装 `ai-markdown`。从 `lazy-markdown` 导入 `LazyMessageResponse` 可在首次水合时渲染转义原文，再于客户端按需加载解析器；需要首屏完整服务端 HTML 时，从 `markdown` 导入 `MessageResponse`。依赖按需加载的路由不要静态导入 `markdown`。
- 纯文本直接使用 React 文本节点即可。`LazyMessageResponse` 在加载期间持续显示原文，不触发外层 `Suspense` 占位；若分包下载失败，会继续显示可读文本并提供 `Retry Markdown` 重试按钮。

在 [main.tsx](main.tsx) 中，初始分支渲染纯文本，首次切换到 Markdown 时才挂载富文本分支并在切回后保留状态。如需预渲染隐藏分支，在 `MessageBranchContent` 上设置 `forceMount`。

## 构建配置

保留默认的 Vite 配置即可。组件通过动态导入拆分代码块，无需修改 Shiki 源码。建议在静态资源服务器启用 gzip 或 Brotli 压缩。

- Vite 7 使用 Rollup，不要添加 Vite 8 的 `rolldownOptions`。
- Vite 8 使用 Rolldown。如需将 Markdown 解析器单独缓存为独立分包，参考 [AI Markdown 中的 Vite 8 配置](../../packages/docs/content/docs/components/ai-markdown.zh-CN.mdx#vite-8)。不要将 `codeSplitting` 与已有的 `manualChunks` 同时配置。
- 其他打包器应保留动态导入边界，避免将所有第三方依赖打入单个首屏文件。
- Vite 按未压缩体积检查 JS 分包。部分 Shiki 语法（如 C++、Emacs Lisp）及 WASM 加载器可能超过 500 kB，升级 Vite 或 Shiki 后请对照托管平台限制复查产物大小。

## 验证

运行 `pnpm build` 和 `pnpm preview`，检查生产构建的网络请求：

1. 初始纯文本不请求 Shiki 语法、WASM 或 Markdown 分包。点击 `unknown` 后原文保持可见且不下载高亮引擎。
2. 依次选择 `c++`、`elisp`、`json` 和 `typescript`，确认高亮与源码一致且重复选择已加载语言不重复下载。
3. 刷新后只打开 Markdown，确认加粗排版生效且未下载 Shiki，反复切换复用已加载模块。
