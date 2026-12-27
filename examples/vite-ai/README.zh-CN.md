# 在 Vite 项目中按需加载 AI 消息

[English](./README.md)

基于已初始化 shadcn 的 React、Tailwind CSS 4 与 Vite 7 或 8 项目。先按[仓库说明](../../README.zh-CN.md)配置 `@mapseek`，本地开发时可指向本机 registry。示例假定 `@/` 指向 `src/`，如果项目使用其他别名，同步调整导入路径。

```sh
pnpm dlx shadcn@4.16.1 add @mapseek/ai-message @mapseek/ai-code-block @mapseek/ai-markdown
```

用 [main.tsx](main.tsx) 替换演示项目的 `src/main.tsx`。把 [app.css](app.css) 中的两条 `@source` 加到项目现有的 Tailwind 样式表中，按样式表所在目录调整相对路径，同时保留原有主题和 Tailwind 导入。如果样式表是 `src/index.css`，把入口里的 `import "./app.css"` 改为 `import "./index.css"`。示例挂载到 `#root`，实际应用只需复制消息渲染部分。

- 只需要代码高亮时，仅安装 `ai-code-block`。保留随附的 `code-block-shiki.ts`，它包含完整语言别名目录和 Oniguruma。不要复制 Showcase 里仅支持 JSON 的别名文件。
- 只需要 Markdown 时，仅安装 `ai-markdown`。从 `lazy-markdown` 单独导入 `LazyMessageResponse`。服务端和首次水合时显示转义后的原文，水合后再加载解析器。需要完整服务端 HTML 时，继续从 `markdown` 导入 `MessageResponse`。在首屏静态导入 `markdown` 会让懒加载失效。
- 纯文本直接用 React 文本节点即可。按需入口在加载期间显示原文，不触发外层 `Suspense` 占位。Markdown 分包下载失败时，`LazyMessageResponse` 会继续显示可读原文，包括后续更新。网络恢复后点击 `Retry Markdown` 重新请求分包。如果新部署已删除旧分包文件，重试原地址仍会失败。应用仍需使用错误边界处理渲染异常。

示例中初始分支只渲染纯文本。首次切到 Markdown 时才挂载富文本分支，切回后保留状态。需要在隐藏分支中预先渲染时，给 `MessageBranchContent` 设置 `forceMount`。已访问过的分支仍会收到属性更新。如果静态导入 `MessageResponse`，即使分支尚未挂载，打包器也会把解析器打入首屏依赖图。

## 消费项目的构建配置

保留应用原有的 Vite 配置。组件通过动态导入按需加载，无需修改 Shiki 源码。建议在静态资源服务器启用 gzip 或 Brotli 压缩。

- Vite 7 使用 Rollup，不要添加 Vite 8 的 `rolldownOptions`。
- Vite 8 使用 Rolldown。需要单独缓存 Markdown 解析器时，参考 [AI Markdown 中的 Vite 8 配置](../../packages/docs/content/docs/components/ai-markdown.zh-CN.mdx#vite-8)。如果已有 `manualChunks`，不要同时配置 `codeSplitting`，否则原有分组可能失效。
- 其他打包器应保留动态导入边界，不要把所有第三方依赖强制合并到单个首屏文件。

### 首屏即需完整渲染的场景

独立图表、波段统计、JSON 编辑器和同步 Markdown 页面在首屏就需要各自渲染器。尽量在路由、弹窗或标签页入口延迟挂载。除非有明确的单文件体积限制或独立缓存需求，否则保留 Vite 默认分包即可。

如果此前复制过试用版 `consumerGroups`，从 Vite 配置中移除该导入和对应的 `groups` 配置，保留项目原有规则。把 `rehype-harden` 和 `parse5` 绑定到同一分包会让只用到前者的入口提前下载后者。调整分组后，分别检查首次打开页面和首次触发功能时的网络请求。

### 移除未发布的构建助手

未发布的 `@mapseek/vite-ai` 不再分发。本地试用过的项目请从 Vite 配置移除 `compactShikiGrammars()` 及对应导入。如果仍需 `markdown-parser` 分组，按上面的 AI Markdown 文档直接写入配置。确认无其他引用后删除 `mapseek-ai.vite.ts`。组件导入和属性无需改动。

### 体积告警与托管限制

Vite 按压缩前体积检查 JS 文件。Shiki 的 C++、Emacs Lisp 语法以及部分版本的 WASM 加载器可能超过 500 kB。实际传输体积取决于请求的语言及其嵌入依赖。按需加载不会缩小单个语法文件，也不能保证所有产物都低于托管平台上限。

升级打包器或 Shiki 时，记录锁文件版本，重新构建并检查每个输出文件。若托管平台有硬性单文件上限，在应用 CI 中按上限校验整个构建目录。不要按内部变量名、字符串字面量或包内私有路径来拆分文件。

## 验证

运行 `pnpm build` 和 `pnpm preview`，在生产构建上检查网络请求：

1. 初始纯文本不请求 Shiki 语法、WASM 和 Markdown 分包。点击 `unknown` 后原文保持可见，不下载高亮引擎。
2. 依次选择 `c++`、`elisp`、`json` 和 `typescript`，确认高亮结果与源码一致，重复选择已加载语言不重复下载。
3. 刷新后只点开 Markdown，确认加粗排版正常且未下载 Shiki。反复切换时复用已加载模块。
4. 升级 Shiki 或 Vite 后，复查分包大小、构建告警、缓存分组和部署子路径。
