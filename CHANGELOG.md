# Changelog

本项目通过 GitHub Pages 与 shadcn Registry 分发，版本号与 Git Tag 对应。

## [0.1.6] - 2026-12-27

### 新增

- **Query Builder** 新增可组合查询构建器基础组件（`QueryBuilder`、`QueryBuilderGroup`、`QueryBuilderRuleList`、`QueryBuilderRule`、`QueryBuilderConnector`、`QueryBuilderCombinator`、`QueryBuilderNegate`、`QueryBuilderField`、`QueryBuilderOperator`、`QueryBuilderValue`、`QueryBuilderAddRule`、`QueryBuilderAddGroup`、`QueryBuilderRemove`），内置前端记录匹配（`matchesQuery`）与多方言参数化 SQL 生成（`formatQuery`），基于 Base UI、Popover 与 Select 对齐 Mapseek UI 规范，并同步补齐第三方归属声明、双语文档、Showcase 示例与单元测试。

### 修复

- **AI Attachments & Attachment** 修复 `AI Attachments` 覆写底层 `data-slot` 导致卡片内边距丢失、列表项尺寸不匹配与误触发整卡悬停高亮的问题，并修复 `Attachment` 垂直模式下缩略图宽度被水平尺寸类覆盖的问题。

## [0.1.5] - 2026-12-26

### 新增

- **Timeline** 新增基础时间轴组件（`Timeline`、`TimelineItem`、`TimelineHeader`、`TimelineDate`、`TimelineTitle`、`TimelineIndicator`、`TimelineSeparator`、`TimelineContent`），支持垂直/水平方向、`default`/`icon`/`dot` 指示器变体、Base UI `render` 组合与 RTL 布局，并同步补齐双语文档、Showcase 示例与单元测试。

## [0.1.4] - 2026-12-26

### 修复

- **属性表** 首次打开时按实际视口高度的 40% 显示。调整窗口大小时保留拖拽设置的高度，退出全屏时按当前视口上限恢复。
- **波段统计** 横轴刻度对齐分箱中点，保留小数和大偏移量下的数值差异，避免正负极值导致计算溢出。键盘聚焦或鼠标悬停时，提示框同时显示像素区间和计数。

## [0.1.2] - 2026-12-25

本次版本针对组件预览验收发现的视觉与交互细节进行了统一打磨。

### 优化与修复

- **菜单与选择项选中态与间距统一**：
  - `DropdownMenuCheckboxItem`、`DropdownMenuRadioItem`（默认变体）、`ContextMenuCheckboxItem`、`ContextMenuRadioItem` 与 `SelectItem` 统一对齐 `ComboboxItem` 的选中态（`bg-selection-bg` + `text-primary`，右侧对勾为 `text-primary`）；
  - `DropdownMenu`、`ContextMenu`、`Select`、`Combobox` 列表与分组统一添加 `flex flex-col gap-0.5`（2px 微间隙），消除悬停项与相邻选中项的底色粘连。
- **小尺寸控件圆角统一**：将 `Button`、`IconButton`、`Input`、`Select` 的 `xs` 档位统一回 `rounded-md`（4px），并同步更新 `DESIGN.md` / `DESIGN.zh-CN.md`，与同面板其他控件保持一致。
- **`ColorPicker` 百分比输入防遮挡**：加宽 `PercentageInput` 至 `w-16` 并为 `%` 预留 `pe-5`，统一 `font-mono tabular-nums` 与 `focus-visible:z-10`，修复三位数 `100%` 被左侧输入框及焦点环遮挡的问题。
- **`Switch` 垂直居中对齐**：将 `default` 轨道高度由 `18.4px` 调整为精确整数 `18px`，消除 `0.4px` 亚像素舍入导致的圆球偏下问题。

## [0.1.1] - 2026-12-25

本次版本围绕全量 118 个组件进行了系统性设计规范审查与一致性收敛，对齐了 shadcn/ui Base UI 规范、WCAG 2.1 AA / WAI-ARIA 标准与 `DESIGN.md` 设计契约。

### 视觉与设计规范统一

- **浮层与容器边框统一**：将 `Dialog`、`AlertDialog`、`Popover`、`DropdownMenu`、`ContextMenu`、`Select`、`Command`、`Card` 的外边框统一为 `border border-border`（消除 `DialogContent variant="panel"` 双边框），并与 `HoverCard`/`Sheet`/`Toast`/`Table` 保持内外线条同色一致。
- **圆角与卡片标签页对齐**：`CardTabs` 选中态对齐标准 `Tabs`；`Card`/`Dialog`/`AlertDialog`/`Command`/`Table` 统一 `rounded-lg` 微圆角；`Badge` 对齐 `rounded-sm`；`Button`/`IconButton`/`Input`/`Select` 的 `xs` 档位统一 `rounded-sm`。
- **展开态与选中态语义分离**：`Button`、`Menubar`、`Accordion`、`TableRow`、`Sidebar`、`SplitToolPicker`、`ToggleConfigPopover` 的 `aria-expanded`/普通 hover 态统一回归中性 `bg-accent/50`，持久选中态保留 `bg-selection-bg` + `text-primary`。
- **焦点环与非法态全站统一**：清零全库硬编码 `ring-3`/`ring-[3px]`，统一改用 `ring-(length:--focus-ring-width)`；补齐 `NativeSelect`、`Select`、`RadioGroup`、`ButtonRadioGroup`、`Toggle`、`IconButton`、`InputOTP` 亮/暗 `aria-invalid` 对称样式；补全全站浮层、`Skeleton`、`Switch` 的 `motion-reduce` 减弱动效支持。

### 修复与无障碍增强

- **基础原语修复**：
  - 修复 `FormItem`/`FormLabel`/`FormControl` 覆写子元素 `data-slot` 导致 `Field`/`InputGroup` 组合契约断裂的问题；
  - 修复 `Alert` 带图标时的网格列错位并补齐 `info`/`success`/`warning` 变体；
  - 修复 `NavigationMenuTrigger` 展开箭头旋转选择器失效、`TabsTrigger variant="line"` 亮色边框阴影泄漏、`ComboboxContent` `z-3000` 层级越界、`InputGroupButton size="sm"` 高度溢出与 `NativeSelect` 宽度拉伸问题；
  - 重构 `ConfirmDialog` 底层为 `AlertDialog`（`role="alertdialog"`）；
  - 修复 `BreadcrumbEllipsis` / `PaginationEllipsis` 的 `aria-hidden` 嵌套 `sr-only` 语义矛盾、`ColorPicker` Hue/Opacity 滑块键盘焦点环与标签、`CopyButton` 图标模式 `aria-live` 反馈，以及 `TableHeader` 行 hover 串扰。
- **AI Elements 与业务 Blocks 修复**：
  - 合并 `ChainOfThought` 为单一 `<Collapsible>` 修复 ARIA 关联，并补齐 `FileTree`、`LazyMarkdown`、`Subagent`、`TestResults`、`StackTrace` 键盘焦点环及 `Subagent` 图标区分、`TestResults` `role="progressbar"`、`Terminal` `aria-busy`；
  - 重构 `MapControls` 改用 Portal `Tooltip` 修复提示被父容器裁切问题；
  - 为 `FilterPanel` SQL 输入框补齐可注入 `sqlLabel`/`sqlPlaceholder`，补齐 `ProcessingTimeline`/`FilterPanel`/`LayerGroup`/`CustomColormapEditor` 的 `tabular-nums` 与 `text-label-md`，移除 `AttrInspector`/`ServiceEndpointRow` 重复原生 `title`，并补齐多处 RTL 逻辑方向与 `data-slot`。
- **文档同步**：同步修正 `DESIGN.md` / `DESIGN.zh-CN.md` 过时字阶与圆角描述，补充新增 i18n 与变体参数说明，更新组件 API 目录与主题产物。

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
