import { defineCategory, type ShowcaseEntry } from "./types"

const block = defineCategory("block")

export const blockShowcases = [
  block("toolbox", "Toolbox 编辑工具箱", () => import("./ToolboxShowcase")),
  block("toolbar", "Toolbar 编辑工具条", () => import("./ToolbarShowcase")),
  block("add-field-form", "AddFieldForm 添加字段", () => import("./AddFieldFormShowcase")),
  block("app-top-bar", "AppTopBar 应用顶栏", () => import("./AppTopBarShowcase")),
  block("attr-inspector", "AttrInspector 属性面板", () => import("./AttrInspectorShowcase")),
  block("attr-table", "AttrTable 属性表", () => import("./AttrTableShowcase")),
  block("band-stat", "BandStat 波段统计", () => import("./BandStatShowcase")),
  block("crs-picker", "CrsPicker 坐标参考系", () => import("./CrsPickerShowcase")),
  block(
    "coordinate-system-combobox",
    "CoordinateSystemCombobox 坐标系选择",
    () => import("./CoordinateSystemComboboxShowcase"),
  ),
  block(
    "geojson-view",
    "GeoJSONView 要素 JSON",
    () => import("./GeoJSONViewShowcase"),
    "GeoJSONViewDemo",
  ),
  block("json-editor", "JsonEditor JSON 编辑", () => import("./JsonEditorShowcase")),
  block("layer-panel", "LayerPanel 图层面板", () => import("./LayerPanelShowcase")),
  block(
    "layer-editor-group",
    "LayerEditorGroup 图层编辑分组",
    () => import("./LayerEditorGroupShowcase"),
  ),
  block(
    "layer-style-editor",
    "LayerStyleEditor 图层样式编辑器",
    () => import("./LayerStyleEditorShowcase"),
  ),
  block("map-controls", "MapControls 地图控件", () => import("./MapControlsShowcase")),
  block("map-search", "MapSearch 地图搜索", () => import("./MapSearchShowcase")),
  block(
    "map-coordinate-status",
    "MapCoordinateStatus 坐标状态",
    () => import("./MapCoordinateStatusShowcase"),
  ),
  block("map-switcher", "MapSwitcher 地图切换", () => import("./MapSwitcherShowcase")),
  block(
    "notification-center",
    "NotificationCenter 通知中心",
    () => import("./NotificationCenterShowcase"),
  ),
  block(
    "number-range-input",
    "NumberRangeInput 数字范围",
    () => import("./NumberRangeInputShowcase"),
  ),
  block("pixel-probe", "PixelProbe 像元探测", () => import("./PixelProbeShowcase")),
  block(
    "processing-timeline",
    "ProcessingTimeline 处理记录",
    () => import("./ProcessingTimelineShowcase"),
  ),
  block(
    "placeholder-glyph",
    "PlaceholderGlyph 占位图标",
    () => import("./PlaceholderGlyphShowcase"),
  ),
  block("raster-style-panel", "RasterStyle 栅格样式", () => import("./RasterStylePanelShowcase")),
  block("resource-grid", "ResourceGrid 资源库网格", () => import("./ResourceGridShowcase")),
  block(
    "resource-detail-drawer",
    "ResourceDetailDrawer 资源详情抽屉",
    () => import("./ResourceDetailDrawerShowcase"),
  ),
  block("schema-form", "SchemaForm 表单生成", () => import("./SchemaFormShowcase")),
  block(
    "service-endpoint-row",
    "ServiceEndpointRow 服务地址",
    () => import("./ServiceEndpointRowShowcase"),
  ),
  block("split-tool-picker", "SplitTool 工具拆分选择", () => import("./SplitToolPickerShowcase")),
  block("stat-strip", "StatStrip 统计条", () => import("./StatStripShowcase")),
  block("style-color-input", "StyleColorInput 颜色输入", () => import("./StyleColorInputShowcase")),
  block(
    "style-filter-editor",
    "StyleFilterEditor 过滤器编辑器",
    () => import("./StyleFilterEditorShowcase"),
  ),
  block(
    "style-function-editor",
    "StyleFunctionEditor 样式函数编辑器",
    () => import("./StyleFunctionEditorShowcase"),
  ),
  block("storage-meter", "StorageMeter 存储用量", () => import("./StorageMeterShowcase")),
  block(
    "toggle-config-popover",
    "ToggleConfig 配置开关",
    () => import("./ToggleConfigPopoverShowcase"),
  ),
  block("filter-panel", "FilterPanel 过滤面板", () => import("./FilterPanelShowcase")),
  block("loading-screen", "LoadingScreen 加载界面", () => import("./LoadingScreenShowcase")),
  block("resource-status", "ResourceStatus 资源状态", () => import("./ResourceStatusShowcase")),
  block("custom-colormap", "CustomColormap 配色编辑", () => import("./CustomColormapShowcase")),
] satisfies readonly ShowcaseEntry[]
