---
version: "0.0.1"
name: Mapseek UI
description: "A compact, micro-radius design system for GIS analysis, map styling, data inspection, and resource management. It uses neutral OKLCH surfaces, a reserved green action color, Geist Sans for interface copy paired with Geist Mono for technical data, and a token-driven radius scale that switches cleanly to zero radius."
colors:
  background: "oklch(0.9760 0.0030 149)"
  foreground: "oklch(0.2200 0.0120 149)"
  card: "oklch(1 0 0)"
  card-foreground: "oklch(0.2200 0.0120 149)"
  popover: "oklch(1 0 0)"
  popover-foreground: "oklch(0.2200 0.0120 149)"
  primary: "oklch(0.5350 0.1680 149)"
  primary-foreground: "oklch(1 0 0)"
  secondary: "oklch(0.9320 0.0090 149)"
  secondary-foreground: "oklch(0.2600 0.0450 149)"
  muted: "oklch(0.9420 0.0050 149)"
  muted-foreground: "oklch(0.4600 0.0200 149)"
  accent: "oklch(0.9350 0.0040 149)"
  accent-foreground: "oklch(0.2200 0.0120 149)"
  destructive: "oklch(0.5550 0.1950 25)"
  warning: "oklch(0.5550 0.1550 60)"
  info: "oklch(0.5400 0.1650 245)"
  border: "oklch(0.9220 0.0040 149)"
  border-strong: "oklch(0.8400 0.0060 149)"
  input: "oklch(0.9220 0.0040 149)"
  input-surface: "transparent"
  ring: "oklch(0.5350 0.1680 149)"
  selection-bg: "oklch(0.9150 0.0520 149)"
  selection-bg-mid: "oklch(0.8750 0.0720 149)"
  selection-bg-deep: "oklch(0.8300 0.0900 149)"
typography:
  headline-lg:
    fontFamily: "Geist Variable, -apple-system, BlinkMacSystemFont, PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, ui-sans-serif, system-ui, sans-serif"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  headline-md:
    fontFamily: "Geist Variable, -apple-system, BlinkMacSystemFont, PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, ui-sans-serif, system-ui, sans-serif"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  headline-sm:
    fontFamily: "Geist Variable, -apple-system, BlinkMacSystemFont, PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, ui-sans-serif, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body-base:
    fontFamily: "Geist Variable, -apple-system, BlinkMacSystemFont, PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, ui-sans-serif, system-ui, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-lg:
    fontFamily: "Geist Variable, -apple-system, BlinkMacSystemFont, PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, ui-sans-serif, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-lg-medium:
    fontFamily: "Geist Variable, -apple-system, BlinkMacSystemFont, PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, ui-sans-serif, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0px
  body-md:
    fontFamily: "Geist Variable, -apple-system, BlinkMacSystemFont, PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, ui-sans-serif, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.3333
    letterSpacing: 0px
  body-md-medium:
    fontFamily: "Geist Variable, -apple-system, BlinkMacSystemFont, PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, ui-sans-serif, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.3333
    letterSpacing: 0px
  body-md-strong:
    fontFamily: "Geist Variable, -apple-system, BlinkMacSystemFont, PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, ui-sans-serif, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.3333
    letterSpacing: 0px
  body-sm:
    fontFamily: "Geist Variable, -apple-system, BlinkMacSystemFont, PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, ui-sans-serif, system-ui, sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-sm-medium:
    fontFamily: "Geist Variable, -apple-system, BlinkMacSystemFont, PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, ui-sans-serif, system-ui, sans-serif"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0px
  label-sm:
    fontFamily: "Geist Variable, -apple-system, BlinkMacSystemFont, PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, ui-sans-serif, system-ui, sans-serif"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.04em"
  label-md:
    fontFamily: "Geist Variable, -apple-system, BlinkMacSystemFont, PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, ui-sans-serif, system-ui, sans-serif"
    fontSize: 10px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.04em"
  data-display:
    fontFamily: "Geist Mono Variable, ui-monospace, SF Mono, Menlo, Consolas, PingFang SC, Microsoft YaHei, monospace"
    fontSize: 42px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontFeature: '"tnum" 1, "zero" 1'
rounded:
  none: 0px
  sm: 2px
  md: 4px
  lg: 6px
  xl: 8px
  full: 9999px
spacing:
  hairline: 1px
  micro: 2px
  xs: 4px
  sm: 6px
  md: 8px
  lg: 12px
  xl: 16px
  2xl: 24px
  3xl: 32px
components:
  app-shell:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    typography: "{typography.body-md-medium}"
    rounded: "{rounded.md}"
    height: 32px
    padding: 0px 10px
  button-primary-hover:
    backgroundColor: "color-mix(in oklch, {colors.primary}, transparent 20%)"
    textColor: "{colors.primary-foreground}"
  button-secondary:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.secondary-foreground}"
    typography: "{typography.body-md-medium}"
    rounded: "{rounded.md}"
    height: 32px
    padding: 0px 10px
  button-outline:
    backgroundColor: "{colors.card}"
    textColor: "{colors.foreground}"
    typography: "{typography.body-md-medium}"
    rounded: "{rounded.md}"
    height: 32px
    padding: 0px 10px
  button-destructive:
    backgroundColor: "color-mix(in oklch, {colors.destructive}, transparent 90%)"
    textColor: "{colors.destructive}"
    typography: "{typography.body-md-medium}"
    rounded: "{rounded.md}"
    height: 32px
    padding: 0px 10px
  button-xs:
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    height: 24px
    padding: 0px 8px
  button-sm:
    typography: "{typography.body-md-medium}"
    rounded: "{rounded.md}"
    height: 28px
    padding: 0px 10px
  button-lg:
    typography: "{typography.body-md-medium}"
    rounded: "{rounded.md}"
    height: 36px
    padding: 0px 10px
  icon-button-xl:
    rounded: "{rounded.md}"
    size: 40px
  accent-surface:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-foreground}"
    rounded: "{rounded.md}"
  input:
    backgroundColor: "{colors.input-surface}"
    textColor: "{colors.foreground}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    height: 32px
    padding: 0px 10px
  input-border:
    backgroundColor: "{colors.input}"
    height: 1px
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
  divider-strong:
    backgroundColor: "{colors.border-strong}"
    height: 1px
  focus-ring:
    backgroundColor: "{colors.ring}"
    size: 3px
  selected-surface:
    backgroundColor: "{colors.selection-bg}"
    textColor: "{colors.foreground}"
  selected-surface-emphasized:
    backgroundColor: "{colors.selection-bg-mid}"
    textColor: "{colors.foreground}"
  selected-surface-strong:
    backgroundColor: "{colors.selection-bg-deep}"
    textColor: "{colors.foreground}"
  warning-status:
    textColor: "{colors.warning}"
  info-status:
    textColor: "{colors.info}"
  card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.card-foreground}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: 16px
  popover:
    backgroundColor: "{colors.popover}"
    textColor: "{colors.popover-foreground}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: 12px
  badge:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    typography: "{typography.body-sm-medium}"
    rounded: "{rounded.sm}"
    height: 20px
    padding: 0px 8px
  tag:
    rounded: "{rounded.sm}"
    height: 20px
  table-header:
    backgroundColor: "{colors.muted}"
    textColor: "{colors.muted-foreground}"
    typography: "{typography.body-md-medium}"
    height: 40px
---

# Mapseek UI 设计规则

[English version](./DESIGN.md)

## 概述

Mapseek UI 是面向 GIS 分析、地图样式配置、数据检查与资源管理的紧凑微圆角组件库。地图、栅格、图表、坐标、数据结构和资源元数据承担主要视觉信息，界面外壳保持中性，通过 1px 边框分隔区域。

调色板以近中性底色为主，只将主绿色用于主操作、键盘焦点和持久选中态。Geist Sans 用于界面文案和密集面板，Geist Mono 用于对齐坐标、标识符、计数和数值数据。

核心规则：

- 亮暗画布均使用中性色，绿色只用于状态或操作。
- UI 正文与标题使用 Geist Variable（搭配中文系统黑体回退），坐标、标识符、统计与代码使用 Geist Mono Variable。
- 微圆角基于 `--radius: 0.25rem` 派生（`sm: 2px`、`md: 4px`、`lg: 6px`、`xl: 8px`），覆写 `--radius: 0rem` 可切回零圆角。
- 控件高度为 24px、28px、32px、36px、40px，间距按 4px 网格排布。40px 的 `xl` 档位仅用于顶级图标工具栏。
- 结构依赖边框和表面对比度，卡片、强调面板、地图控件和浮层可搭配单层阴影。
- 选中、加载、空态、错误和禁用状态不只依赖颜色表达。
- 桌面优先的面板布局在视口变窄时仍可正常操作。

### 唯一事实来源

- `registry/theme/registry.json` 维护运行时主题变量，包括深色值、阴影、层级、动效、图表、分类和侧栏 token。
- `registry/ui/` 维护基础组件的变体、尺寸、键盘交互与无障碍行为。
- `registry/ai-elements/` 维护基于 Base UI 原语与 Mapseek token 的 AI 对话与智能体流程组件。
- `registry/blocks/` 将基础组件组合为 GIS 和资源管理业务面板。
- `packages/docs/` 是视觉验收站点，示例源码位于 `packages/docs/src/showcases/`。
- 上方 front matter 镜像组件使用的主要亮色变量。未在此列出的运行时扩展直接写在 `registry/theme/registry.json`，不要新增冲突 token。

## 颜色

Mapseek 使用绿色轴 OKLCH 调色板搭配低彩度中性色。主绿色只标记活动状态，视觉重点保留给地图、栅格预览、图表与符号样式。

### 操作、状态与文字

- **Primary**（`{colors.primary}`）是唯一高强调操作、选中导航、键盘焦点和有限进度强调色，前景色为 `{colors.primary-foreground}`。
- **焦点环**在所有可聚焦控件上统一使用 20% 透明度的 `{colors.ring}`，宽度为 3px。
- **Secondary**（`{colors.secondary}`）和 **accent**（`{colors.accent}`）用于次级操作与成组选项，前景色使用对应的 `*-foreground` token。
- **交互与选中态**使用不同表面。普通可交互元素使用 50% 透明度的 `{colors.accent}`，与文档侧栏悬停一致。`{colors.accent}` 为中性灰，叠加 50% 并将悬停文字加深为 `{colors.foreground}`，与绿色持续选中区分开。持续选中和激活控件使用 `{colors.selection-bg}` 与 `{colors.primary}` 文字，并可递进至 `{colors.selection-bg-deep}`。它们在悬停时保留选中表面和主色文字，不改用普通悬停色，并搭配选中语义、边线、对勾或其他持续标识。`aria-expanded` 展开触发器不属于持续选中，打开时使用普通悬停表面和文字样式。卡片类元素（资源卡片、图标瓦片）是例外：悬停与选中均使用 `{colors.primary}` 5% 填充加 1px 主色边框，选中态保留该填充和边框并搭配选中语义或对勾。拖拽与缩放手柄（分割条、排序握把）在悬停时使用 `{colors.primary}` 色调（如 40%），因为中性 50% accent 填充在细条手柄上不易辨识。
- **透明度混合。** 单一语义颜色 token 与 `transparent` 混合时，明确目标 alpha（例如 primary 80%）。此场景下 `color-mix(in oklch, ...)` 与 Tailwind 编译生成的 `color-mix(in oklab, ...)` 等效。两个可见颜色混合时，必须显式声明插值空间；使用 OKLCH 时还需声明色相插值方式。
- **Destructive**、**warning** 和 **info** 是语义信号，不作装饰分类。它们必须搭配文字或图标，破坏性操作使用浅色调底色而非实心红底。

### 表面、边框与深色模式

- **Background**（`{colors.background}`）为应用底面，**card** 和 **popover** 为独立表面并搭配对应前景色。
- **Muted** 用于表头、元数据带和空态占位，不作为默认悬停填充。关键小号文字不使用 `{colors.muted-foreground}`。
- **Border** 是默认 1px 线条，**border-strong** 用于强调边界和活动拖放目标。
- 输入框与选择控件使用 `{colors.input}` 边框和 `{colors.input-surface}` 填充，亮色模式保持填充透明。
- 深色模式复用同一套语义名称并读取 `registry/theme/registry.json` 中的 `.dark` 值，而非机械反相。深色面板略亮于底面，可编辑输入框使用低对比半透明填充。
- **强调色底色反白文字改为深色文字。** 深色模式下，`{colors.primary}`、`{colors.destructive}` 和 sidebar-primary 保持略微提亮的品牌色相，前景改为深色文字（`oklch(0.1400 0.0120 149)` 或 `oklch(0.1000 0 0)`）。白字在提亮底色上对比度低于 3:1，深字接近 7:1。不要在未加深底色的前提下把文字改回白色。
- **亮色语义对比度。** 亮色模式下，`{colors.primary}`（`oklch(0.5350 0.1680 149)`）配 `{colors.primary-foreground}` 以及在 `{colors.card}` 上的对比度为 4.72:1，达到 WCAG AA（4.5:1）。`{colors.warning}`、`{colors.info}` 与 `{colors.destructive}` 在亮色表面上同样满足 WCAG AA。

### 数据调色板

图表和分类调色板属于运行时扩展。除非数据领域已有固定语义映射，否则保留 `registry/theme/registry.json` 中声明的顺序。色带、卫星影像和地图符号属于内容调色板，不重定义界面 token。

## 排版

Mapseek 使用 **Geist Variable**（搭配系统中文黑体回退）呈现界面文案和标题，使用 **Geist Mono Variable** 呈现坐标、文件名、字段名、时间戳、存储量和代码值。同家族配对保持视觉一致，同时区分正文和结构化数据。

### 字阶

| 令牌 | 字号 | 字重 | 行高 | 字距 | 用途 |
|---|---:|---:|---:|---:|---|
| `{typography.headline-lg}` | 18px | 600 | 1.2 | -0.02em | 页面和主要面板标题 |
| `{typography.headline-md}` | 15px | 600 | 1.25 | -0.02em | 弹窗和章节标题 |
| `{typography.headline-sm}` | 14px | 500 | 1.3 | -0.01em | 卡片标题和成组控件 |
| `{typography.body-base}` | 16px | 400 | 1.5 | 0 | 根文档字号与正文区域 |
| `{typography.body-lg}` | 14px | 400 | 1.5 | 0 | 显著界面文案和资源名称 |
| `{typography.body-lg-medium}` | 14px | 500 | 1.5 | 0 | 强调的资源名称和标识符 |
| `{typography.body-md}` | 14px | 400 | 1.3333 | 0 | 表格、字段和面板内容；紧凑 `button-xs` 标签 |
| `{typography.body-md-medium}` | 14px | 500 | 1.3333 | 0 | 交互控件、标签页、徽标和表头 |
| `{typography.body-md-strong}` | 14px | 600 | 1.3333 | 0 | 密集面板中的分区标题 |
| `{typography.body-sm}` | 12px | 400 | 1.5 | 0 | 元数据、计数和紧凑状态文本 |
| `{typography.body-sm-medium}` | 12px | 500 | 1.5 | 0 | 强调元数据和紧凑表头 |
| `{typography.label-sm}` | 11px | 500 | 1.2 | 0.04em | 紧凑分类和眉题标签 |
| `{typography.label-md}` | 10px | 500 | 1.2 | 0.04em | 简短分类和分区标签 |
| `{typography.data-display}` | 42px | 600 | 1 | -0.02em | 大号数值预览 |

### 排版规则

- 使用 400、500、600 字重。`data-display` 仅用于大号数值预览，不作通用页面标题。
- **字阶命名。** `label-sm` 为 11px，`label-md` 为 10px，不要按字面互换。`body-lg` 和 `body-md` 均为 14px，仅行高不同（1.5 与 1.3333），按内容密度选用。
- 大写字距仅用于简短分类或眉题标签，不用于句子或按钮。
- 坐标、统计、存储量、时间戳和计数使用等宽数字。
- 长标识符和数据值需截断并提供可查看的完整值，或允许横向滚动，不要缩小到不可读。
- 不引入反差强烈的展示字体，层级通过字号、字重、间距和结构建立。

## 布局

布局以桌面优先，按 4px 网格排布，并用 2px 和 6px 做精细对齐。相关控件靠近摆放，独立分组之间留出间距。

### 间距系统

- `{spacing.hairline}`（1px）：分隔线与边框。
- `{spacing.micro}`（2px）：图标偏移和紧密关联的状态细节。
- `{spacing.xs}`（4px）与 `{spacing.sm}`（6px）：紧凑工具栏和控件间距。
- `{spacing.md}`（8px）与 `{spacing.lg}`（12px）：字段组、行内边距和小容器。
- `{spacing.xl}`（16px）：标准卡片、弹窗和面板内边距。
- `{spacing.2xl}`（24px）与 `{spacing.3xl}`（32px）：大区块分隔与宽敞空态。

### 应用结构

- 常见框架为 **顶部栏 -> 导航或资源栏 -> 工作画布 -> 上下文面板或浮层**。
- 同一工具栏分组使用统一控件高度，持久操作放在顶部栏或面板底部。居中的 `xl` 图标工具组预留中间列；中等桌面宽度下先折叠次要信息，避免与中间控件重叠。
- 侧栏和编辑器保持固定宽度、1px 边框和独立滚动。主工作区占满剩余宽度并保持 `min-width: 0`。
- 资源网格按领域最小卡片宽度使用 `auto-fill`。表格使用有界容器加横向滚动，不硬压缩列宽。
- 字段行支持纵向、行内或响应式排布；空间充足时编辑器保留固定标签列与弹性内容列。
- 必填字段使用 `FieldLabel required` 或 `FieldLegend required`，在可读标签后追加红色 `*`，同时保留控件原生的 `required` 或 `aria-required` 语义。

### 响应式行为

- 640px 以下：弹窗底部按钮纵向堆叠，保留 16px 视口边距，多列网格收为单列，次级面板内容收进明确触发器。
- 640px 到 1023px：优先保证工作画布可用，次级栏拥挤时折叠或改为浮层覆盖。
- 1024px 及以上：使用完整桌面框架，常驻侧栏、工具栏、工作画布与上下文面板。
- 工具栏只在动作分组边界处换行，低频操作放进溢出菜单。

## 层级与阴影

Mapseek 以 1px 边框和表面对比度建立结构，在需要区分浮层时叠加单层阴影。保留 1px 边框作为轮廓，阴影只做层级辅助，不替代边框。

| 层级 | 处理方式 | 用途 |
|---|---|---|
| Flat | 仅背景 | 应用外壳、地图画布、内容区域 |
| Structured | 1px `{colors.border}`，可选单层阴影（`--shadow-xs` / `--shadow-sm`） | 面板、表格、卡片、成组控件、强调容器 |
| Selected | 选中填充加主色边线或指示器 | 当前行、资源、图层或导航项 |
| Floating | 1px 边框/环的 Popover 表面，搭配 `--elevation-popup`（菜单/浮层）或 `--elevation-modal`（弹窗/抽屉） | 菜单、popover、dialog、sheet、toast |
| Map floating | 带边框且对比清晰的表面，搭配 `--shadow-map-float` | 直接叠加在地图上的控件 |

- Tooltip 是例外：使用反色表面（`{colors.foreground}` 填充配 `{colors.background}` 文字，无边框），与可交互的 popover 和菜单区分。
- **装饰阴影。** 卡片、强调容器、地图控件与浮层允许使用单层柔和阴影（`--shadow-2xs`–`--shadow-md`、`--shadow-map-float`、`--elevation-popup`、`--elevation-modal`）。深色模式下 `--shadow-color`、`--elevation-popup` 和 `--elevation-modal` 会同步加深。不使用大范围重模糊阴影、彩色光晕或在嵌套容器上叠加多层阴影。
- Dialog 遮罩保持轻量（`black/10`），可加轻微 blur 保留空间上下文。
- 基础组件只使用短促的透明度、颜色和小位移过渡，尊重 reduced motion，不为常规 UI 增加长动画。
- 按以下 `z-index` 分层，不随意累加数值：

| 层级 | 用途 |
|---|---|
| `z-[1]` / `z-10` | 局部叠放（粘性表头、分组头、聚焦态按钮组/标签页） |
| `z-20` | 应用顶栏、面板顶栏与局部操作浮标 |
| `z-30` | 工作区内嵌工作表（如 `AttrTableSheet`） |
| `z-50` | 独立浮层、模态与抽屉（Popover、Dropdown、ContextMenu、Select、Dialog、AlertDialog、Sheet、Tooltip） |

## 形状

Mapseek 使用由 `--radius`（默认 `0.25rem` = 4px）派生的**微圆角体系**。在主题中覆写 `--radius: 0rem` 即可让全部基础组件切回零圆角，无需改组件源码。

| 令牌 | 公式 | 默认值 | 用途 |
|---|---|---:|---|
| `{rounded.none}` | `0px` | 0px | 贴边面板、抽屉（`Sheet`）、滚动条、数据行/网格按钮 |
| `{rounded.sm}` | `calc(var(--radius) * 0.5)` | 2px | 复选框、Badge、Tag、Kbd、滑块、进度条、骨架屏、菜单项 |
| `{rounded.md}` | `var(--radius)` | 4px | 标准与 `xs` 按钮、输入框、选择框、Toggle、Tooltip、消息气泡、Toast |
| `{rounded.lg}` | `calc(var(--radius) * 1.5)` | 6px | 卡片、表格、Popover、下拉/右键菜单、Command 面板、Alert、Dialog、AlertDialog、Artifact |
| `{rounded.xl}` | `calc(var(--radius) * 2)` | 8px | 预留的内联圆角上限 |
| `{rounded.full}` | `9999px` | 9999px | 圆形状态点、头像、Radio、胶囊 Switch、关闭圆标 |

- 默认比例下内联圆角不超过 `8px`，不引入大胶囊按钮或 `>= 12px` 大圆角卡片。
- 纯图标控件为正方形，遵循 24px、28px、32px、36px、40px（`xl`）尺寸体系。`xl` 使用 20px 图标，仅用于内部行高至少 40px 的工具栏。
- 默认图标集为 Tabler Icons。同一工具栏或行内保持图标尺寸和线宽一致。
- 分隔线统一为 1px，不叠加描边、不使用粗线或装饰边框。
- `packages/docs/public/img/mapseek.png` 保持完整透明且不作修改。
- 棋盘格、色带、字形样张和地图缩略图仅放在边界明确的数据预览区内。

## 组件

组件遵循固定归属顺序：theme -> primitives -> domain blocks -> product screens。主题定义 token，基础组件定义可复用控件，业务组件组合 GIS 流程，应用负责数据和业务操作。

### 样式归属与 lint

改动后运行 `pnpm lint:all`。Oxlint（`.oxlintrc.json`）运行 `shadcn/no-restyle`、`shadcn/no-raw-colors`、`shadcn/no-unknown-classes` 和 `shadcn/require-static-classes`，`packages/docs/src/showcases` 与 `examples` 还会启用 `shadcn/no-inline-styles`。`shadcn/no-restyle` 检查基础组件调用处，`registry/ui` 负责样式实现。`className` 仅用于位置、宽度、溢出和响应式布局，可复用的外观与状态通过基础组件属性表达：

- `Button`：`variant="plain"` 用于无背景文字操作，`field` 用于输入式触发器，`card` 用于资源预览，`menu` 用于选项，`nav` / `nav-leaf` 用于侧边栏导航行，`row` 用于可交互数据行，`map` 用于不透明地图控件。持久选中态用 `selected`，文字色用 `tone`，调用处继续保留 `aria-pressed`、`aria-current` 等语义。
- `Button` 的 content、tile、card 和 menu 尺寸管理内边距与间距，`motion="none"` 关闭行操作位移，`reveal` 让悬停操作在聚焦和触屏下同样可见。小型 `dismiss` 是移除色带停靠点的圆形浮层例外。
- `FieldGroup`、`Field`、`FieldSet` 通过 `density` 控制紧凑间距。`FieldGroup` 的 panel、section、options 变体负责自身边框和内边距。
- `Input` 提供 `controlSize`、`leadingIcon`、`numeric`，`InputNumber` 通过 `reserveControls` 预留步进按钮空间，不在调用处写后代选择器覆盖样式。
- `PopoverContent` 的 flush、bare、compact 变体和 `DialogContent` 的 flush、panel 变体管理内容间距。`ToggleGroupItem selection="soft" | "solid"`、分类和状态 `Badge` 变体以及 `Progress tone="warning" | "destructive"` 将状态色收口在基础组件内。

无样式布局组件周围的一次性边框或间距写在普通包装容器上。不要关闭 lint 规则，也不要把任意样式挪到别的属性里绕过检查。

### 按钮与操作

- **`button-primary`** 高 32px，14px/500 字重，水平内边距 10px。每个局部任务只放一个主操作。悬停降低主色强度，按下下移 1px，聚焦显示焦点环。紧凑的 24px `button-xs` 是例外，使用 14px/400 字重。
- **outline、secondary、ghost、link 变体**在不引入第二种动作色的前提下区分层级。`link` 仅用于行内导航或低框架操作。
- **`button-destructive`** 使用浅色危险底色、`border-destructive/10` 边框与危险文字。悬停时底色与边框提升为 `hover:bg-destructive/20` 和 `hover:border-destructive/20`。不可逆或难恢复的操作需要确认。
- **`button-group`** 沿共用边连接相邻 `Button`，支持横向和纵向排列，合并内部边框，并将聚焦子项抬升至相邻项之上。
- **图标按钮**为 24–40px 正方形。`xl` 为 40px、内含 20px 图标，用于行高 40px 的顶级工具栏。必须提供可访问名称，图标含义不直观时加上 tooltip。

### 表单与选择

- **`input`** 高 32px，使用 `{rounded.md}` 圆角、14px/400 字重、1px 输入边框、10px 水平内边距与透明亮色底色。placeholder 只提示格式，不能代替标签。
- **透明输入框对比度契约。** `input`、`textarea`、`input-group`（含 combobox 输入框）、`select-trigger`、`native-select` 和 `combobox-chips` 使用 `{colors.input-surface}`，文字对比度需与承载背景合成后评估。它们只能放在 `background`、`card` 或 `popover` 上，且在每个支持主题下达到 4.5:1。不得放在 primary、destructive、影像、地图、图表或其他未列出的彩色背景上。`muted` 在显式加入对比度矩阵前不属于允许宿主。Select 和 Combobox 弹层保持不透明 `{colors.popover}`，单个 chip 保留自身状态色。
- **`field`** 组合标签、说明、控件和错误信息。无效控件设置 `aria-invalid` 并显示错误文案，`FieldError` 通过 `role="alert"` 播报。
- **`button-radio-group`** 是相连的单选控件。默认选中态为实心 `{colors.primary}` 配 `{colors.primary-foreground}` 文字；`soft` 选中态为 `{colors.selection-bg}` 配 `{colors.primary}` 文字，悬停时保持选中。高度支持 `xs`/`sm`/`default`/`lg`（24/28/32/36px）。
- **Checkbox、Switch、Slider、Select、Combobox、Toggle、Tabs** 保留 Base UI 键盘语义。勾选和选中态需要悬停之外的持久标识。
- **紧凑选择控件区分可见尺寸和指针命中区。** Checkbox 与 Radio 可见标记为 16×16px，Slider 滑块为 12×12px，伪元素将其命中区分别扩大到 40×32px、32×32px 和 28×28px，因此不属于 24/28/32/36px 控件高度刻度。`textarea` 最小高度为 64px（两行默认输入框高度）并随内容增高，同样不纳入该刻度。
- **`switch`** 保留紧凑轨道：`default` 为 32×18px（滑块 16px），`sm` 为 24×14px（滑块 12px），`after` 指针命中区在轨道上下各扩展 8px，是通用控件高度刻度的显式例外。

### 容器与浮层

- **`card`** 使用 1px `{colors.border}` 边框和 `{rounded.lg}` 圆角分组内容，默认内边距 16px，紧凑变体 12px。
- **`dialog`** 使用 `DialogContent -> DialogHeader / DialogBody / DialogFooter`，16px 内边距，配可读标题和末端对齐底部操作，窄屏时操作纵向堆叠。
- **`sheet`** 承载长编辑或详情流程。**Popover**、**Dropdown**、**Context Menu**、**Command** 和 **Tooltip** 提供局部选择而不遮挡主画布。

### 数据与业务组件

- **`table`** 带边框且可横向滚动。表头高 40px，紧凑单元格用 14px/400 字重，表头用 14px/500 字重。
- **`badge`** 高 20px、水平内边距 8px，用于简短的高强调状态或计数。默认底色为主绿色配反白文字，`secondary`、浅色 `destructive`、`outline`（主色边框与文字）、`ghost` 和 `link` 覆盖其余层级。
- **`tag`** 基于 `Badge` 派生，用于静态分类、简短元数据和低干扰状态。`xs`/`sm`/`default`/`lg`/`xl` 高度为 12px、16px、20px、24px、28px，默认使用浅色描边，支持分类色（`green`、`blue`、`yellow`、`orange`、`purple`、`cyan`、`gray`）与语义色 `info`、`destructive`。它不在 24–40px 控件高度刻度内，各档使用 `{rounded.sm}` 圆角，内边距、间距和直接 SVG 尺寸同步缩放。不在 `Tag` 里放长文本，也不把它当链接或按钮。
- **`Badge` 与 `Tag` 的选用。** 短状态或计数需要强调时用 `Badge`，在密集内容旁展示静态分类、元数据或低干扰状态时用 `Tag`。
- **Progress、Skeleton、Empty、Toast 与 NotificationCenter** 按反馈范围选用，持久状态不能只靠短暂 toast 提示。
- **MapControls、MapCoordinateStatus 与 MapSwitcher** 使用地图浮层阴影，并保留无障碍标签或 tooltip。
- **LayerPanel、AttrTable、AttrInspector 与 JsonEditor** 与基础组件保持一致的数据密度、可注入文案、溢出处理和状态可见性。

### 对话与 AI 组件

- **聊天原语**（`MessageScroller`、`Message`、`Bubble`、`Attachment`、`Marker`、`Trace`）与 **`registry/ai-elements/*`**（`Conversation`、`PromptInput`、`Reasoning`、`Plan`、`Tool`、`Task`、`Queue`、`Sources`、`InlineCitation`、`Confirmation`、`CodeBlock`、`Shimmer`）沿用微圆角、1px 边框与等宽字体 token。消息与工具正文启用 `wrap-anywhere` 或 `wrap-break-word`，避免长坐标、文件路径和 JSON 溢出。
- **对话结构。** 使用 `MessageScroller`、`Message` 和 `Bubble` 组合会话（用 `align` 和 `variant` 表达发言方与语气），用 `Attachment` 展示文件，用 `Marker` 展示分隔线或系统注记。
- **折叠式过程块。** `Reasoning`、`Tool`、`Task`、`Plan`、`Queue` 和 `Sources` 保持紧凑布局、明确状态标识与持久展开/收起触发器。
- **流式扫光。** `Shimmer` 复用 `registry/theme/registry.json` 中的 `@keyframes mapseek-ai-shimmer`，并保留 `motion-safe` 与 `forced-colors` 降级。

## 规范清单

### 应该做

- 添加局部样式前，先使用语义主题 token 和既有基础组件变体。
- 相邻控件保持统一高度，遵循 4px 间距网格。
- 绿色只用于主操作、键盘焦点、持续选中和高价值进度。
- 状态色必须搭配文字、图标、边框、进度或其他结构指示。
- 验证亮色、深色、键盘导航、RTL、窄屏宽度、溢出、减弱动效以及加载、空态和错误态。
- 公开视觉契约变动时，同步更新主题、本文档、双语文档与对应示例。

### 避免做

- 不引入营销页式留白、展示型大标题字体、渐变、玻璃拟态或装饰性模糊。
- 不在控件、卡片、面板、弹窗、菜单或字段上使用 `>= 12px` 大圆角，圆角统一由 `--radius` 派生。
- 不使用大范围重模糊阴影、彩色光晕或在嵌套容器上叠加阴影，阴影应服从于 1px 边框。
- 不把主绿色用于无关分类、所有图表序列或装饰元素。
- 存在语义 token 时，不在组件中硬编码颜色值。
- 不把必要操作藏在无标签图标、仅悬停显示或仅靠颜色区分的样式后面。
- 不重复实现基础组件行为，也不在业务组件中写死产品文案和网络请求。
