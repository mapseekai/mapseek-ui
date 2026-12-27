# 更新日志

[English changelog](./CHANGELOG.md)

Mapseek UI 通过 GitHub Pages 和 shadcn registry 分发，版本号与 Git tag 一致。

## [0.1.7] - 2026-12-27

### 变更

- **默认英文文档。** 文档站点默认语言从中文切换为英文（`/`），中文页面迁移至 `/zh-CN`（`*.zh-CN.mdx` 与 `meta.zh-CN.json`）。`README.md`、`CHANGELOG.md` 和 `examples/vite-ai/README.md` 改为默认英文，并新增 `README.zh-CN.md`、`CHANGELOG.zh-CN.md` 与 `examples/vite-ai/README.zh-CN.md`。将全部 showcase 示例的默认 `locale` 参数设为 `"en"`。
- **文档文案清理与同步。** 统一英文二级标题为句首大写，拆分过密的分号长句，替换模板化的示例说明，并清理 `dialog.mdx` 中未使用的导出常量。在双语更新日志中补齐 `0.1.3` 和 `0.0.1`，同步修正 `DESIGN.zh-CN.md` frontmatter 中滞后的 `border`、`border-strong` 与 `input` 色值。
- **文档脚本与测试。** 更新 `docs-check-utils`、`check-docs-i18n`、`check-docs-examples`、`docs-visual-qa` 以及 Vitest 用例以校验英文默认路由和 `.zh-CN.mdx` 配对。

## [0.1.6] - 2026-12-27

### 新增

- **Query Builder。** 新增可组合查询构建器组件（`QueryBuilder`、`QueryBuilderGroup`、`QueryBuilderRuleList`、`QueryBuilderRule`、`QueryBuilderConnector`、`QueryBuilderCombinator`、`QueryBuilderNegate`、`QueryBuilderField`、`QueryBuilderOperator`、`QueryBuilderValue`、`QueryBuilderAddRule`、`QueryBuilderAddGroup`、`QueryBuilderRemove`），内置前端记录匹配（`matchesQuery`）与多方言参数化 SQL 输出（`formatQuery`），基于 Base UI、Popover 与 Select 构建，附带第三方声明、双语文档、示例和单元测试。

### 修复

- **AI Attachments 与 Attachment。** 修复 `AI Attachments` 覆写底层 `data-slot` 导致卡片内边距丢失、列表项尺寸错乱和误触发整卡悬停高亮的问题。修复 `Attachment` 垂直模式下缩略图宽度被水平尺寸类覆盖的问题。

## [0.1.5] - 2026-12-26

### 新增

- **Timeline。** 新增时间轴基础组件（`Timeline`、`TimelineItem`、`TimelineHeader`、`TimelineDate`、`TimelineTitle`、`TimelineIndicator`、`TimelineSeparator`、`TimelineContent`），支持垂直和水平方向、`default`/`icon`/`dot` 指示器变体、Base UI `render` 组合和 RTL 布局，附带双语文档、示例和单元测试。

## [0.1.4] - 2026-12-26

### 修复

- **AttrTableSheet。** 首次打开时按实际视口高度的 40% 显示。调整窗口大小时保留拖拽高度，退出全屏时按当前视口上限恢复。
- **BandStat。** 横轴刻度与分箱中点对齐，保留小数和大偏移量下的数值差异，避免正负极值计算溢出。键盘聚焦或鼠标悬停时，提示框同时显示像素区间和计数。

## [0.1.3] - 2026-12-25

### 新增

- **Trace。** 新增 `registry/ui/trace.tsx`（含 `Trace`、`TraceLine`、`TraceIcon`、`TraceTitle`、`TraceDescription`、`TraceCollapsible`、`TraceCollapsibleTrigger`、`TraceCollapsibleContent`），使用语义排版 token、Tabler 图标、运行态扫光动画、`motion-reduce` 与逻辑方向样式，附带双语文档、示例和单元测试。

### 变更

- **AI 组件重构。** `Model Selector` 改为基于 shadcn Base UI `DropdownMenu` 和 `InputGroup` 组合。`checkpoint`、`confirmation`、`message`、`prompt-input`、`attachments`、`file-tree` 改为复用本地基础组件。`queue`、`plan`、`reasoning`、`sources`、`task`、`chain-of-thought`、`tool`、`subagent`、`stack-trace`、`test-results` 基于 `Trace` 重构。
- **边框对比度。** 调浅亮暗主题下的 `--border`、`--input`、`--border-strong` 和 `--sidebar-border` 以对齐 shadcn/ui 明度，同步更新 `DESIGN.md` 和生成的主题 CSS。
- **可勾选菜单项。** 移除 `DropdownMenu`、`ContextMenu`、`Select`、`Combobox`、`Command` 和 `SplitToolPicker` 菜单项的常驻绿色背景，保留 `text-primary` 对勾与中性 `bg-accent/50` 悬停和高亮态。
- **SchemaForm、Toolbox 与 RasterStylePanel。** `SchemaForm` 和 `Toolbox` 的数字输入由原生 `<input type="number">` 切换为 `InputNumber`（并透传 `autoComplete`）。`RasterStylePanel` 百分位拉伸输入框增加 `%` 后缀，无数据值（NoData）拆分为类型 `Select`（无、自定义数值、`NaN`、`Inf`、`-Inf`）加 `InputNumber`。
- **文档站。** 精简首页和主题说明，移除示例预览工具栏中的圆角切换器（`4px / 3px / 0px`）。

### 修复

- 修复 `Trace`、`TraceCollapsibleContent`、`TraceCollapsibleTrigger` 的字号继承、`Sources` 重复箭头以及示例遗留卡片边框。
- 修复 `Command`、`DropdownMenu` 和 `ContextMenu` 在悬停或聚焦时将对勾图标染暗的问题。
- 修复 `RadioGroup` 默认布局，改为纵向 `grid w-full gap-2`。

## [0.1.2] - 2026-12-25

### 变更

- **菜单选中态与间距。** `DropdownMenuCheckboxItem`、`DropdownMenuRadioItem`（默认变体）、`ContextMenuCheckboxItem`、`ContextMenuRadioItem` 与 `SelectItem` 对齐 `ComboboxItem`（`bg-selection-bg`、`text-primary` 以及 `text-primary` 对勾）。为 `DropdownMenu`、`ContextMenu`、`Select`、`Combobox` 列表与分组添加 `flex flex-col gap-0.5`（2px），避免悬停项与相邻选中项底色粘连。
- **小尺寸控件圆角。** `Button`、`IconButton`、`Input` 和 `Select` 的 `xs` 档位统一改回 `rounded-md`（4px），并同步更新 `DESIGN.md` 和 `DESIGN.zh-CN.md`。

### 修复

- **ColorPicker 百分比输入。** 将 `PercentageInput` 加宽至 `w-16`，为 `%` 预留 `pe-5`，加上 `font-mono tabular-nums` 和 `focus-visible:z-10`，修复 `100%` 被相邻输入框或焦点环遮挡的问题。
- **Switch 滑块对齐。** 将 `default` 轨道高度从 `18.4px` 调整为 `18px`，消除亚像素舍入导致的圆球下偏。

## [0.1.1] - 2026-12-25

### 变更

- **浮层与容器边框。** 将 `Dialog`、`AlertDialog`、`Popover`、`DropdownMenu`、`ContextMenu`、`Select`、`Command` 和 `Card` 外边框统一为 `border border-border`（消除 `DialogContent variant="panel"` 双边框），与 `HoverCard`、`Sheet`、`Toast` 和 `Table` 保持一致。
- **圆角与 CardTabs。** `CardTabs` 选中态对齐标准 `Tabs`。`Card`、`Dialog`、`AlertDialog`、`Command` 和 `Table` 统一为 `rounded-lg`，`Badge` 为 `rounded-sm`，`xs` 档位 `Button`、`IconButton`、`Input`、`Select` 为 `rounded-sm`。
- **展开态与选中态分离。** `Button`、`Menubar`、`Accordion`、`TableRow`、`Sidebar`、`SplitToolPicker` 和 `ToggleConfigPopover` 的 `aria-expanded` 与普通悬停态使用中性 `bg-accent/50`，持久选中态保留 `bg-selection-bg` 和 `text-primary`。
- **焦点环、非法态与减弱动效。** 将全库硬编码 `ring-3` 和 `ring-[3px]` 替换为 `ring-(length:--focus-ring-width)`。为 `NativeSelect`、`Select`、`RadioGroup`、`ButtonRadioGroup`、`Toggle`、`IconButton` 和 `InputOTP` 补齐亮暗 `aria-invalid` 样式，并为浮层、`Skeleton` 和 `Switch` 补齐 `motion-reduce` 支持。
- **ConfirmDialog。** 改为基于 `AlertDialog` 实现，暴露 `role="alertdialog"`。

### 修复

- **基础组件。** 修复 `FormItem`、`FormLabel`、`FormControl` 覆写子元素 `data-slot` 导致 `Field` 和 `InputGroup` 组合失效的问题。修复 `Alert` 图标网格错位并补齐 `info`、`success`、`warning` 变体。修复 `NavigationMenuTrigger` 箭头旋转、`TabsTrigger variant="line"` 亮色边框阴影泄漏、`ComboboxContent` `z-3000` 层级越界、`InputGroupButton size="sm"` 高度溢出和 `NativeSelect` 宽度拉伸问题。修复 `BreadcrumbEllipsis` 和 `PaginationEllipsis` 中 `aria-hidden` 嵌套 `sr-only` 的语义冲突、`ColorPicker` 色相/透明度滑块的键盘焦点环与标签、`CopyButton` 图标模式的 `aria-live` 反馈，以及 `TableHeader` 行悬停串扰。
- **AI 组件与业务组件。** 将 `ChainOfThought` 合并为单个 `<Collapsible>` 修复 ARIA 绑定。为 `FileTree`、`LazyMarkdown`、`Subagent`、`TestResults` 和 `StackTrace` 补齐键盘焦点环，为 `Subagent` 区分图标，为 `TestResults` 增加 `role="progressbar"`，为 `Terminal` 增加 `aria-busy`。`MapControls` 改用 Portal `Tooltip` 避免提示被父容器裁切。为 `FilterPanel` 增加可注入 `sqlLabel` 和 `sqlPlaceholder`，为 `ProcessingTimeline`、`FilterPanel`、`LayerGroup` 和 `CustomColormapEditor` 补齐 `tabular-nums` 与 `text-label-md`，移除 `AttrInspector` 和 `ServiceEndpointRow` 重复的原生 `title`，并补齐 RTL 逻辑方向与 `data-slot`。
- **文档。** 修正 `DESIGN.md` 和 `DESIGN.zh-CN.md` 中过时的字阶和圆角表，补充本地化与变体参数说明，重新生成 API 目录和主题文件。

## [0.1.0] - 2026-12-24

### 破坏性变更

- **移除 `sonner`。** 上游 shadcn/ui Base UI 已统一到 `toast`，请改用 `@mapseek/toast`。
- **合并业务组件（从 32 个精简到 22 个）。** `custom-colormap` 并入 `@mapseek/raster-style-panel`（`CustomColormapDialog`），`coordinate-system-combobox` 并入 `@mapseek/crs-picker`（`CrsCombobox`）。
- **移除冗余业务组件。** 移除 `app-top-bar`、`geojson-view`、`layer-editor-group`、`layer-style-editor`、`loading-screen`、`number-range-input`、`placeholder-glyph`、`resource-detail-drawer`、`resource-grid`、`resource-status`、`stat-strip`、`style-color-input`、`style-filter-editor`、`style-function-editor`、`toolbar`。
- **重构 `toolbox`。** 改为 `renderDetail?: (tool: ToolboxTool) => ReactNode` 插槽与 `canRun?: boolean` 参数。
- **移除旧版 `showcase` 应用。** 预览与源码统一移至 `packages/docs`。

### 新增

- **基础组件。** 新增 `form`、`input-otp`、`resizable`、`sidebar`、`toast`。
- **AI 组件。** 新增 `ai-chain-of-thought`、`ai-chat`、`ai-checkpoint`、`ai-context`、`ai-file-tree`、`ai-stack-trace`、`ai-subagent`、`ai-terminal`、`ai-test-results`，并在文档中归入「AI 与对话」分类。
- **`InputNumber` 宽度自适应。** 新增 `controls?: "auto" | "inline" | "compact" | "stacked" | "none"`（默认 `"auto"`）。宽度 `>= 140px` 为标准并排 `− / +`，`84px–139px` 为紧凑并排 `− / +`，`< 84px` 为上下叠放 `+ / −`。
- **`HoverCardContent` 变体。** 新增 `variant?: "default" | "flush"`，与 `PopoverContent` 保持一致。
- **`NotificationCenter` 筛选。** 支持可选 `timestamp`、`all`、`filterEmptyTitle`、`filterEmptyDescription`，新增按状态筛选标签页和失败警示角标。

### 变更与修复

- **视觉更新。** 重构 `NotificationCenter` 顶栏、筛选条、通知行和骨架屏。对齐 Vercel AI Elements 和 shadcn 的 `AI Context`（`flush` 无外框、通栏分割线、柔和底栏）以及 `AI Message` / `AI Conversation` 圆角。为 `Menubar` 补齐 `aria-expanded`、`data-popup-open` 激活高亮和 `bg-card`。调整 `MapSwitcher` 网格间距和 `SchemaForm` 徽标圆角。修复 `BandStat` 和 `ChartTooltip` 鼠标移动残影。
- **Bug 与无障碍修复。** 修复 `StackTrace` 中 `<button>` 嵌套 `<button>` 导致的水合错误并共用单个 `<Collapsible>` 关联 `aria-controls`。修复 `InputOTP` 传入 `defaultValue` 时的受控/非受控警告。将 `InputGroupAddon` 改为 `<div role="group">`，避免按钮嵌套在 `role="button"` 内。修复 `AddFieldForm` 和 `AttrInspector` 首次打开日期选择器闪白、`MapSwitcherShowcase` 和 `CrsPickerShowcase` 重复 key 警告，以及 `Tabs` 示例在英文移动端窄屏下的横向溢出。
- **文档与工程。** 加入自动 API 目录生成和双语文档校验，通过 Biome、Oxlint、类型检查与测试套件。

## [0.0.2] - 2026-08-05

- 发布初始稳定 registry 与 GitHub Pages 文档站点。

## [0.0.1] - 2026-08-09

- 发布初始 Mapseek UI 文档与 registry 配置。
