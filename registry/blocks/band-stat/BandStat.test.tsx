import type { ReactNode } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it, vi } from "vitest"
import type { BandStatData } from "./types"

interface AxisProps {
  ticks: number[]
  tickFormatter: (value: number) => string
}

vi.mock("@/lib/utils", () => ({
  cn: (...values: Array<string | undefined>) => values.filter(Boolean).join(" "),
}))
vi.mock("@/components/ui/tag", async () => import("../../ui/tag"))
vi.mock("@/components/ui/chart", () => ({
  ChartContainer: ({ children }: { children?: ReactNode }) => <div>{children}</div>,
  ChartTooltip: () => null,
  ChartTooltipContent: () => null,
}))
vi.mock("recharts", () => ({
  Bar: () => null,
  BarChart: ({ children, data }: { children: ReactNode; data: { range: string }[] }) => (
    <>
      <output>{data.map((bin) => bin.range).join("|")}</output>
      {children}
    </>
  ),
  CartesianGrid: () => null,
  XAxis: ({ ticks, tickFormatter }: AxisProps) => <div>{ticks.map(tickFormatter).join("|")}</div>,
  YAxis: ({ ticks, tickFormatter }: AxisProps) => <div>{ticks.map(tickFormatter).join("|")}</div>,
}))

import { BandStat } from "./BandStat"

const labels = {
  min: "Min",
  max: "Max",
  mean: "Mean",
  stddev: "Std. dev.",
  histogram: "Histogram",
  histogramMeta: "64 bins",
  histogramYAxis: "Count",
  histogramXAxis: "Value range",
  histogramCount: "Count",
}

function renderBandStat(overrides: Partial<BandStatData> = {}) {
  return renderToStaticMarkup(
    <BandStat
      data={{
        band: "B1",
        name: "Coastal aerosol",
        type: "UINT16",
        min: 0,
        max: 16_382,
        mean: 1_182,
        stddev: 432,
        histogram: Array.from({ length: 64 }, () => 1),
        ...overrides,
      }}
      labels={labels}
    />,
  )
}

describe("BandStat", () => {
  it("uses the approved compact orange Tag for the data type", () => {
    const html = renderBandStat()

    expect(html).toContain('data-slot="tag"')
    expect(html).toContain('data-color="orange"')
    expect(html).toContain('data-size="sm"')
    expect(html).not.toContain("border-warning/25")
  })

  it("uses two responsive metric columns with complete separators", () => {
    const html = renderBandStat()

    expect(html).toContain("grid-cols-2")
    expect(html).toContain("sm:grid-cols-4")
    expect(html).toContain("border-r border-b border-border sm:border-b-0")
    expect(html).toContain("border-b border-border sm:border-r sm:border-b-0")
  })

  it("truncates a long band name while retaining its full title", () => {
    const name = "Coastal aerosol measurement with a very long identifier"
    const html = renderBandStat({ name })

    expect(html).toContain(`title="${name}"`)
    expect(html).toMatch(/class="[^"]*min-w-0[^"]*truncate[^"]*"/)
  })

  it("labels bin centers once and abbreviates only counts", () => {
    const html = renderBandStat({ min: 0, max: 200, histogram: [10, 20, 30, 4000] })
    expect(html).toContain(">25|75|125|175<")
    expect(html).toContain(">0 - 50|50 - 100|100 - 150|150 - 200<")
    expect(html).toContain(">4k|3k|2k|1k|0<")
  })

  it("preserves fractional ranges and small signed metrics", () => {
    const html = renderBandStat({ min: 0.01, max: 0.09, mean: -0.00001, stddev: 0.00001 })
    expect(html).toContain(">0.01 - 0.01125|0.01125 - 0.0125|")
    expect(html).toContain(">-1E-5<")
    expect(html).toContain(">1E-5<")
    const tiny = renderBandStat({ min: -9e-5, max: -1e-5 })
    expect(tiny).toContain(">-9E-5 – -1E-5<")
  })

  it("keeps a fractional constant and the midpoint of a single bin", () => {
    const constant = renderBandStat({ min: 0.025, max: 0.025, histogram: [1] })
    expect(constant).toContain(">0.025<")
    expect(constant).toContain(">0.025 - 0.025<")
    expect(renderBandStat({ min: -0.03, max: 0.01, histogram: [1] })).toContain(">-0.01<")
  })

  it("distinguishes narrow bins at a large offset", () => {
    const html = renderBandStat({ min: 1e12, max: 1e12 + 0.5, histogram: [1, 2] })
    expect(html).toContain(">1.000000000000125E12|1.000000000000375E12<")
  })

  it("keeps opposite finite extremes finite", () => {
    const html = renderBandStat({ min: -Number.MAX_VALUE, max: Number.MAX_VALUE })
    expect(html).not.toMatch(/NaN|Infinity|∞/)
  })

  it("renders safely when histogram is empty", () => {
    const html = renderBandStat({ name: "Empty band", histogram: [] })

    expect(html).toContain("Empty band")
  })
})
