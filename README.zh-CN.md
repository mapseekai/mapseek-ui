# Mapseek UI

[English](./README.md) · [在线文档](https://mapseekai.github.io/mapseek-ui/zh-CN/) · [设计规范](./DESIGN.zh-CN.md) · [更新日志](./CHANGELOG.zh-CN.md)

Mapseek UI 是面向地图、GIS 与空间数据应用的 shadcn 源码组件库。仓库提供 120 个可独立安装的组件条目，涵盖基础 UI 组件、GIS 业务组件与 AI 对话组件，并附带语义化 OKLCH 主题和公共工具。

## 包含内容

- **70 个基础 UI 组件（`registry/ui`）。** 基于 Base UI 与 Tabler Icons，覆盖表单、浮层、导航、表格、图表、`ColorInput`、`InputNumber`、`JsonViewer`、`Timeline`、`QueryBuilder`（内置前端匹配 `matchesQuery` 与参数化 SQL 生成 `formatQuery`），以及基础聊天原语（`Message`、`Bubble`、`Attachment`、`Marker`、`MessageScroller`、`Trace`）。
- **22 个 GIS 与空间业务组件（`registry/blocks`）。** 面向地图工作台的受控面板：
  - 地图与空间工具：`MapControls`、`MapSearch`、`MapCoordinateStatus`、`MapSwitcher`、`CrsPicker`（含 `CrsCombobox`）、`PixelProbe`、`BandStat`、`Toolbox`、`SplitToolPicker`。
  - 图层与样式：`LayerPanel`、`RasterStylePanel`（含 `CustomColormapDialog`）、`ToggleConfigPopover`。
  - 属性与结构编辑：`AttrTable`、`AttrInspector`、`AddFieldForm`、`SchemaForm`、`JsonEditor`、`FilterPanel`。
  - 资源与运行状态：`ServiceEndpointRow`、`ProcessingTimeline`、`StorageMeter`、`NotificationCenter`。
- **28 个 AI 与对话组件（`registry/ai-elements`）。** 面向 AI 助手的可组合组件：`Conversation`、`Message`、`PromptInput`、`Markdown`（`MessageResponse` 与 `LazyMessageResponse`）、`CodeBlock`（按需加载 Shiki）、`Tool`、`Reasoning`、`ChainOfThought`、`Plan`、`Task`、`Queue`、`Artifact`、`InlineCitation`、`Sources`、`Suggestion`、`Question`、`Confirmation`、`ModelSelector`、`Checkpoint`、`Context`、`FileTree`、`Subagent`、`StackTrace`、`Terminal`、`TestResults`、`Attachments`、`Shimmer`、`Chat`。

## 核心能力

- **源码归属清晰。** 每个条目通过 shadcn CLI 直接以 TypeScript 和 CSS 源码形式安装到应用仓库，样式、交互与升级完全由应用团队自主掌控。
- **受控 GIS 架构。** 业务组件只接收宿主传入的数据与回调，不绑定地图实例、网络请求或状态管理库。所有界面文案均可通过 `labels` 属性注入本地化文本。
- **模块化 AI 渲染。** 对话布局、交互提示、Markdown 与代码高亮拆分安装，不绑定特定 AI SDK。需要服务端同步 HTML 时使用 `MessageResponse`，需要首屏纯文本并在富文本出现时按需加载解析器时使用 `LazyMessageResponse`。
- **内置无障碍与多主题支持。** 基于 Base UI，提供键盘导航、焦点环、RTL 逻辑方向、减弱动效支持以及满足 WCAG AA 对比度的亮暗主题令牌。

## 使用方法

### 1. 注册 `@mapseek` registry

确认项目已初始化 shadcn（`pnpm dlx shadcn@latest init`），然后在 `components.json` 中配置 `@mapseek`：

```json
{
  "registries": {
    "@mapseek": "https://mapseekai.github.io/mapseek-ui/r/{name}.json"
  }
}
```

### 2. 安装主题与组件

```bash
pnpm dlx shadcn@latest add @mapseek/theme
pnpm dlx shadcn@latest add @mapseek/button @mapseek/layer-panel
```

按需安装 AI 与对话组件：

```bash
pnpm dlx shadcn@latest add @mapseek/ai-conversation @mapseek/ai-message @mapseek/ai-prompt-input
pnpm dlx shadcn@latest add @mapseek/ai-markdown @mapseek/ai-code-block
```

### 3. 导入与渲染

基础组件默认安装到 `@/components/ui`，业务组件到 `@/components/blocks`，AI 组件到 `@/components/ai-elements`：

```tsx
import { Button } from "@/components/ui/button"
import { LayerPanel, type LayerData } from "@/components/blocks/layer-panel"
import { LazyMessageResponse } from "@/components/ai-elements/lazy-markdown"
```

使用 Tailwind CSS 搭配 `@mapseek/ai-markdown` 时，在主样式表中添加两条 `@source` 规则（按样式表目录调整相对路径）：

```css
@source "../node_modules/streamdown/dist/*.js";
@source "../node_modules/@streamdown/cjk/dist/*.js";
```

按需加载 Markdown 与 Shiki 高亮的完整可运行配置见 [Vite 按需加载示例](./examples/vite-ai/README.zh-CN.md)。

## 本地开发

需要 Node.js `>=20.19` 和 pnpm `10.14.0`。

```bash
pnpm install
pnpm docs:dev
```

`pnpm docs:dev` 启动文档站点 <http://localhost:3000/>（`/` 为英文，`/zh-CN` 为中文）。

常用命令：

```bash
pnpm docs:build          # 构建 registry JSON 与静态文档站点
pnpm lint:all            # 运行 Biome 与 Oxlint (@shadcn/lint) 检查
pnpm design:lint         # 校验 DESIGN.md 设计令牌
pnpm typecheck           # 执行全仓与文档站类型检查
pnpm registry:validate   # 校验 registry 清单
pnpm test                # 运行 Vitest 单元测试与浏览器回归测试
```

## 目录结构

- `registry/`：基础组件、业务组件、AI 组件、主题和工具源码。
- `packages/docs/`：Fumadocs 文档站点与交互示例。
- `examples/`：独立消费示例项目。
- `scripts/`：registry 构建、校验和文档检查脚本。

## 第三方声明

上游组件归属与许可证见 [THIRD_PARTY_NOTICES.md](./registry/lib/THIRD_PARTY_NOTICES.md)，安装 `@mapseek/utils` 时会一并写入项目。
