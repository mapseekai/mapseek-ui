import type {
  CustomColormap as CustomColormapValue,
  RasterStyleLabels,
  RasterStylePanelLabels,
  RasterStyleValue,
} from "@registry/blocks/raster-style-panel"
import { RasterStylePanel } from "@registry/blocks/raster-style-panel/RasterStylePanel"
import { DEFAULT_CUSTOM_COLORMAP } from "@registry/blocks/raster-style-panel/types"
import { Button } from "@registry/ui/button"
import { useState } from "react"
import type { LocalizedDemoProps } from "./types"

const initialStyle: RasterStyleValue = {
  mode: "SINGLE",
  selector: { kind: "bands", bands: [1], assignments: {} },
  colormap: { kind: "named", name: "viridis" },
  stretch: { mode: "stddev", sigma: 2 },
  nodata: { kind: "custom", custom: -9999 },
  resampling: "bilinear",
  tileSize: 256,
  format: "webp",
}

const labels = {
  "zh-CN": {
    title: "Sentinel-2 栅格样式",
    saved: "已保存样式",
    reset: "重置",
    save: "保存",
    valid: "有效",
    invalid: "存在草稿错误",
    summary: "当前编码",
    rgb: "RGB 合成",
    single: "单波段",
    customColormapLoading: "正在加载自定义配色编辑器…",
    customColormapLoadError: "自定义配色编辑器加载失败。",
    retry: "重试",
    dismiss: "关闭",
    labels: {
      band: "波段",
      channelLabels: { red: "红", green: "绿", blue: "蓝" },
      bandAppend: "追加",
      renderMode: "渲染方式",
      renderSingle: "单波段",
      renderRgb: "RGB 合成",
      colormap: "配色",
      customColormap: "自定义",
      stretch: "拉伸",
      stretchModes: { custom: "自定义", minmax: "最小最大", percent: "百分位", stddev: "标准差" },
      percentHint: "pc =",
      sigmaHint: "sigma =",
      sigmaSuffix: "mean +/- sigma",
      auto: "自动",
      nodata: "无数据值",
      resampling: "重采样",
      resamplingModes: {
        nearest: "近邻",
        bilinear: "双线性",
        cubic: "三次",
        cubicspline: "样条",
        lanczos: "兰索斯",
        average: "均值",
        mode: "众数",
      },
      tileSize: "瓦片",
      format: "格式",
      formatModes: { png: "PNG", webp: "WebP", jpeg: "JPEG" },
      multibandNote: "RGB 合成不使用配色",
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
      colormapStopValue: (position: number) => `色带节点 ${position} 数值`,
      colormapStopColor: (position: number) => `色带节点 ${position} 颜色`,
      addColormapStop: "添加色带节点",
      removeColormapStop: (position: number) => `删除色带节点 ${position}`,
      colormapNoDataColor: "色带无数据颜色",
      nodataModes: {
        none: "无",
        custom: "自定义数值",
        nan: "NaN",
        inf: "Inf",
        "-inf": "-Inf",
      },
      customNoData: "自定义无数据值",
      customStretchMinimum: (position: number) => `自定义拉伸 ${position} 最小值`,
      customStretchMaximum: (position: number) => `自定义拉伸 ${position} 最大值`,
      stretchPercentileLow: "拉伸百分位下限",
      stretchPercentileHigh: "拉伸百分位上限",
      stretchStandardDeviation: "拉伸标准差",
      invalidNumber: (label: string) => `${label}不是有效数值`,
      invalidColor: (label: string) => `${label}不是有效颜色`,
      decrementValue: (label: string) => `减小${label}`,
      incrementValue: (label: string) => `增大${label}`,
    } satisfies RasterStyleLabels & Partial<RasterStylePanelLabels>,
  },
  en: {
    title: "Sentinel-2 raster style",
    saved: "Saved style",
    reset: "Reset",
    save: "Save",
    valid: "Valid",
    invalid: "Draft has errors",
    summary: "Current encoding",
    rgb: "RGB composite",
    single: "Single band",
    customColormapLoading: "Loading custom colormap editor…",
    customColormapLoadError: "The custom colormap editor could not be loaded.",
    retry: "Retry",
    dismiss: "Dismiss",
    labels: {
      band: "Band",
      bandAppend: "Append",
      renderMode: "Render mode",
      renderSingle: "Single band",
      renderRgb: "RGB composite",
      colormap: "Colormap",
      customColormap: "Custom",
      stretch: "Stretch",
      stretchModes: { custom: "Custom", minmax: "Min max", percent: "Percent", stddev: "Std dev" },
      percentHint: "pc =",
      sigmaHint: "sigma =",
      sigmaSuffix: "mean +/- sigma",
      auto: "Auto",
      nodata: "NoData",
      resampling: "Resampling",
      resamplingModes: {
        nearest: "Nearest",
        bilinear: "Bilinear",
        cubic: "Cubic",
        cubicspline: "Cubic spline",
        lanczos: "Lanczos",
        average: "Average",
        mode: "Mode",
      },
      tileSize: "Tile",
      format: "Format",
      formatModes: { png: "PNG", webp: "WebP", jpeg: "JPEG" },
      multibandNote: "RGB composites do not use a colormap",
      mosaicSelection: "Pixel selection",
      mosaicSelectionModes: {
        first: "First",
        highest: "Highest",
        lowest: "Lowest",
        mean: "Mean",
        median: "Median",
      },
      colormapNone: "No colormap",
      colormapNamed: "Preset",
      colormapCustom: "Custom",
      colormapStopValue: (position: number) => `Colormap stop ${position} value`,
      colormapStopColor: (position: number) => `Colormap stop ${position} color`,
      addColormapStop: "Add colormap stop",
      removeColormapStop: (position: number) => `Remove colormap stop ${position}`,
      colormapNoDataColor: "Colormap NoData color",
      nodataModes: {
        none: "None",
        custom: "Custom value",
        nan: "NaN",
        inf: "Inf",
        "-inf": "-Inf",
      },
      customNoData: "Custom NoData value",
      customStretchMinimum: (position: number) => `Custom stretch ${position} minimum`,
      customStretchMaximum: (position: number) => `Custom stretch ${position} maximum`,
      stretchPercentileLow: "Stretch percentile low",
      stretchPercentileHigh: "Stretch percentile high",
      stretchStandardDeviation: "Stretch standard deviation",
      invalidNumber: (label: string) => `${label} is not a valid number`,
      invalidColor: (label: string) => `${label} is not a valid color`,
      decrementValue: (label: string) => `Decrease ${label}`,
      incrementValue: (label: string) => `Increase ${label}`,
    } satisfies RasterStyleLabels & Partial<RasterStylePanelLabels>,
  },
}

export function RasterStylePanelDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  const [value, setValue] = useState<RasterStyleValue>(initialStyle)
  const [customColormap, setCustomColormap] = useState<CustomColormapValue>(DEFAULT_CUSTOM_COLORMAP)
  const [customDraft, setCustomDraft] = useState<CustomColormapValue>(DEFAULT_CUSTOM_COLORMAP)
  const [customOpen, setCustomOpen] = useState(false)
  const [customColormapEditor, setCustomColormapEditor] = useState<
    | typeof import("@/components/blocks/raster-style-panel/CustomColormapDialog")
    | "loading"
    | "error"
  >()
  const [valid, setValid] = useState(true)
  const [revision, setRevision] = useState(0)
  const [status, setStatus] = useState<string>(demoLabels.valid)

  function loadCustomColormap() {
    if (customColormapEditor !== undefined && customColormapEditor !== "error") return

    setCustomColormapEditor("loading")
    void import("@/components/blocks/raster-style-panel/CustomColormapDialog").then(
      setCustomColormapEditor,
      () => setCustomColormapEditor("error"),
    )
  }

  return (
    <section className="grid gap-3 lg:grid-cols-[380px_1fr]">
      <span className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {valid ? demoLabels.valid : demoLabels.invalid}. {status}
      </span>
      <div className="self-start overflow-hidden rounded-lg border border-border bg-card">
        <div className="flex h-10 items-center justify-between border-b border-border px-3">
          <h3 className="m-0 text-xs font-semibold">{demoLabels.title}</h3>
          <span
            data-demo-status="raster-style-panel-validity"
            className="font-mono text-[11px] text-muted-foreground"
          >
            {valid ? demoLabels.valid : demoLabels.invalid}
          </span>
        </div>
        <div className="p-3">
          <RasterStylePanel
            value={value}
            onChange={(next) => {
              // Choosing Custom opens the editor. Apply commits the colormap.
              if (value.colormap.kind !== "custom" && next.colormap.kind === "custom") return
              setValue(next)
              setStatus(
                next.selector.kind === "bands" && next.selector.bands.length > 1
                  ? demoLabels.rgb
                  : demoLabels.single,
              )
            }}
            onValidityChange={setValid}
            onEditCustomColormap={(current) => {
              const next = {
                ...customColormap,
                stops: current.entries.map((entry) => entry.color),
                interpolation: current.interpolation ?? customColormap.interpolation,
                colorSpace: current.colorSpace ?? customColormap.colorSpace,
              }
              setCustomDraft(next)
              setCustomOpen(true)
              loadCustomColormap()
            }}
            resetKey={revision}
            bandCount={13}
            labels={demoLabels.labels}
            dataRange={[-18.4, 3842]}
            autoRange={[0, 3842]}
          />
          {customOpen && customColormapEditor === "loading" && (
            <p role="status" className="mt-2 mb-0 text-xs text-muted-foreground">
              {demoLabels.customColormapLoading}
            </p>
          )}
          {customOpen && customColormapEditor === "error" && (
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <p role="alert" className="m-0 text-xs text-muted-foreground">
                {demoLabels.customColormapLoadError}
              </p>
              <Button type="button" size="xs" variant="outline" onClick={loadCustomColormap}>
                {demoLabels.retry}
              </Button>
              <Button
                type="button"
                size="xs"
                variant="outline"
                onClick={() => setCustomOpen(false)}
              >
                {demoLabels.dismiss}
              </Button>
            </div>
          )}
          {typeof customColormapEditor === "object" && (
            <customColormapEditor.CustomColormapDialog
              value={customColormap}
              draft={customDraft}
              open={customOpen}
              labels={
                locale === "en"
                  ? customColormapEditor.CUSTOM_COLORMAP_LABELS_EN
                  : customColormapEditor.CUSTOM_COLORMAP_LABELS_ZH_CN
              }
              showTrigger={false}
              onOpenChange={setCustomOpen}
              onDraftChange={setCustomDraft}
              onApply={(next) => {
                setCustomColormap(next)
                setValue((current) => ({
                  ...current,
                  colormap: {
                    kind: "custom",
                    value: {
                      entries: next.stops.map((color, index) => ({
                        value: index / Math.max(1, next.stops.length - 1),
                        color,
                      })),
                      interpolation: next.interpolation,
                      colorSpace: next.colorSpace,
                    },
                  },
                }))
                setCustomOpen(false)
              }}
            />
          )}
        </div>
      </div>
      <div className="flex min-w-0 flex-col gap-3 rounded-lg border border-border bg-muted/35 p-3">
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            size="sm"
            data-demo-action="raster-style-panel-reset"
            variant="outline"
            onClick={() => {
              setValue(initialStyle)
              setRevision((current) => current + 1)
              setStatus(demoLabels.reset)
            }}
          >
            {demoLabels.reset}
          </Button>
          <Button
            type="button"
            size="sm"
            data-demo-action="raster-style-panel-save"
            disabled={!valid}
            onClick={() => setStatus(demoLabels.saved)}
          >
            {demoLabels.save}
          </Button>
        </div>
        <p data-demo-status="raster-style-panel" className="m-0 font-mono text-xs">
          {status}
        </p>
        <div className="min-w-0 overflow-hidden rounded-md border border-border bg-background p-2">
          <p className="m-0 mb-2 text-xs font-medium text-muted-foreground">{demoLabels.summary}</p>
          <pre className="m-0 max-w-full whitespace-pre-wrap break-words font-mono !text-[10px] !leading-4">
            {JSON.stringify(value, null, 2)}
          </pre>
        </div>
      </div>
    </section>
  )
}
