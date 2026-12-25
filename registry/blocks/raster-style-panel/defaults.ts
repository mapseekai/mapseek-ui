import type { RasterStylePanelLabels } from "./labels"
import type { ColormapPreset } from "./types"

export const DEFAULT_RASTER_STYLE_PANEL_LABELS = {
  mosaicSelection: "像素选择",
  mosaicSelectionModes: {
    first: "首个",
    highest: "最高",
    lowest: "最低",
    mean: "平均值",
    median: "中位数",
  },
  colormapNone: "无配色",
  colormapNamed: "预设配色",
  colormapCustom: "自定义配色",
  renderMode: "渲染方式",
  renderSingle: "单波段",
  renderRgb: "RGB 合成",
  colormapStopValue: (position) => `色带节点 ${position} 数值`,
  colormapStopColor: (position) => `色带节点 ${position} 颜色`,
  addColormapStop: "添加色带节点",
  removeColormapStop: (position) => `删除色带节点 ${position}`,
  colormapNoDataColor: "色带无数据颜色",
  nodataModes: {
    none: "无",
    custom: "自定义数值",
    nan: "NaN",
    inf: "Inf",
    "-inf": "-Inf",
  },
  customNoData: "自定义无数据值",
  customStretchMinimum: (position) => `自定义拉伸 ${position} 最小值`,
  customStretchMaximum: (position) => `自定义拉伸 ${position} 最大值`,
  stretchPercentileLow: "拉伸百分位下限",
  stretchPercentileHigh: "拉伸百分位上限",
  stretchStandardDeviation: "拉伸标准差",
  invalidNumber: (label) => `${label}不是有效数值`,
  invalidColor: (label) => `${label}不是有效颜色`,
  decrementValue: (label) => `减小${label}`,
  incrementValue: (label) => `增大${label}`,
} satisfies RasterStylePanelLabels

export const DEFAULT_COLORMAP_PRESETS: ColormapPreset[] = [
  { id: "bgr", name: "蓝-米-橙", stops: ["#2a6fdb", "#f6f4ef", "#d97757"] },
  {
    id: "terrain",
    name: "地形",
    stops: ["#2a6fdb", "#34b75f", "#d4c456", "#d97757", "#f5f5f5"],
  },
  { id: "diverging", name: "发散", stops: ["#d12c2c", "#f5f5f5", "#2a7add"] },
  {
    id: "ndvi",
    name: "NDVI",
    stops: ["#8c5b27", "#d4c456", "#5fb55f", "#1a6b2b"],
  },
]
