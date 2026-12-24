# Changelog

本项目通过 GitHub Pages 与 shadcn Registry 分发，版本号与 Git Tag 对应。

## [0.1.0] - 2026-12-24

本次版本对业务组件进行了收敛合并，对齐了最新 shadcn/ui Base UI 与 AI Elements 组件体系，并修复了多项无障碍、控制台报错与交互细节问题。

### 破坏性变更与迁移指引

- **移除 `sonner`**：上游 shadcn/ui Base UI 已统一至 `toast`，请改用 `@mapseek/toast`。
- **合并业务组件**（业务组件由 32 个精简至 22 个）：
  - `custom-colormap` → 并入 `@mapseek/raster-style-panel`（`CustomColormapDialog`）
  - `coordinate-system-combobox` → 并入 `@mapseek/crs-picker`（`CrsCombobox`）
- **移除冗余业务组件**：`app-top-bar`、`geojson-view`、`layer-editor-group`、`layer-style-editor`、`loading-screen`、`number-range-input`、`placeholder-glyph`、`resource-detail-drawer`、`resource-grid`、`resource-status`、`stat-strip`、`style-color-input`、`style-filter-editor`、`style-function-editor`、`toolbar`。
- **重构 `toolbox`**：改为通用 `renderDetail?: (tool: ToolboxTool) => ReactNode` 插槽与 `canRun?: boolean` 模式。
- **移除旧版 `showcase` 应用**：统一由 `packages/docs` 文档站点承载预览与源码。

### 新增

- **基础原语**：新增 `form`、`input-otp`、`resizable`、`sidebar`、`toast`。
- **AI Elements**：补齐 `ai-chain-of-thought`、`ai-chat`、`ai-checkpoint`、`ai-context`、`ai-file-tree`、`ai-stack-trace`、`ai-subagent`、`ai-terminal`、`ai-test-results`，并按「AI 与对话」分类整理文档与示例。
- **`InputNumber` 宽度自适应**：新增 `controls?: "auto" | "inline" | "compact" | "stacked" | "none"`（默认 `"auto"`），`>= 140px` 标准并排 `− / +`，`84px–139px` 紧凑并排 `− / +`，`< 84px` 上下叠放 `+ / −`。
- **`HoverCardContent`**：新增 `variant?: "default" | "flush"`（对齐 `PopoverContent`）。
- **`NotificationCenter`**：支持可选 `timestamp`、`all`、`filterEmptyTitle`、`filterEmptyDescription`，新增按状态筛选 Tab 与失败警示角标。

### 优化与修复

- **视觉与交互**：
  - 重构 `NotificationCenter` 顶栏、筛选条、三层通知行及骨架屏，消除冗余与刺眼红底操作按钮；
  - 对齐最新 Vercel AI Elements / shadcn 的 `AI Context`（`flush` 无外层白边、通栏分割线、柔和底栏）与 `AI Message` / `AI Conversation` 圆角规范；
  - 为 `Menubar` 补齐 `aria-expanded` / `data-popup-open` 激活高亮并切换容器为 `bg-card`；
  - 优化 `MapSwitcher` 网格间距与 `SchemaForm` 校验状态徽标圆角；
  - 修复 `BandStat` / `ChartTooltip` 鼠标移动残影。
- **Bug 与无障碍修复**：
  - 修复 `StackTrace` 的 `<button>` 嵌套 `<button>` 水合错误并统一共享 `<Collapsible>` 以关联 `aria-controls`；
  - 修复 `InputOTP` 传入 `defaultValue` 时触发的 React 受控/非受控冲突报错；
  - 重构 `InputGroupAddon` 为 `<div role="group">`，消除 `button` 嵌套在 `role="button"` 内部的问题；
  - 修复 `AddFieldForm` 与 `AttrInspector` 首次打开日期选择器闪空白问题；
  - 修复 `MapSwitcherShowcase` / `CrsPickerShowcase` 批处理重复 key 警告；
  - 修复 `Tabs` 示例在英文移动端窄视口下的横向溢出问题。
- **文档与工程**：统一设计令牌与悬停状态，完善双语文档与 API 目录自动生成，通过 Biome、`oxlint`、类型检查与测试套件。

## [0.0.2] - 2026-08-05

- 初始稳定注册表与 GitHub Pages 文档站部署。
