export type RegistryItemDescription = {
  readonly zh: string
  readonly en: string
}

export const REGISTRY_DESCRIPTIONS: Readonly<Record<string, RegistryItemDescription>> = {
  // UI Primitives (68)
  accordion: { zh: "可折叠展开的内容分区。", en: "Expandable content sections." },
  "alert-dialog": {
    zh: "需要明确确认的关键操作弹窗。",
    en: "Confirmation dialog for consequential actions.",
  },
  alert: { zh: "行内状态提示框。", en: "Inline status callout." },
  "aspect-ratio": {
    zh: "保持固定宽高比的容器。",
    en: "Container that keeps a fixed aspect ratio.",
  },
  attachment: { zh: "带独立操作的文件预览项。", en: "File preview with independent actions." },
  avatar: { zh: "用户头像与身份标识。", en: "User identity display." },
  badge: { zh: "紧凑状态徽标。", en: "Compact status indicator." },
  breadcrumb: { zh: "层级导航路径。", en: "Hierarchical navigation trail." },
  bubble: { zh: "带方向和回应的聊天气泡。", en: "Directional chat bubbles and reactions." },
  "button-group": {
    zh: "合并为紧凑一组的相邻控件。",
    en: "Adjacent controls grouped into one bar.",
  },
  "button-radio-group": {
    zh: "以文字或图标按钮呈现的单选组。",
    en: "Single-choice radio controls shown as text or icon buttons.",
  },
  button: { zh: "触发操作的基础按钮。", en: "Action trigger button." },
  calendar: {
    zh: "基于 react-day-picker 的日期选择器。",
    en: "Date picker calendar built on react-day-picker.",
  },
  "card-tabs": {
    zh: "带边框容器、选中态与标准 Tabs 一致的页签导航。",
    en: "Bordered tab navigation whose active state matches standard Tabs.",
  },
  card: { zh: "分组内容容器卡片。", en: "Grouped content container." },
  chart: { zh: "可组合的图表基础组件。", en: "Composable chart primitives." },
  checkbox: { zh: "可勾选的复选框控件。", en: "Selectable checkbox control." },
  collapsible: { zh: "可展开收起的内容容器。", en: "Expandable content container." },
  "color-input": {
    zh: "含色块、文本框和拾色器的颜色输入。",
    en: "Color input with swatch, text field, and picker.",
  },
  combobox: { zh: "支持搜索筛选的选项选择器。", en: "Searchable option selector." },
  command: { zh: "命令面板与快捷检索界面。", en: "Command palette interface." },
  "confirm-dialog": { zh: "基于 Promise 的确认对话框。", en: "Promise-based confirmation dialog." },
  "context-menu": { zh: "右键上下文操作菜单。", en: "Contextual action menu." },
  "copy-button": {
    zh: "带已复制反馈的剪贴板按钮。",
    en: "Clipboard action with temporary copied feedback.",
  },
  dialog: { zh: "模态对话框。", en: "Modal dialog." },
  "dropdown-menu": { zh: "下拉操作菜单。", en: "Dropdown action menu." },
  empty: { zh: "无数据时的空态展示。", en: "Empty state content." },
  field: { zh: "组合式表单字段布局。", en: "Composed form field layout." },
  form: {
    zh: "结合 React Hook Form 的无障碍表单。",
    en: "Accessible form fields built with React Hook Form.",
  },
  "hover-card": { zh: "悬停或聚焦时显示的预览卡片。", en: "Preview card shown on hover or focus." },
  "icon-button": { zh: "纯图标操作按钮。", en: "Icon-only action button." },
  "input-group": { zh: "带前后置附加控件的输入框。", en: "Input with attached controls." },
  "input-number": {
    zh: "静息显示单位、聚焦显示步进的数字框。",
    en: "Numeric input with idle units and focused step controls.",
  },
  "input-otp": { zh: "一次性验证码输入框。", en: "One-time password input." },
  input: { zh: "单行文本输入框。", en: "Single-line text input." },
  item: { zh: "可组合的紧凑列表项布局。", en: "Composable compact list item layout." },
  "json-viewer": { zh: "可交互折叠的 JSON 查看器。", en: "Interactive JSON data viewer." },
  kbd: { zh: "键盘快捷键按键标识。", en: "Keyboard shortcut keycap." },
  label: { zh: "表单字段标签。", en: "Form field label." },
  marker: { zh: "对话分隔线或事件标记。", en: "Conversation separator or event label." },
  menubar: {
    zh: "基于 Base UI 的桌面式菜单栏。",
    en: "Desktop-style menu bar built from Base UI menus.",
  },
  "message-scroller": {
    zh: "适配流式消息的锚定滚动容器。",
    en: "Anchored scrolling for streaming messages.",
  },
  trace: {
    zh: "用于 AI 推理、工具调用与步骤进度的可折叠活动轨迹。",
    en: "Collapsible activity trace lines for AI reasoning, tool calls, and step progress.",
  },
  message: {
    zh: "含头像、正文与操作的对话消息。",
    en: "Chat message with author, content, and actions.",
  },
  "native-select": { zh: "统一样式的原生下拉选择框。", en: "Styled native select control." },
  "navigation-menu": {
    zh: "分组主导航展开菜单。",
    en: "Disclosure navigation for grouped destinations.",
  },
  pagination: { zh: "分页导航控件。", en: "Page navigation controls." },
  popover: { zh: "锚定在触发元素旁的浮层内容。", en: "Floating contextual content." },
  progress: { zh: "任务进度指示条。", en: "Progress indicator." },
  "query-builder": {
    zh: "支持嵌套条件分组、前端过滤与参数化 SQL 输出的组合式查询构建器。",
    en: "Composable query builder for nested filter rules and groups with client matching and parameterized SQL output.",
  },
  "radio-group": { zh: "单选组与单选按钮控件。", en: "Radio group and radio button primitives." },
  resizable: { zh: "支持拖拽调整尺寸的面板布局。", en: "Resizable panel layouts." },
  "scroll-area": {
    zh: "带统一滚动条的溢出滚动区域。",
    en: "Custom scrollbar for contained overflow.",
  },
  select: { zh: "有限选项的单选下拉框。", en: "Option selection control." },
  separator: { zh: "视觉内容分隔线。", en: "Visual content divider." },
  sheet: { zh: "从侧边或底部滑出的面板弹窗。", en: "Side or bottom panel dialog." },
  sidebar: {
    zh: "用于组织导航与工作区的可折叠侧边栏。",
    en: "Collapsible sidebar for navigation and workspace actions.",
  },
  skeleton: { zh: "结构已知时的加载占位块。", en: "Loading placeholder block." },
  slider: { zh: "连续或步进数值滑块。", en: "Continuous value selection slider." },
  spinner: { zh: "紧凑型加载旋转指示器。", en: "Compact loading indicator." },
  switch: { zh: "立即生效的二元开关控件。", en: "Binary toggle switch control." },
  table: { zh: "结构化数据表格。", en: "Structured data table." },
  tabs: { zh: "同对象多视图页签切换。", en: "Tabbed content navigation." },
  tag: { zh: "用于分类和简短元数据的彩色标签。", en: "Compact colored category label." },
  textarea: { zh: "多行文本输入框。", en: "Multi-line text input." },
  timeline: {
    zh: "按时间顺序展示事件与阶段进度的垂直或水平时间轴。",
    en: "Vertical or horizontal timeline for chronological events and step progress.",
  },
  toast: {
    zh: "基于 Base UI 的短暂通知提示。",
    en: "Base UI transient notifications with types, descriptions, and actions.",
  },
  "toggle-group": { zh: "组合式单选或多选切换按钮组。", en: "Grouped toggle controls." },
  toggle: { zh: "可按下与取消的单个切换按钮。", en: "Pressable toggle control." },
  tooltip: { zh: "简短的悬停说明提示。", en: "Contextual help overlay." },

  // AI Elements (19)
  "ai-artifact": {
    zh: "展示生成结果与操作的独立面板。",
    en: "Display generated content with a title and actions.",
  },
  "ai-attachments": {
    zh: "预览和移除消息附件与来源文档。",
    en: "Preview and remove files and source documents.",
  },
  "ai-code-block": {
    zh: "按需加载语法高亮的代码块。",
    en: "Copy code and load syntax highlighting on demand.",
  },
  "ai-confirmation": {
    zh: "工具调用审批请求与决定面板。",
    en: "Present tool approval requests and decisions.",
  },
  "ai-conversation": {
    zh: "支持自动滚底的对话消息容器。",
    en: "Scrollable thread with optional automatic following.",
  },
  "ai-inline-citation": {
    zh: "查看与切换行内引用来源。",
    en: "Inspect and switch between inline reference sources.",
  },
  "ai-markdown": {
    zh: "支持 CJK 的流式 Markdown 渲染。",
    en: "Streaming Markdown with CJK support.",
  },
  "ai-message": {
    zh: "区分角色的消息、操作与备选回复。",
    en: "Role-aware message, actions, and alternative responses.",
  },
  "ai-model-selector": {
    zh: "基于下拉菜单按提供商分组切换 AI 模型。",
    en: "Select a model from a provider-grouped dropdown menu.",
  },
  "ai-plan": { zh: "展示流式生成的分步计划。", en: "Review a collapsible plan while it streams." },
  "ai-prompt-input": {
    zh: "含附件、提交与停止控制的输入区。",
    en: "Compose text and files with submit and stop controls.",
  },
  "ai-question": {
    zh: "收集单选、多选或自由文本回答。",
    en: "Collect single, multiple-choice, or free-form answers.",
  },
  "ai-queue": {
    zh: "展示待处理队列项与应用操作。",
    en: "Present queued items and application actions.",
  },
  "ai-reasoning": {
    zh: "受控折叠的流式推理过程区块。",
    en: "Controlled disclosure for streamed reasoning.",
  },
  "ai-shimmer": {
    zh: "支持减少动效偏好的状态微光文字。",
    en: "Animated status text with reduced-motion support.",
  },
  "ai-sources": { zh: "可展开的引用来源链接列表。", en: "Expandable source links." },
  "ai-suggestion": { zh: "可点击填入的快捷建议按钮。", en: "Choose a suggested prompt or action." },
  "ai-task": {
    zh: "展示任务步骤、状态与关联资源。",
    en: "Show individual steps, status, and related resources.",
  },
  "ai-tool": {
    zh: "展示工具调用生命周期、入参与结果。",
    en: "Display tool lifecycle states, inputs, and results.",
  },
  "ai-chain-of-thought": {
    zh: "可折叠的多步思维链展示（含图标、说明与检索标签）。",
    en: "Collapsible reasoning steps with icons, descriptions, and search result badges.",
  },
  "ai-chat": {
    zh: "基于 Message Scroller 与 Message 组合的可滚动对话线程。",
    en: "Scrollable chat thread shell composed from Message Scroller and Message.",
  },
  "ai-checkpoint": {
    zh: "对话检查点分割线与可选的回退操作按钮。",
    en: "Conversation checkpoint divider with optional restore action and tooltip.",
  },
  "ai-context": {
    zh: "模型上下文窗口 Token 用量指示器与悬停明细。",
    en: "Model context window token usage indicator with hover breakdown.",
  },
  "ai-file-tree": {
    zh: "支持展开、选中与行内操作的仓库文件目录树。",
    en: "Expandable repository file tree with selection and inline actions.",
  },
  "ai-stack-trace": {
    zh: "支持帧折叠、内部帧区分与复制的错误堆栈查看器。",
    en: "Parsed error stack trace viewer with collapsible frames and copy action.",
  },
  "ai-subagent": {
    zh: "展示子代理运行状态、嵌套工具步骤与最终结果。",
    en: "Collapsible subagent run displaying status, nested tool steps, and result.",
  },
  "ai-terminal": {
    zh: "内置 ANSI 色彩解析的流式终端输出面板。",
    en: "Streaming command output viewer with built-in ANSI formatting and controls.",
  },
  "ai-test-results": {
    zh: "测试套件汇总、进度条、用例状态与失败堆栈详情。",
    en: "Test suite summary, progress bar, case statuses, and failure stack traces.",
  },

  // GIS & Spatial Blocks (22)
  "add-field-form": {
    zh: "新增属性字段的受控表单主体。",
    en: "Controlled form body for adding attribute fields.",
  },
  "attr-inspector": {
    zh: "单个要素的只读与编辑属性面板。",
    en: "Read and edit attribute panel for a single feature.",
  },
  "attr-table": {
    zh: "字段结构表、虚拟化数据表与底部抽屉。",
    en: "Schema table, virtualized data table, and bottom sheet.",
  },
  "band-stat": {
    zh: "栅格波段统计指标与 64-bin 直方图。",
    en: "Raster band summary stats and 64-bin histogram.",
  },
  "crs-picker": {
    zh: "带内置 EPSG 与分组搜索的坐标系选择器，支持命令面板与下拉框（CrsCombobox）两种形态。",
    en: "CRS picker with shared EPSG groups in both command panel and combobox (CrsCombobox) forms.",
  },
  "filter-panel": {
    zh: "支持条件行与 SQL 模式的过滤面板。",
    en: "Controlled filter builder with row and SQL modes.",
  },
  "json-editor": {
    zh: "基于 CodeMirror 6 的 JSON 编辑器。",
    en: "JSON editor built on CodeMirror 6.",
  },
  "layer-panel": {
    zh: "支持分组、搜索与显隐筛选的图层面板。",
    en: "Controlled layer panel with groups, search, and visibility filter.",
  },
  "map-controls": {
    zh: "地图缩放、定位与归位按钮组。",
    en: "Zoom, locate, and reset view controls for maps.",
  },
  "map-coordinate-status": {
    zh: "坐标系切换与当前坐标读数条。",
    en: "CRS switcher and live coordinate readout bar.",
  },
  "map-search": {
    zh: "结合地名与经纬度检索的可收起搜索栏。",
    en: "Collapsible place and coordinate search overlay.",
  },
  "map-switcher": {
    zh: "支持图标列表与缩略图网格的底图切换器。",
    en: "Basemap switcher with icon list and image grid modes.",
  },
  "notification-center": {
    zh: "展示后台任务与通知流的顶栏浮层。",
    en: "Header notification popover for jobs and stream status.",
  },
  "pixel-probe": {
    zh: "栅格像元采样值检查面板。",
    en: "Raster pixel probe result inspector.",
  },
  "processing-timeline": {
    zh: "任务处理步骤时间线与日志入口。",
    en: "Processing step timeline with error log actions.",
  },
  "raster-style-panel": {
    zh: "单波段与 RGB 栅格拉伸、色带及自定义配色对话框面板。",
    en: "Single-band and RGB raster stretch, colormap, and custom colormap dialog panel.",
  },
  "schema-form": {
    zh: "基于 Schema 驱动的受控表单渲染器。",
    en: "Controlled schema-driven form renderer.",
  },
  "service-endpoint-row": {
    zh: "带方法、复制与跳转操作的服务端点行。",
    en: "Service endpoint row with method badge, copy, and open actions.",
  },
  "split-tool-picker": {
    zh: "带默认动作与切换列表的分体工具选择器。",
    en: "Split button tool picker with dropdown options.",
  },
  "storage-meter": {
    zh: "存储容量用量条与错误重试提示。",
    en: "Storage usage meter with refresh and error states.",
  },
  "toggle-config-popover": {
    zh: "开关与配置浮层组合控件。",
    en: "Toggle switch paired with a configuration popover.",
  },
  toolbox: {
    zh: "支持搜索、收藏与可扩展参数插槽的通用空间分析工具箱。",
    en: "Controlled spatial analysis toolbox with search, favorites, and extensible parameter slot.",
  },
}
