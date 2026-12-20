# Mapseek UI

面向地图、空间数据和运维界面的 shadcn 源码组件与区块 registry。

## 环境要求

- Node.js `>=20.19`
- pnpm `10.14.0`

## 开发

```bash
pnpm install
pnpm docs:dev
```

`pnpm docs:dev` 会同时启动文档站点和 Showcase：

- 文档站点：<http://localhost:3000/>
- Showcase：<http://localhost:5173/>

常用检查命令：

```bash
pnpm typecheck
pnpm lint
pnpm lint:shadcn
pnpm test
pnpm registry:validate
```

`pnpm lint` 保留 Biome 检查；`pnpm lint:shadcn` 使用 Oxlint 运行 `@shadcn/lint`
设计系统检查，`pnpm lint:all` 依次运行两者。规则配置位于 `.oxlintrc.json`，
目前启用 `shadcn/no-restyle`（组件调用处允许布局类，其他样式应通过组件的
variant/size 或在组件定义中调整；`registry/ui` 是基础组件定义，不受该规则限制）、
`shadcn/no-raw-colors`、`shadcn/no-unknown-classes`（含必要钩子类白名单，
测试文件跳过未知类检查）与 `shadcn/require-static-classes`（覆盖 `registry/blocks`、
`showcase/src` 与 `examples`，避免动态拼接绕过 `no-restyle`；豁免 Base UI 回调、
CSS Modules 与具名 slot className 透传文件），并在 `showcase/src` 与 `examples`
中启用 `shadcn/no-inline-styles`；生成文件和构建产物不参与检查。
检查不会自动修改源码；新增样式应先扩展基础组件的语义属性，再由区块使用。

构建文档站点和 registry：

```bash
pnpm docs:build
```

### 独立验证文档示例

`pnpm verify:examples` 重新生成 registry 和示例源码，然后为每个示例创建独立的
Vite 消费项目。每个项目只安装对应的组件、它的传递依赖以及示例列出的额外依赖。
脚本将示例导出挂到 React 入口，执行 TypeScript 检查和生产构建，完成后清理临时目录。
交互行为需要另行在浏览器中验证。

全量检查会逐个安装依赖。开发时可以指定一个或多个名称，每个名称仍使用独立项目。

```sh
pnpm verify:examples add-field-form attachment ai-markdown
```

## 使用 registry

文档站点发布后，在应用的 `components.json` 中配置 registry：

```json
{
  "registries": {
    "@mapseek": "https://mapseekai.github.io/mapseek-ui/r/{name}.json"
  }
}
```

在线地址：

- 文档站点：<https://mapseekai.github.io/mapseek-ui/>
- Showcase：<https://mapseekai.github.io/mapseek-ui/showcase/>

然后安装组件、区块、主题或工具：

```bash
pnpm dlx shadcn@latest add @mapseek/button
pnpm dlx shadcn@latest add @mapseek/layer-panel
pnpm dlx shadcn@latest add @mapseek/theme
pnpm dlx shadcn@latest add @mapseek/utils
```

## 聊天与 AI 组件

聊天布局、AI 展示和富文本分别安装。下面的名称适用于包含本次改动的 registry 构建。
本地验证时，运行 `pnpm registry:build` 和 `pnpm registry:serve`，把应用中的
`@mapseek` 地址临时指向 `http://127.0.0.1:4174/r/{name}.json`。

```bash
pnpm dlx shadcn@4.16.1 add @mapseek/message @mapseek/bubble
pnpm dlx shadcn@4.16.1 add @mapseek/ai-conversation @mapseek/ai-message @mapseek/ai-prompt-input
pnpm dlx shadcn@4.16.1 add @mapseek/ai-markdown
pnpm dlx shadcn@4.16.1 add @mapseek/ai-question
```

- 按交互需要单独安装 `ai-suggestion`（快捷建议）、`ai-question`（收集回答）、
  `ai-confirmation`（审批）或 `ai-model-selector`（搜索模型）。消费项目提供模型列表、处理回答和审批结果。
- 用 `ai-plan` 展示计划，`ai-task` 展示步骤，`ai-queue` 管理队列视图。
  `ai-artifact` 承载生成结果，`ai-inline-citation` 提供行内来源预览。
  这九项均可独立安装，不要求 AI SDK、Markdown 或 Shiki。
- 浮层和模态框分别读取 `--elevation-popup`、`--elevation-modal`。已有项目可以从
  [主题](registry/theme/registry.json)合并亮暗两套变量，保留本地主题定制。
  对公开浮层内容的组件传入 `className="shadow-none"` 可单独关闭阴影。
- 通用消息放在 `@/components/ui/message`，按 `align` 布局。AI 消息放在
  `@/components/ai-elements/message`，按 `from` 区分角色。两个组件可在同一应用共存。
- 消费项目负责请求、模型、认证、存储和中止生成。将输入交给 `onSubmit`，
  将应用状态传给 `status`，在 `PromptInputSubmit` 上提供 `onStop`。
  文件在提交时编码为 data URL。应用应设置 `accept`、`maxFileSize` 和 `maxFiles`。
- 需要流式 Markdown 时，在 `MessageContent` 内组合 `ai-markdown` 的 `MessageResponse`。
  按[使用说明](packages/docs/content/docs/components/ai-markdown.mdx)配置 Tailwind 扫描路径。
  `ai-code-block` 按需加载 Shiki，`ai-tool` 依赖它。普通消息不引入这些渲染器。
- 首屏只显示纯文本时，从 `@/components/ai-elements/lazy-markdown` 导入
  `LazyMessageResponse`，在需要富文本时再挂载。启用 HTTP 压缩的站点建议沿用默认按需加载。
  Shiki 语法按需加载，个别异步文件可能超过 500 kB。消费项目自行配置分包。
  见[跨项目配置与可运行示例](examples/vite-ai/README.md)。
- [原生聊天组件](registry/ui/registry.json)采用 shadcn Base Lyra。
  [AI 组件](registry/ai-elements/registry.json)基于 Vercel AI Elements 适配，
  使用 Base UI、Tabler 和 Mapseek 设计变量。来源和许可见[第三方声明](registry/lib/THIRD_PARTY_NOTICES.md)。
  安装依赖 `@mapseek/utils` 的组件时，声明随附到 `@lib/mapseek-ui-notices.md`。

### 从 AI Elements 迁移

对照[上游组件目录](https://elements.ai-sdk.dev/api/registry/registry.json)时，请使用 Mapseek 示例中的导入和属性。以下差异会影响直接复制上游 JSX 的项目。

| 组件 | Mapseek 的接入方式 |
| --- | --- |
| Suggestion | `onClick` 接收建议文本。横向滚动使用原生容器。示例中的编辑框需另装 `@mapseek/textarea`。 |
| Question | 用 `prompt`、`options` 和 `textInput` 描述问题。通过 `value` 和 `onValueChange` 控制草稿，`onSubmit` 接收有效回答。 |
| Confirmation | 将应用的审批状态映射为 `state.status`，用 `onDecision` 提交决定。每个请求使用独立的 React key。 |
| Model Selector | 传入 `models`、选中 ID 和 `onValueChange`。用 `logo` 提供本地图标。 |
| Plan、Task | 保留折叠区组合。自定义触发按钮使用 Base UI 的 `render`，避免嵌套按钮。 |
| Queue | 应用维护排序与分组，完成状态只传给 `QueueItem` 的 `completed`。 |
| Artifact | 图标操作使用 `label`，应用负责关闭及恢复面板。示例中的重新打开按钮需另装 `@mapseek/button`。 |
| Inline Citation | 用 `sources` 传入来源。点击或键盘激活后在弹层中切换来源，支持触屏。 |

上游与 Mapseek 默认都写入 `components/ai-elements`。已有同名源码时，先比较目标文件和调用方，避免覆盖本地定制。

## 项目结构

- `registry/`：组件、区块、主题和工具源码。
- `packages/docs/`：文档站点源码。
- `showcase/`：独立 Showcase 源码。
- `scripts/`：registry 构建、校验和文档检查脚本。
