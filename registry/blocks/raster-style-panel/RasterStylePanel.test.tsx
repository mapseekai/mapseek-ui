import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it, vi } from "vitest"

vi.mock("@/components/ui/button", async () => await import("../../ui/button"))
vi.mock(
  "@/components/ui/button-radio-group",
  async () => await import("../../ui/button-radio-group"),
)
vi.mock("@/components/ui/input", async () => await import("../../ui/input"))
vi.mock("@/components/ui/input-number", async () => await import("../../ui/input-number"))
vi.mock("@/components/ui/field", async () => await import("../../ui/field"))
vi.mock("@/components/ui/select", async () => await import("../../ui/select"))
vi.mock("@/components/ui/tooltip", async () => await import("../../ui/tooltip"))
vi.mock("@/lib/mapseek-labels", async () => await import("../../lib/labels"))
vi.mock("@/lib/utils", async () => await import("../../lib/utils"))
vi.mock("@/registry/lib/utils", async () => await import("../../lib/utils"))

import type { RasterStylePanelLabels } from "./labels"
import { RasterStylePanel } from "./RasterStylePanel"
import type { RasterStyleLabels, RasterStyleValue } from "./types"

const value: RasterStyleValue = {
  mode: "SINGLE",
  selector: { kind: "bands", bands: [1], assignments: {} },
  colormap: { kind: "none" },
  stretch: { mode: "stddev", sigma: 2 },
  resampling: "bilinear",
  tileSize: 256,
  format: "webp",
}

const labels: RasterStyleLabels = {
  band: "Band",
  renderMode: "Render mode",
  renderSingle: "Single band",
  renderRgb: "RGB composite",
  bandAppend: "Add",
  colormap: "Colormap",
  customColormap: "Custom",
  stretch: "Stretch",
  stretchModes: {
    custom: "Custom",
    minmax: "Min max",
    percent: "Percent",
    stddev: "Std dev",
  },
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
  tileSize: "Tile size",
  format: "Format",
  formatModes: { png: "PNG", webp: "WebP", jpeg: "JPEG" },
  multibandNote: "RGB composites do not use a colormap",
}

const panelCopy: RasterStylePanelLabels = {
  mosaicSelection: "Mosaic selection copy",
  mosaicSelectionModes: {
    first: "First copy",
    highest: "Highest copy",
    lowest: "Lowest copy",
    mean: "Mean copy",
    median: "Median copy",
  },
  colormapNone: "None copy",
  colormapNamed: "Named copy",
  colormapCustom: "Custom copy",
  renderMode: "Render copy",
  renderSingle: "Single copy",
  renderRgb: "RGB copy",
  colormapStopValue: (position) => `Stop ${position} value copy`,
  colormapStopColor: (position) => `Stop ${position} color copy`,
  addColormapStop: "Add stop copy",
  removeColormapStop: (position) => `Remove stop ${position} copy`,
  colormapNoDataColor: "NoData color copy",
  customNoData: "Custom NoData copy",
  customStretchMinimum: (position) => `Range ${position} minimum copy`,
  customStretchMaximum: (position) => `Range ${position} maximum copy`,
  stretchPercentileLow: "Percentile low copy",
  stretchPercentileHigh: "Percentile high copy",
  stretchStandardDeviation: "Sigma copy",
  invalidNumber: (label) => `${label} invalid number copy`,
  invalidColor: (label) => `${label} invalid color copy`,
  decrementValue: (label) => `Decrease ${label}`,
  incrementValue: (label) => `Increase ${label}`,
}

const inputTag = (html: string, label: string) =>
  (html.match(/<input[^>]*>/g) ?? []).find((tag) => tag.includes(`aria-label="${label}"`))

describe("RasterStylePanel", () => {
  it("renders scalar raster choices as Select controls and stretch as a soft button radio group", () => {
    const html = renderToStaticMarkup(
      <RasterStylePanel value={value} labels={labels} onChange={() => {}} />,
    )

    const selectTriggers = html.match(/<button[^>]*data-slot="select-trigger"[^>]*>/g) ?? []

    expect(selectTriggers).toHaveLength(4)
    for (const trigger of selectTriggers) {
      expect(trigger).toContain('data-size="default"')
    }
    expect(html).toMatch(/data-slot="select-value"[^>]*>Bilinear<\/span>/)
    expect(html).toMatch(/data-slot="select-value"[^>]*>WebP<\/span>/)
    expect(html).toContain('aria-label="Resampling"')
    expect(html).toContain('aria-label="Format"')
    expect(html).toContain('aria-label="Tile size"')
    expect(html).toContain('data-slot="button-radio-group"')
    expect(html).toContain('data-variant="soft"')
    expect(html).toContain("text-body-md uppercase text-muted-foreground")
  })

  it("uses soft button radio groups for render mode and colormap mode", () => {
    const html = renderToStaticMarkup(
      <RasterStylePanel value={value} labels={labels} onChange={() => {}} />,
    )
    const radioGroups = html.match(/<[^>]*data-slot="button-radio-group"[^>]*>/g) ?? []
    const renderMode = radioGroups.find((tag) => tag.includes('aria-label="Render mode"'))
    const colormap = radioGroups.find((tag) => tag.includes('aria-label="Colormap"'))

    expect(radioGroups).toHaveLength(3)
    expect(renderMode).toContain('data-variant="soft"')
    expect(colormap).toContain('data-variant="soft"')
  })

  it("uses localized RGB channel prefixes", () => {
    const html = renderToStaticMarkup(
      <RasterStylePanel
        value={{
          ...value,
          selector: {
            kind: "bands",
            bands: [1, 2, 3],
            assignments: { red: 1, green: 2, blue: 3 },
          },
        }}
        labels={{
          ...labels,
          channelLabels: { red: "红", green: "绿", blue: "蓝" },
        }}
        onChange={() => {}}
      />,
    )

    expect(html).toContain(">红</span>")
    expect(html).toContain(">绿</span>")
    expect(html).toContain(">蓝</span>")
    expect(html).toContain('aria-label="红 Band"')
  })

  it("does not render legacy raster metadata above the style controls", () => {
    const html = renderToStaticMarkup(
      <RasterStylePanel
        value={value}
        labels={labels}
        onChange={() => {}}
        stats={[{ label: "Band count", value: "4 / 13", unit: "UInt16" }]}
      />,
    )

    expect(html).not.toContain("Band count")
    expect(html).not.toContain("4 / 13")
  })

  it("shows the applied custom colormap as a gradient preview", () => {
    const html = renderToStaticMarkup(
      <RasterStylePanel
        value={{
          ...value,
          colormap: {
            kind: "custom",
            value: {
              interpolation: "step",
              colorSpace: "srgb",
              entries: [
                { value: 0, color: "#102030" },
                { value: 50, color: "#405060" },
                { value: 100, color: "#708090" },
              ],
            },
          },
        }}
        labels={labels}
        onChange={() => {}}
        onEditCustomColormap={() => {}}
      />,
    )

    expect(html).toContain('data-slot="custom-colormap-preview"')
    expect(html).toContain("#102030")
    expect(html).toContain("#405060")
    expect(html).toContain("#708090")
    expect(html).toContain("#102030 33.33%")
    expect(html).toContain("#405060 33.33%")
  })

  it("uses InputNumber for inline colormap stops while preserving NoData text", () => {
    const html = renderToStaticMarkup(
      <RasterStylePanel
        value={{
          ...value,
          colormap: {
            kind: "custom",
            value: {
              entries: [
                { value: 0, color: "#000000" },
                { value: 1, color: "#ffffff" },
              ],
            },
          },
          nodata: { kind: "custom", custom: -9999 },
        }}
        dataRange={[-18.4, 3842]}
        labels={{ ...labels, ...panelCopy }}
        onChange={() => {}}
      />,
    )

    const stopValue = inputTag(html, "Stop 1 value copy")
    const noData = inputTag(html, "Custom NoData copy")

    expect(stopValue).toContain('data-slot="input-number-input"')
    expect(html).toContain('data-slot="input-number"')
    expect(html).toContain('data-step="any"')
    expect(noData).not.toContain('type="number"')
    expect(noData).not.toContain("min=")
    expect(noData).not.toContain("max=")
  })

  it("uses injected copy for every internal raster control label", () => {
    const html = renderToStaticMarkup(
      <RasterStylePanel
        value={{
          ...value,
          colormap: {
            kind: "custom",
            value: {
              entries: [
                { value: 0, color: "#000000" },
                { value: 1, color: "#ffffff" },
              ],
            },
          },
          nodata: { kind: "custom", custom: -9999 },
        }}
        labels={{ ...labels, ...panelCopy }}
        onChange={() => {}}
      />,
    )

    expect(html).toContain('aria-label="Stop 1 value copy"')
    expect(html).toContain('aria-label="Stop 1 color copy"')
    expect(html).toContain('aria-label="Custom NoData copy"')
    expect(html).toContain('aria-label="Add stop copy"')
    expect(html).not.toContain('aria-label="Colormap stop 1 value"')
    expect(html).not.toContain('aria-label="Custom NoData"')
  })

  it("exposes mosaic selection as a labelled radio group", () => {
    const html = renderToStaticMarkup(
      <RasterStylePanel
        value={{ ...value, mode: "MOSAIC" }}
        labels={{
          ...labels,
          mosaicSelection: "Mosaic selection",
          mosaicSelectionModes: {
            first: "First",
            highest: "Highest",
            lowest: "Lowest",
            mean: "Mean",
            median: "Median",
          },
        }}
        mosaic={{ pixelSelection: "mean", onPixelSelectionChange: () => {} }}
        onChange={() => {}}
      />,
    )

    const groups = html.match(/<[^>]*role="radiogroup"[^>]*>/g) ?? []
    const mosaicGroup = groups.find((tag) => tag.includes('aria-label="Mosaic selection"'))
    expect(mosaicGroup).toBeDefined()
    expect(html.match(/role="radio"/g)?.length).toBeGreaterThanOrEqual(5)
    expect(html.match(/aria-checked="true"/g)?.length).toBeGreaterThanOrEqual(1)
  })

  it("describes invalid colormap number and color drafts inline", () => {
    const html = renderToStaticMarkup(
      <RasterStylePanel
        value={{
          ...value,
          colormap: {
            kind: "custom",
            value: {
              entries: [
                { value: 200, color: "invalid-color" },
                { value: 1, color: "#ffffff" },
              ],
            },
          },
        }}
        dataRange={[0, 100]}
        labels={{ ...labels, ...panelCopy }}
        onChange={() => {}}
      />,
    )

    expect(html.match(/aria-invalid="true"/g)?.length).toBeGreaterThanOrEqual(2)
    expect(html.match(/aria-describedby="[^"]+"/g)?.length).toBeGreaterThanOrEqual(2)
    expect(html.match(/data-slot="field-error"/g)?.length).toBeGreaterThanOrEqual(2)
    expect(html).toContain("invalid number copy")
    expect(html).toContain("invalid color copy")
  })

  it("composes visible labels and controls with responsive Field rows", () => {
    const html = renderToStaticMarkup(
      <RasterStylePanel value={value} labels={labels} onChange={() => {}} />,
    )

    expect(html).toContain('data-slot="field-group"')
    expect(html).toContain('data-slot="field"')
    expect(html).toContain('data-slot="field-label"')
    expect(html).toContain("grid-cols-1")
    expect(html).toContain("sm:grid-cols-[72px_minmax(0,1fr)]")
    expect(html).toMatch(/<label[^>]+for="[^"]+"[^>]*>Band<\/label>/)
    expect(html).toMatch(/<button[^>]+id="[^"]+"[^>]+aria-label="Band"/)
  })

  it("propagates disabled state to every rendered interaction", () => {
    const html = renderToStaticMarkup(
      <RasterStylePanel
        disabled
        value={{
          ...value,
          colormap: {
            kind: "custom",
            value: {
              entries: [
                { value: 0, color: "#000000" },
                { value: 1, color: "#ffffff" },
              ],
            },
          },
          nodata: { kind: "custom", custom: -9999 },
        }}
        labels={{ ...labels, ...panelCopy }}
        onChange={() => {}}
      />,
    )

    expect(html).toContain('data-disabled="true"')
    const interactiveTags = (html.match(/<(?:button|input)[^>]*>/g) ?? []).filter(
      (tag) => !tag.includes('type="hidden"'),
    )
    expect(interactiveTags.length).toBeGreaterThan(0)
    for (const tag of interactiveTags) expect(tag).toContain("disabled")
    for (const radio of html.match(/<[^>]+role="radio"[^>]*>/g) ?? []) {
      expect(radio).toContain("data-disabled")
    }
  })
})
