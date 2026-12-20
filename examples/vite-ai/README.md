# 在 Vite 项目按需加载 AI 消息

使用已初始化 shadcn 的 React、Tailwind CSS 4 和 Vite 7 或 8 项目。先按[仓库说明](../../README.md)配置 `@mapseek`，本地开发可指向本机 registry。示例假定 `@/` 对应 `src/`。其他别名请同步调整导入。

```sh
pnpm dlx shadcn@4.16.1 add @mapseek/ai-message @mapseek/ai-code-block @mapseek/ai-markdown
```

用 [main.tsx](main.tsx) 替换演示项目的 `src/main.tsx`。将 [app.css](app.css) 中的两条 `@source` 加到项目现有的 Tailwind 样式表，按样式表位置调整相对路径，并保留已有主题和 Tailwind 导入。如果样式表是 `src/index.css`，把入口中的 `import "./app.css"` 改成 `import "./index.css"`。示例使用 `#root` 挂载点。实际应用可以只复制消息渲染部分。

- 只需要代码高亮时，仅安装 `ai-code-block`。保留随附的 `code-block-shiki.ts`，它使用完整的语言及别名目录和 Oniguruma。不要复制 Showcase 的 JSON 专用别名。
- 只需要 Markdown 时，仅安装 `ai-markdown`。`LazyMessageResponse` 从 `lazy-markdown` 单独导入。服务端和首次水合时显示转义后的原文，水合后再加载解析器。需要完整服务端 HTML 的页面继续从 `markdown` 导入 `MessageResponse`。首屏静态导入同一模块会使懒加载失效。
- 纯文本仍可直接用 React 文本节点。按需入口在加载期间直接显示原文，不触发外层 `Suspense` 的占位。Markdown 模块下载失败时，`LazyMessageResponse` 会保留可读的原文，后续更新仍会显示。网络恢复后，点击 `Retry Markdown` 重新请求模块。若部署已删除旧版本分包，重试同一地址仍会失败。应用仍可使用错误边界处理渲染错误。

示例中，初始分支只显示原文。第一次切到 Markdown 才挂载富文本分支，切回后仍保留组件状态。需要在隐藏分支中预渲染内容时，可在 `MessageBranchContent` 上设置 `forceMount`。已经访问过的分支仍会接收属性更新。若直接静态导入 `MessageResponse`，即使分支尚未挂载，打包器也会把解析器放进静态依赖。

## 消费项目的构建配置

保留应用原有的 Vite 配置。组件使用动态导入，不需要改写 Shiki 源码。建议在静态资源服务器启用 gzip 或 Brotli。

- Vite 7 使用 Rollup。不要添加 Vite 8 的 `rolldownOptions`。
- Vite 8 使用 Rolldown。如需单独缓存 Markdown 解析器，可参考 [Markdown 示例](../../packages/docs/content/docs/components/ai-markdown.mdx#vite-8)。若已有 `manualChunks`，不要叠加 `codeSplitting`，否则原分组可能失效。
- 其他打包器请保留动态导入边界。不要把所有第三方依赖强制合并进同一个首屏文件。

### 首屏就要显示完整内容时

独立图表、波段统计、JSON 编辑器和同步 Markdown 页面在首屏就需要各自的渲染器。优先在业务路由、弹窗或标签页入口延迟挂载。保留 Vite 默认分包，除非有明确的单文件限制或独立缓存需求。

如果复制过本次试用的 `consumerGroups`，请从 Vite 配置中移除该导入和对应的 `groups` 条目，保留项目原有规则。把 `rehype-harden` 和 `parse5` 固定到同一文件，会让只用到前者的入口提前下载后者。调整分组后，请分别检查首次打开页面和首次使用功能时的资源请求。

### 迁移试用版构建助手

本次未发布的 `@mapseek/vite-ai` 不再分发。已在本地试用的项目请从 Vite 配置移除 `compactShikiGrammars()` 和对应导入。若仍需 `markdownParserGroup`，按上面的 Markdown 示例把 `markdown-parser` 分组追加到现有配置。确认没有其他引用后再移除 `mapseek-ai.vite.ts`。组件导入和属性无需改动。

### 体积告警与部署限制

Vite 检查压缩前的 JS 文件。Shiki 的 C++、Emacs Lisp 语法和部分版本的 WASM 加载器可能超过 500 kB。实际请求随语言及嵌入依赖变化。按需加载不会减小单个语法文件，也不能保证所有文件满足托管平台的限制。

升级打包器或 Shiki 时，记录锁文件中的版本，重新构建并检查每个文件。若托管平台有硬性上限，在应用 CI 按其限制验证整个产物目录。不要依赖源码中的变量名、字符串格式或包内路径来切割文件。

## 验证

执行 `pnpm build`、`pnpm preview`，检查生产构建的网络请求。

1. 初始纯文本不请求语法、WASM 和 Markdown。点击 unknown 后原文仍可见，无需下载高亮引擎。
2. 分别选择 c++、elisp、json 和 typescript。确认高亮和源码一致，重复选择已加载语言不重复下载。
3. 刷新后只点 Markdown，确认“图层”加粗，且没有下载 Shiki。再次切换应复用已加载模块。
4. 在更新 Shiki 或 Vite 后复查分包大小和构建警告。检查已有缓存分组和部署子路径。
