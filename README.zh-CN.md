# Mapseek UI

[English](./README.md) · [在线文档](https://mapseekai.github.io/mapseek-ui/zh-CN/) · [更新日志](./CHANGELOG.zh-CN.md)

Mapseek UI 是面向地图与空间数据应用的 shadcn 源码组件库，提供基础 UI 组件、GIS 业务组件与 AI 对话组件。

## 环境要求

- Node.js `>=20.19`
- pnpm `10.14.0`

## 本地开发

```bash
pnpm install
pnpm docs:dev
```

`pnpm docs:dev` 启动文档站点：<http://localhost:3000/>。默认路径 `/` 为英文文档，`/zh-CN` 为中文文档。

常用检查命令：

```bash
pnpm typecheck
pnpm lint
pnpm lint:shadcn
pnpm test
pnpm registry:validate
```

`pnpm lint` 运行 Biome 检查。`pnpm lint:shadcn` 通过 Oxlint 运行 `@shadcn/lint` 检查，`pnpm lint:all` 依次运行两者。规则配置在 `.oxlintrc.json`：

- `shadcn/no-restyle` 允许组件调用处使用布局类，其他视觉样式应放在组件的 variant、size 或 `registry/ui` 定义中。
- `shadcn/no-raw-colors` 在存在语义 token 时禁止硬编码颜色值。
- `shadcn/no-unknown-classes` 校验样式类（包含必要钩子类白名单，跳过测试文件）。
- `shadcn/require-static-classes` 覆盖 `registry/blocks`、`packages/docs/src/showcases` 和 `examples`，防止动态拼接类名绕过 `no-restyle`。Base UI 回调、CSS Modules 和具名 slot 透传文件不受此限。
- `shadcn/no-inline-styles` 覆盖 `packages/docs/src/showcases` 和 `examples`。

生成文件和构建产物不参与检查，检查也不会修改源码。需要新样式时，先扩展基础组件的语义属性，再在业务组件中使用。

构建文档站点和 registry：

```bash
pnpm docs:build
```

### 独立验证文档示例

`pnpm verify:examples` 会重新生成 registry 和示例源码，再为每个示例建立独立的临时 Vite 项目。每个项目只安装目标组件、传递依赖以及该示例声明的额外依赖。脚本把示例挂载到 React 入口，执行类型检查和生产构建，完成后清理临时目录。交互行为需要另行在浏览器中验证。

全量运行会逐个安装依赖。开发时可以只指定一个或多个名称，每项仍在独立项目中验证：

```sh
pnpm verify:examples add-field-form attachment ai-markdown
```

## 使用 registry

在应用的 `components.json` 中配置 `@mapseek` registry：

```json
{
  "registries": {
    "@mapseek": "https://mapseekai.github.io/mapseek-ui/r/{name}.json"
  }
}
```

然后安装组件、业务组件、主题或工具：

```bash
pnpm dlx shadcn@latest add @mapseek/button
pnpm dlx shadcn@latest add @mapseek/layer-panel
pnpm dlx shadcn@latest add @mapseek/theme
pnpm dlx shadcn@latest add @mapseek/utils
```

## 聊天与 AI 组件

聊天布局、AI 过程展示与富文本渲染拆分为独立条目。本地验证时，运行 `pnpm registry:build` 和 `pnpm registry:serve`，把 `components.json` 中的 `@mapseek` 临时指向 `http://127.0.0.1:4174/r/{name}.json`。

```bash
pnpm dlx shadcn@4.16.1 add @mapseek/message @mapseek/bubble
pnpm dlx shadcn@4.16.1 add @mapseek/ai-conversation @mapseek/ai-message @mapseek/ai-prompt-input
pnpm dlx shadcn@4.16.1 add @mapseek/ai-markdown
pnpm dlx shadcn@4.16.1 add @mapseek/ai-question
```

- 按界面需要单独安装 `ai-suggestion`（快捷建议）、`ai-question`（收集回答）、`ai-confirmation`（审批）或 `ai-model-selector`（模型选择）。应用负责提供模型列表、处理回答和审批结果。
- 用 `ai-plan` 展示计划，`ai-task` 展示步骤，`ai-queue` 展示队列，`ai-artifact` 展示生成结果，`ai-inline-citation` 展示行内来源预览。这九项均可独立安装，不依赖 AI SDK、Markdown 或 Shiki。
- 浮层读取 `--elevation-popup`，模态框读取 `--elevation-modal`。已有项目可以从[主题清单](registry/theme/registry.json)合并亮暗变量，保留本地定制。对公开浮层内容的组件传入 `className="shadow-none"` 可去掉阴影。
- 通用消息在 `@/components/ui/message`，按 `align` 对齐。AI 消息在 `@/components/ai-elements/message`，按 `from` 区分角色。两者可在同一应用中共存。
- 应用负责请求、模型调用、认证、存储和中止生成。在 `onSubmit` 处理输入，将状态传给 `status`，并在 `PromptInputSubmit` 上通过 `onStop` 接入中止逻辑。文件在提交时编码为 data URL，需配置 `accept`、`maxFileSize` 和 `maxFiles`。
- 需要流式 Markdown 时，在 `MessageContent` 中组合 `ai-markdown` 的 `MessageResponse`，并按 [AI Markdown 文档](packages/docs/content/docs/components/ai-markdown.zh-CN.mdx) 配置 Tailwind `@source` 路径。`ai-code-block` 按需加载 Shiki，`ai-tool` 依赖它。纯文本消息不引入这两个渲染器。
- 首屏只显示纯文本时，从 `@/components/ai-elements/lazy-markdown` 导入 `LazyMessageResponse`，在需要富文本时再加载解析器。启用 HTTP 压缩的站点建议沿用默认按需加载。Shiki 语法按需加载，个别异步分包可能超过 500 kB，由应用打包器按需配置分包。参考 [Vite 按需加载示例](examples/vite-ai/README.zh-CN.md)。
- [原生聊天组件](registry/ui/registry.json)遵循 shadcn Base Lyra。[AI 组件](registry/ai-elements/registry.json)基于 Vercel AI Elements 适配，使用 Base UI、Tabler 图标和 Mapseek 设计变量。来源和许可见[第三方声明](registry/lib/THIRD_PARTY_NOTICES.md)。安装依赖 `@mapseek/utils` 的组件时，该声明会随附写入 `@lib/mapseek-ui-notices.md`。

### 从 Vercel AI Elements 迁移

对照[上游组件目录](https://elements.ai-sdk.dev/api/registry/registry.json)时，请按 Mapseek 的导入和属性接入。以下差异会影响直接复制上游 JSX 的项目：

| 组件 | Mapseek 接入方式 |
| --- | --- |
| Suggestion | `onClick` 接收建议文本。横向滚动使用原生容器。示例中的输入框需另装 `@mapseek/textarea`。 |
| Question | 用 `prompt`、`options` 和 `textInput` 描述问题。通过 `value` 和 `onValueChange` 控制草稿，`onSubmit` 接收有效回答。 |
| Confirmation | 将应用的审批状态映射为 `state.status`，用 `onDecision` 提交决定。每个请求使用独立的 React key。 |
| Model Selector | 传入 `models`、选中 ID 和 `onValueChange`。通过 `logo` 提供本地图标。 |
| Plan、Task | 保留折叠区组合。自定义触发按钮使用 Base UI 的 `render`，避免嵌套按钮。 |
| Queue | 应用维护排序与分组，完成状态只传给 `QueueItem` 的 `completed`。 |
| Artifact | 图标操作必须提供 `label`，应用负责关闭与重新打开面板。示例中的重新打开按钮需另装 `@mapseek/button`。 |
| Inline Citation | 通过 `sources` 传入来源。点击或键盘激活后在弹层中切换来源，支持触屏。 |

上游 AI Elements 与 Mapseek 默认都写入 `components/ai-elements`。如果已有同名文件，安装前先对比目标文件和调用方，避免覆盖本地修改。

## 项目结构

- `registry/`：组件、业务组件、主题和工具源码。
- `packages/docs/`：文档站点与示例源码（`packages/docs/src/showcases/`）。
- `scripts/`：registry 构建、校验和文档检查脚本。
- `examples/`：独立消费示例。
