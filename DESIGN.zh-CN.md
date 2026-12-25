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
  border: "oklch(0.8850 0.0080 149)"
  border-strong: "oklch(0.7650 0.0120 149)"
  input: "oklch(0.8250 0.0110 149)"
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
    backgroundColor: "{colors.background}"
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
    rounded: "{rounded.sm}"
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
    padding: 10px
  badge:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    typography: "{typography.body-md-medium}"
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

## Overview

Mapseek UI 是 GIS 分析、地图样式配置、数据检查与资源管理的工作界面。它采用**精度优先的技术极简主义**：紧凑、沉静，并清晰表达状态。它应像经过校准的专业仪器，而不是营销网站。地图、栅格、图表、坐标、模式和资源元数据是视觉内容；界面框架只负责组织和操作这些内容。

界面的核心节奏是近中性的画布、带 1px 边界的微圆角表面，以及仅用于当前动作、焦点或选择的克制绿色。Geist Sans 保证界面文案与长面板清晰易读，Geist Mono 则让坐标、标识符、计数和数据值在长时间桌面工作中保持整齐对齐。

**关键特征：**

- 中性亮暗画布；绿色具备功能性，而非装饰性。
- Geist Variable（搭配中文黑体回退）用于 UI 正文与标题；Geist Mono Variable 专用于坐标、标识符、统计与代码等技术数据。
- 由 `--radius: 0.25rem` 派生的微圆角刻度（`sm: 2px`、`md: 4px`、`lg: 6px`、`xl: 8px`）；覆写 `--radius: 0rem` 即可无损切回纯直角。
- 控件高度使用 24px、28px、32px、36px、40px，并遵循 4px 间距节奏；40px 的 `xl` 档位仅用于顶级图标工具组。
- 以边界和底色变化作为结构基础，并在卡片、强调面板、地图控件和浮层上搭配单层阴影。
- 选中、加载、空、错误和禁用状态绝不只依赖颜色。
- 桌面优先的数据与面板布局在空间收窄时仍可理解。

### Source of Truth

- `registry/theme/registry.json` 拥有运行时主题变量，包括深色值、阴影与层级刻度、动效、图表、分类和侧栏令牌。
- `registry/ui/` 拥有基础组件的变体、尺寸、键盘行为和可访问性。
- `registry/blocks/` 将基础组件组合为 GIS 与资源管理模式。
- `packages/docs/` 是视觉验收面（示例源码位于 `packages/docs/src/showcases/`）。
- 本文件 front matter 镜像组件消费的主亮色主题变量。未在这里表示的运行时扩展应使用 `registry/theme/registry.json`，不得创建竞争令牌。

## Colors

Mapseek 使用由低彩度中性色包围的绿色轴 OKLCH 调色板。主绿色只标记有意义的活动状态；地图、栅格预览、图表和符号系统仍应是视觉重点。

### Action, State, and Text

- **Primary**（`{colors.primary}`）是唯一高强调动作、选中导航样式、键盘焦点来源和有限的进度强调；其前景色为 `{colors.primary-foreground}`。
- **焦点环** 统一使用 20% 透明度的 `{colors.ring}`，宽度为 3px，适用于所有键盘可聚焦控件。
- **Secondary**（`{colors.secondary}`）和 **accent**（`{colors.accent}`）用于低强调动作和成组选项；前景色使用对应的 `*-foreground` 令牌。
- **交互与选择** 使用不同表面：普通可交互元素默认使用 50% 透明度的 `{colors.accent}`，与文档侧栏 hover 处理保持一致。`{colors.accent}` 现为中性灰，以 50% 叠加并将文字加深至 `{colors.foreground}`，与绿色持续选中在色系上明确区分。持续选中和激活控件使用完整的 `{colors.selection-bg}` token 和 `{colors.primary}` 文字，并可递进至 `{colors.selection-bg-deep}`；它们在 hover 时保持原状态表面与主色文字，不再应用普通 hover 处理，同时必须搭配选中语义、边缘、勾选或其他持续性标识。`aria-expanded` 展开触发器不属于持续选中：打开时与其普通 hover 使用完全相同的表面和文字处理。卡片类元素（资源卡片、图标瓦片）为醒目例外：hover 与选中均使用 `{colors.primary}` 5% 填充加 1px 主色绿框；选中态以同样的填充和绿框作为持续标识，并搭配选中语义或勾选标记。拖拽与缩放手柄（分割条、排序握把）是另一类例外：hover 使用 `{colors.primary}` 色调（如 40%）作为动作可供性信号，因为中性 50% accent 填充在细条手柄上无法辨识。
- **透明度混合。** 对单一语义颜色 token 与 `transparent` 的混合，应明确目标 alpha（例如 primary 保留 80% 不透明度）。此场景下，`color-mix(in oklch, ...)` 与 Tailwind 透明度工具生成的 `color-mix(in oklab, ...)` 等效，均符合规范。此例外不适用于两个可见颜色的混合：必须显式指定插值空间；使用 OKLCH 时还必须指定色相插值方法。
- **Destructive**、**warning** 与 **info** 是语义信号，不是装饰分类；必须搭配文字或图标，破坏性动作使用浅色调而非实心红色。

### Surfaces, Borders, and Dark Theme

- **Background**（`{colors.background}`）是应用底面；**card** 和 **popover** 是使用对应前景令牌的独立表面。
- **Muted** 支持表头、元数据带和空状态骨架，不再作为默认交互 hover 填充；关键小号文字不得使用 `{colors.muted-foreground}`。
- **Border** 是默认 1px 结构；**border-strong** 仅用于强调边界和活动拖放目标。
- 输入框和选择控件的输入表面使用 `{colors.input}` 边界与 `{colors.input-surface}` 填充；亮色主题有意保持透明填充。
- 深色模式通过运行时主题的 `.dark` 值复用相同语义名，而非机械反相。深色面板只略亮于应用底面，可编辑输入框使用克制的半透明填充。
- **强调填充反转前景而非底色。** 深色模式下，`{colors.primary}`、`{colors.destructive}` 与 sidebar-primary 保持品牌色相（略微提亮），前景切换为深色文字（`oklch(0.1500 0.0100 149)` / `oklch(0.1000 0 0)`）。此为有意为之：白字在提亮后的底色上对比度不足 3:1，深字可保持约 7:1。如不同时加深底色，不要将白字"改回"。
- **亮色语义对比度。** 亮色模式下，`{colors.primary}`（`oklch(0.5350 0.1680 149)`）配 `{colors.primary-foreground}` 以及在 `{colors.card}` 上的对比度已达 4.72:1，满足 WCAG AA 4.5:1 标准。`{colors.warning}`、`{colors.info}` 与 `{colors.destructive}` 在亮色表面上同样满足 WCAG AA 对比度要求。

### Data Palettes

图表和分类调色板属于运行时扩展。除非数据领域提供稳定的语义映射，否则应保持 `registry/theme/registry.json` 中声明的顺序。色带、卫星影像和地图符号属于内容调色板，绝不能重定义界面调色板。

## Typography

Mapseek 将 **Geist Variable**（搭配中文系统黑体回退）作为 UI 正文与标题字体，将 **Geist Mono Variable** 专用于坐标、文件名、字段名、时间戳、存储量和类代码值等技术数据。同家族字体配对既保持统一视觉语言，也让说明文字与结构化数据拥有清晰层级。

### Hierarchy

| 令牌 | 字号 | 字重 | 行高 | 字距 | 用途 |
|---|---:|---:|---:|---:|---|
| `{typography.headline-lg}` | 18px | 600 | 1.2 | -0.02em | 页面和主要面板标题 |
| `{typography.headline-md}` | 15px | 600 | 1.25 | -0.02em | 弹窗和章节标题 |
| `{typography.headline-sm}` | 14px | 500 | 1.3 | -0.01em | 卡片标题和成组控件 |
| `{typography.body-base}` | 16px | 400 | 1.5 | 0 | 根文档尺度和偏正文表面 |
| `{typography.body-lg}` | 14px | 400 | 1.5 | 0 | 显著界面文案和资源名称 |
| `{typography.body-lg-medium}` | 14px | 500 | 1.5 | 0 | 强调的资源名称和标识符 |
| `{typography.body-md}` | 14px | 400 | 1.3333 | 0 | 表格、字段和面板中的内容文字；紧凑的 `button-xs` 标签 |
| `{typography.body-md-medium}` | 14px | 500 | 1.3333 | 0 | 交互控件、标签页、徽章和表头 |
| `{typography.body-md-strong}` | 14px | 600 | 1.3333 | 0 | 密集面板中的面板和区块标题 |
| `{typography.body-sm}` | 12px | 400 | 1.5 | 0 | 元数据、计数和紧凑状态文本 |
| `{typography.body-sm-medium}` | 12px | 500 | 1.5 | 0 | 强调的元数据和紧凑表头 |
| `{typography.label-sm}` | 11px | 500 | 1.2 | 0.04em | 紧凑分类和眉线标签 |
| `{typography.label-md}` | 10px | 500 | 1.2 | 0.04em | 简短分类和章节标签 |
| `{typography.data-display}` | 42px | 600 | 1 | -0.02em | 特殊数据或样张预览 |

### Type Rules

- 使用 400、500、600 字重。data-display 是例外，不是通用页面标题样式。
- **既有字阶命名说明：** `label-sm`（11px）大于 `label-md`（10px）属于既有兼容性命名，请勿按字面大小反选；`body-lg` 与 `body-md` 同为 14px，仅行高不同（1.5 vs 1.3333），按内容密度选用。
- 大写字距仅用于简短分类或眉题，不能用于句子或按钮。
- 坐标、统计、存储量、时间戳和计数使用等宽数字。
- 长标识符和数据值必须以可发现的完整值截断，或允许横向滚动；不得缩小到不可读。
- 不引入对比强烈的编辑型或几何展示字体。层级来自字号、字重、间距和结构。

## Layout

布局系统以桌面优先，并基于 4px 基线；2px 和 6px 用于精确对齐。相关控件保持紧凑，独立分组之间保留呼吸空间。

### Spacing System

- `{spacing.hairline}`（1px）：规则线与边界。
- `{spacing.micro}`（2px）：图标校正和紧密耦合的状态细节。
- `{spacing.xs}`（4px）和 `{spacing.sm}`（6px）：紧凑工具栏与控件间距。
- `{spacing.md}`（8px）和 `{spacing.lg}`（12px）：字段组、行内边距和小容器。
- `{spacing.xl}`（16px）：标准卡片、弹窗和面板内边距。
- `{spacing.2xl}`（24px）和 `{spacing.3xl}`（32px）：主要分隔与宽松空状态。

### Application Structure

- 通用框架为**顶部栏 → 导航或资源栏 → 工作画布 → 上下文面板或浮层**。
- 工具栏的同一控件簇使用一种高度；持久动作保留在顶部栏或面板 footer。居中的 `xl` 图标工具组应拥有预留的中间列；中等桌面宽度下先折叠次要上下文，避免与中间控件重叠。
- 侧栏和编辑器应有稳定宽度、1px 边界和独立滚动。主工作区占用剩余宽度，并必须保持 `min-width: 0`。
- 资源网格使用带领域最小卡片宽度的 `auto-fill`；表格使用有边界的容器和横向滚动，不压缩列宽。
- 字段行可纵向、行内或响应式排列；空间允许时编辑器保留稳定的标签列与弹性内容列。
- 必填字段名称使用 `FieldLabel required` 或 `FieldLegend required`。这些基础组件会在可读名称后直接追加破坏色红色 `*`；控件本身仍保留对应的原生 `required` 或 `aria-required` 语义。

### Responsive Behavior

- 小于 640px 时，弹窗动作纵向排列，保留 16px 视口边距，多列网格收为单列，次级面板内容移入明确触发器。
- 640px 至 1023px 时，优先保留工作画布；次级栏会令地图、表格或编辑器不可用时，应折叠或覆盖它。
- 大于等于 1024px 时，使用完整桌面框架：持久侧栏、工具栏、工作画布和上下文面板。
- 工具栏只在有意义的动作组边界换行；低频动作优先放入 overflow 菜单。

## Elevation & Depth

Mapseek 采用**边界优先、表面优先**的层级，并在需要帮助建立空间层次处搭配单层装饰与浮层阴影。始终保留清晰的 1px 边界作为结构轮廓；阴影用于强化层级，而非取代边界。

| 层级 | 处理方式 | 用途 |
|---|---|---|
| Flat | 仅背景 | 应用框架、地图画布、内容区域 |
| Structured | 1px `{colors.border}`，可选单层阴影（`--shadow-xs` / `--shadow-sm`） | 面板、表格、卡片、成组控件、强调容器 |
| Selected | 选中填充加主色边缘或指示器 | 当前行、资源、图层或导航项 |
| Floating | 带 1px 边界或 ring 的 Popover 表面，搭配 `--elevation-popup`（菜单/浮层）或 `--elevation-modal`（弹窗/抽屉） | 菜单、popover、dialog、sheet、toast |
| Map floating | 带边界且对比清晰的表面，搭配 `--shadow-map-float` | 直接位于地图内容上方的控件 |

- Tooltip 是有意例外：使用反色表面（`{colors.foreground}` 填充配 `{colors.background}` 文字，无边界），让提示与可交互 popover、菜单保持视觉区分。
- **装饰阴影。** 允许在卡片、强调容器、地图控件与浮层上使用柔和单层阴影（`--shadow-2xs`–`--shadow-md`、`--shadow-map-float`、`--elevation-popup`、`--elevation-modal`）。深色模式下，`--shadow-color` 会与 `--elevation-popup` / `--elevation-modal` 同步加深。禁止大范围厚重模糊、彩色霓虹光晕或在嵌套容器上重复叠加阴影。
- Dialog 遮罩保持轻量（`black/10`），可使用小幅 blur 以保留空间上下文。
- 既有基础组件使用短促、功能性的过渡；优先透明度、颜色和小位移，并尊重 reduced motion，常规 UI 不得加入冗长动画。
- 使用以下既定 `z-index` 层级表，不得临时递增 `z-index`：

| 层级 | 用途 |
|---|---|
| `z-[1]` / `z-10` | 局部叠放（粘性表头、分组头、聚焦态按钮组/标签页） |
| `z-20` | 应用顶栏、面板顶栏与局部操作浮标 |
| `z-30` | 工作区内嵌工作表（如 `AttrTableSheet`） |
| `z-50` | 独立浮层与模态（Popover、Dropdown、ContextMenu、Select、Dialog、AlertDialog、Tooltip） |
| `z-[1060]` | 全局侧边抽屉（`Sheet`） |

## Shapes

Mapseek 使用**由 Token 驱动的微圆角体系**，基于 `--radius`（默认 `0.25rem` = 4px）乘法派生。在主题中覆写 `--radius: 0rem` 即可在不修改任何组件源码的情况下切换回纯直角风格。

| 令牌 | 公式 | 默认值 | 用途 |
|---|---|---:|---|
| `{rounded.none}` | `0px` | 0px | 贴边面板、抽屉（`Sheet`）、滚动条、数据行/网格按钮 |
| `{rounded.sm}` | `calc(var(--radius) * 0.5)` | 2px | 复选框、Badge、Tag、Kbd、滑块、进度条、骨架屏、`xs` 按钮、菜单项 |
| `{rounded.md}` | `var(--radius)` | 4px | 标准按钮、输入框、选择框、Toggle、Tooltip、消息气泡、Toast |
| `{rounded.lg}` | `calc(var(--radius) * 1.5)` | 6px | 卡片、表格、Popover、下拉/右键菜单、Command 面板、Alert、Artifact |
| `{rounded.xl}` | `calc(var(--radius) * 2)` | 8px | Dialog 与 AlertDialog |
| `{rounded.full}` | `9999px` | 9999px | 圆形状态点、头像、Radio、胶囊 Switch、关闭圆标 |

- 保持圆角克制（默认不超过 `8px`），不要引入消费级大胶囊按钮或 `>= 12px` 的大圆角卡片。
- 纯图标控件为正方形，并遵循 24px、28px、32px、36px、40px（`xl`）尺寸体系。`xl` 内部图标为 20px，仅用于内部工具栏行高至少为 40px 的场景。
- Tabler Icons 是默认图标语言；同一工具栏或行中保持一致的图标尺寸和 stroke。
- 分隔线为 1px；不要叠加描边、使用粗线或增加装饰边框来制造层级。
- `public/img/mapseek.png` 必须保持完整、透明且不修改。
- 棋盘格、色带、字形样张和地图缩略图仅属于边界明确的数据预览区。

## Components

组件遵循固定归属：theme → primitives → domain blocks → product screens。主题定义语义值，基础组件定义可复用行为，blocks 定义 GIS 组合，产品提供数据和业务动作。

### 样式归属与 lint

修改后运行 `pnpm lint:all`。通过 Oxlint（`.oxlintrc.json`）运行
`shadcn/no-restyle`、`shadcn/no-raw-colors`、`shadcn/no-unknown-classes` 与
`shadcn/require-static-classes`；`packages/docs/src/showcases` 与 `examples` 同时启用
`shadcn/no-inline-styles`。其中 `shadcn/no-restyle` 检查基础组件的调用处，
`registry/ui` 负责样式实现。`className` 仅用于位置、宽度、溢出和响应式布局；
可复用外观和状态通过基础组件属性表达：

- `Button` 的 `plain` 用于无背景文字操作，`field` 用于输入式触发器，
  `card` 用于资源预览，`menu` 用于选项，`nav`/`nav-leaf` 用于侧边栏导航行，
  `row` 用于可交互数据行，`map` 用于不透明地图控件。持久选中态使用 `selected`，文字色使用 `tone`；
  调用处继续保留 `aria-pressed`、`aria-current` 等语义。
- Button 的 content、tile、card、menu 尺寸管理内边距和间隔；
  `motion="none"` 禁止行操作按钮位移，`reveal` 同时支持悬停、键盘聚焦和触屏。
  小型 `dismiss` 是用于移除色带停靠点的圆形浮层例外。
- `FieldGroup`、`Field`、`FieldSet` 使用 `density` 表达紧凑间距；
  FieldGroup 的 panel、section、options 变体负责容器边框与内边距。
- `Input` 使用 `controlSize`、`leadingIcon`、`numeric`；
  `InputNumber reserveControls` 预留操作按钮空间，不在调用处覆盖后代样式。
- PopoverContent 的 flush、bare、compact 和 DialogContent 的 flush、panel
  变体管理内容间距；ToggleGroupItem 的 soft/solid 选中样式、Badge 分类与状态变体、
  Progress 的 warning/destructive 色调统一由基础组件管理。

无样式布局组件周围的一次性边框、内容间距放在普通容器中。
不要关闭 lint，或把任意样式换到其他属性中来绕过检查。

### Buttons and Actions

- **`button-primary`** 是高 32px、14px/500 字重、10px 水平内边距的绿色动作；每个局部任务仅有一个主导动作。Hover 降低主色强度，按下可下移 1px，焦点应有可见 ring。紧凑的 24px `button-xs` 是明确例外，使用 14px/400 字重。
- **outline、secondary、ghost、link 变体**在不创建新动作色的前提下保持层级；`link` 仅用于真实行内导航或低框架动作。
- **`button-destructive`** 使用浅色危险表面、`border-destructive/10` 边框与危险文字；hover 时表面与边框同时提升为 `hover:bg-destructive/20` 和 `hover:border-destructive/20`。结果不可逆或难以恢复时要求确认。
- **`button-group`** 以共用边缘连接相关 Button 控件；可横向或纵向排列，折叠相邻内部边框，并将获得焦点的子项提升至相邻项之上。
- **图标按钮**为 24–40px 正方形。`xl` 为 40px，内部图标为 20px，用于提供 40px 内部行高的顶级工具栏。必须有可访问名称；图标含义不自明时增加 tooltip。

### Forms and Selection

- **`input`** 高 32px、微圆角（`{rounded.md}`）、14px/400 字重、1px 输入边界、10px 水平内边距，并使用透明的亮色主题填充；placeholder 提供辅助，不能取代标签。
- **透明输入框对比度契约。** `input`、`textarea`、`input-group`（包括 combobox 输入框）、`select-trigger`、`native-select` 和 `combobox-chips` 使用 `{colors.input-surface}`，因此文字对比度必须在与承载表面合成后评估。它们只能置于 `background`、`card` 或 `popover`；每个支持主题中，文字对比度矩阵必须达到 4.5:1。不得置于 primary、destructive、影像、地图、数据可视化或其他未列出的彩色表面。`muted` 在显式加入对比度矩阵前不属于允许承载表面。Select 与 Combobox 的弹层继续使用不透明的 `{colors.popover}` 表面；单个 chip 保留自身的状态填充。
- **`field`** 组合标签、说明、控件和错误信息；无效控件应暴露 `aria-invalid` 和可见错误文案；`FieldError` 通过 `role="alert"` 宣告。
- **`button-radio-group`** 是相连的单选选择控件。`default` 的选中态为实心 `{colors.primary}` 与 `{colors.primary-foreground}` 文字；`soft` 的选中态使用 `{colors.selection-bg}` 与 `{colors.primary}` 文字，并在 hover 时保持选中态。它支持 24/28/32/36px 的 `xs`/`sm`/`default`/`lg` 高度。
- **checkbox、switch、slider、select、combobox、toggle、tabs** 保持既有 Base UI 键盘语义；勾选和选中状态必须有 hover 之外的持续性标识。
- **紧凑选择控件区分可见尺寸与指针命中区。** Checkbox 和 Radio 的可见标记均为 16×16px，Slider thumb 为 12×12px；其伪元素分别将指针命中区扩展至 40×32px、32×32px 和 28×28px。因此，这些可见标记不属于 24/28/32/36px 的单行与图标控件尺寸体系。`textarea` 是多行输入，最小高度为 64px（两个默认输入行），并随内容增长；其最小高度同样不属于该尺寸体系。
- **`switch`** 保留紧凑的视觉轨道：`default` 为 32×18.4px、拇指为 16px，`sm` 为 24×14px、拇指为 12px。其 `after` 指针目标在视觉轨道上下各扩展 8px；这些轨道是通用控件高度刻度的明确例外。

### Containers and Overlays

- **`card`** 使用 `{rounded.lg}` 微圆角与 1px `{colors.border}` 边框组织相关内容，默认间距 16px，紧凑变体 12px。
- **`dialog`** 使用 `DialogContent → DialogHeader / DialogBody / DialogFooter`，16px 内边距、易读标题和末端对齐 footer 动作；窄屏时动作纵向堆叠。
- **`sheet`** 承载长编辑或详情工作流；**popover、dropdown、context menu、command、tooltip** 提供局部浮动选择且不遮蔽当前任务。

### Data and Domain Blocks

- **`table`** 有边界并可横向滚动；表头高 40px，紧凑单元格使用可读的 14px/400 数据字体，表头使用 14px/500 字重。
- **`badge`** 高 20px、水平内边距 8px，仅承载短促的高强调状态或计数。默认表面为品牌绿底配反白文字；`secondary`、着色 `destructive`、`outline`（primary 描边与文字）、`ghost`、`link` 变体覆盖其余层级。
- **`tag`** 基于 Badge 改造，是用于低干扰分类、简短元数据和轻量状态的静态短文本标签。`xs`/`sm`/`default`/`lg`/`xl` 高度依次为 12px、16px、20px、24px、28px。默认使用柔和浅底描边，支持分类色（`green`/`blue`/`yellow`/`orange`/`purple`/`cyan`/`gray`）以及语义色 `info`、`destructive`。这是 24–40px 控件高度体系之外的标签例外；每档保持零圆角，并同步调整内边距、间距和直接 SVG 尺寸。不得在 Tag 中放置长值，也不得将其用作链接或按钮。
- **`Badge` 与 `Tag` 的选用边界。** 短状态或计数需要高强调时选 `Badge`；在密集内容旁承载静态分类、元数据或柔和语义状态标签时选 `Tag`。
- **progress、skeleton、empty、toast、notification center** 的反馈范围应匹配任务范围；持久状态不得只存在于短暂 toast。
- **MapControls、MapCoordinateStatus、MapSwitcher** 使用地图专用浮动层级，并保留标签或 tooltip。
- **LayerPanel、AttrTable、AttrInspector、JSONEditor** 应保持与基础组件一致的数据密度、注入标签、溢出处理和状态可见性。

### 对话与 AI 组件

- **Chat 原语**（`MessageScroller`、`Message`、`Bubble`、`Attachment`、`Marker`）与 **`registry/ai-elements/*`**（`Conversation`、`PromptInput`、`Reasoning`、`Plan`、`Tool`、`Task`、`Queue`、`Sources`、`InlineCitation`、`Confirmation`、`CodeBlock`、`Shimmer`）沿用微圆角、1px 边界、等宽字体的全站契约。消息与工具正文启用 `wrap-anywhere` 或 `wrap-break-word`，防止长坐标、路径与 JSON 溢出。
- **对话结构。** 会话使用 `MessageScroller` + `Message` + `Bubble`（通过 `align` 与 `variant` 表达角色和语义），文件使用 `Attachment`，系统分隔或注记使用 `Marker`。
- **折叠式过程块。** `Reasoning`、`Tool`、`Task`、`Plan`、`Queue`、`Sources` 保持紧凑信息密度、明确状态语义与持久的展开/收起交互。
- **流式扫光。** `Shimmer` 复用 `registry/theme/registry.json` 中的 `@keyframes mapseek-ai-shimmer`，并强制保留 `motion-safe` 与 `forced-colors` 降级。

## Do's and Don'ts

### Do

- 添加局部样式前，先使用语义主题令牌和既有基础组件变体。
- 相邻控件使用同一已定义高度，并保持 4px 间距节奏。
- 绿色只用于主动作、当前焦点、选择和高价值进度。
- 状态色必须搭配文字、图标、边界、进度或其他结构变化。
- 验证亮色、深色、键盘导航、RTL、窄宽度、overflow、reduced motion 以及 loading/empty/error 状态。
- 公开视觉契约变更时，同时更新主题、本文档、双语文档和相关 showcase。

### Don't

- 不引入营销页式留白、hero 字体、渐变、玻璃拟态或装饰性 blur。
- 不为控件、卡片、面板、dialog、菜单或字段使用消费级大圆角（`>= 12px`）；所有圆角必须通过 `--radius` 令牌刻度驱动。
- 避免大范围厚重模糊阴影、彩色光晕或在嵌套容器上叠加阴影；克制的装饰阴影应服从于 1px 边界。
- 不将主绿色用于无关分类、每个图表序列或被动装饰。
- 存在语义令牌时，不在组件中复制颜色字面量。
- 不通过无标签图标、仅 hover 处理或仅颜色可供性隐藏关键动作。
- 不重复基础组件行为，也不在领域 blocks 中嵌入不可注入的产品文案和网络行为。
