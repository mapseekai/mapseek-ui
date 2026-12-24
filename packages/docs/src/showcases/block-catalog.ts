import { defineCategory, type ShowcaseEntry } from "./types"

const block = defineCategory("block")

export const blockShowcases = [
  block("toolbox", "Toolbox 编辑工具箱", () => import("./ToolboxShowcase")),
  block("add-field-form", "AddFieldForm 添加字段", () => import("./AddFieldFormShowcase")),
  block("attr-inspector", "AttrInspector 属性面板", () => import("./AttrInspectorShowcase")),
  block("attr-table", "AttrTable 属性表", () => import("./AttrTableShowcase")),
  block("band-stat", "BandStat 波段统计", () => import("./BandStatShowcase")),
  block("crs-picker", "CrsPicker 坐标参考系", () => import("./CrsPickerShowcase")),
  block("json-editor", "JsonEditor JSON 编辑", () => import("./JsonEditorShowcase")),
  block("layer-panel", "LayerPanel 图层面板", () => import("./LayerPanelShowcase")),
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
  block("pixel-probe", "PixelProbe 像元探测", () => import("./PixelProbeShowcase")),
  block(
    "processing-timeline",
    "ProcessingTimeline 处理记录",
    () => import("./ProcessingTimelineShowcase"),
  ),
  block("raster-style-panel", "RasterStyle 栅格样式", () => import("./RasterStylePanelShowcase")),
  block("schema-form", "SchemaForm 表单生成", () => import("./SchemaFormShowcase")),
  block(
    "service-endpoint-row",
    "ServiceEndpointRow 服务地址",
    () => import("./ServiceEndpointRowShowcase"),
  ),
  block("split-tool-picker", "SplitTool 工具拆分选择", () => import("./SplitToolPickerShowcase")),
  block("storage-meter", "StorageMeter 存储用量", () => import("./StorageMeterShowcase")),
  block(
    "toggle-config-popover",
    "ToggleConfig 配置开关",
    () => import("./ToggleConfigPopoverShowcase"),
  ),
  block("filter-panel", "FilterPanel 过滤面板", () => import("./FilterPanelShowcase")),
] satisfies readonly ShowcaseEntry[]
