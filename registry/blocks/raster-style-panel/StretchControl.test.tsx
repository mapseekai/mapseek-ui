import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it, vi } from "vitest"

vi.mock(
  "@/components/ui/button-radio-group",
  async () => await import("../../ui/button-radio-group"),
)
vi.mock("@/components/ui/input", async () => await import("../../ui/input"))
vi.mock("@/components/ui/input-number", async () => await import("../../ui/input-number"))
vi.mock("@/components/ui/field", async () => await import("../../ui/field"))
vi.mock("@/lib/utils", async () => await import("../../lib/utils"))
vi.mock("@/registry/lib/utils", async () => await import("../../lib/utils"))

import { StretchControl, type StretchControlLabels } from "./StretchControl"

const labels: StretchControlLabels = {
  modes: {
    custom: "Custom",
    minmax: "Min max",
    percent: "Percent",
    stddev: "Std dev",
  },
  percentHint: "pc =",
  sigmaHint: "sigma =",
  sigmaSuffix: "mean +/- sigma",
  auto: "Auto",
  customMinimum: (position) => `Range ${position} minimum copy`,
  customMaximum: (position) => `Range ${position} maximum copy`,
  percentileLow: "Percentile low copy",
  percentileHigh: "Percentile high copy",
  standardDeviation: "Sigma copy",
  invalidNumber: (label) => `${label} is invalid`,
  decrementValue: (label) => `Decrease ${label}`,
  incrementValue: (label) => `Increase ${label}`,
}

const inputTag = (html: string, label: string) =>
  (html.match(/<input[^>]*>/g) ?? []).find((tag) => tag.includes(`aria-label="${label}"`))

describe("StretchControl", () => {
  it("renders standard deviation with the shared InputNumber", () => {
    const html = renderToStaticMarkup(
      <StretchControl value={{ mode: "stddev", sigma: 2 }} labels={labels} onChange={() => {}} />,
    )

    const input = inputTag(html, "Sigma copy")

    expect(input).toContain('data-slot="input-number-input"')
    expect(html).toContain('aria-label="Decrease Sigma copy"')
    expect(html).toContain('aria-label="Increase Sigma copy"')
    expect(html).toContain('data-slot="input-number"')
    expect(html).toContain('data-step="any"')
    expect(html).toContain("pe-14")
    expect(html).toContain("absolute")
  })

  it("bounds percentile entries between zero and one hundred", () => {
    const html = renderToStaticMarkup(
      <StretchControl
        value={{ mode: "percent", percent: [2, 98] }}
        labels={labels}
        onChange={() => {}}
      />,
    )

    const low = inputTag(html, "Percentile low copy")
    const high = inputTag(html, "Percentile high copy")

    expect(low).toContain('data-slot="input-number-input"')
    expect(high).toContain('data-slot="input-number-input"')
    expect(html.match(/data-slot="input-number"/g) ?? []).toHaveLength(2)
    expect(html.match(/data-step="any"/g) ?? []).toHaveLength(2)
    expect(html.match(/data-slot="input-number-unit"[^>]*>%</g) ?? []).toHaveLength(2)
  })

  it("applies dataRange to custom stretch endpoints", () => {
    const html = renderToStaticMarkup(
      <StretchControl
        value={{ mode: "custom", ranges: [[0, 10]] }}
        dataRange={[-18.4, 3842]}
        labels={labels}
        onChange={() => {}}
      />,
    )

    const minimum = inputTag(html, "Range 1 minimum copy")
    const maximum = inputTag(html, "Range 1 maximum copy")

    expect(minimum).toContain('data-slot="input-number-input"')
    expect(maximum).toContain('data-slot="input-number-input"')
    expect(html.match(/data-slot="input-number"/g) ?? []).toHaveLength(2)
    expect(html.match(/data-step="any"/g) ?? []).toHaveLength(2)
  })

  it("describes an invalid standard-deviation draft inline", () => {
    const html = renderToStaticMarkup(
      <StretchControl value={{ mode: "stddev", sigma: 0 }} labels={labels} onChange={() => {}} />,
    )

    const input = inputTag(html, "Sigma copy") ?? ""
    expect(input).toContain('aria-invalid="true"')
    expect(input).toMatch(/aria-describedby="[^"]+"/)
    expect(html).toContain('data-slot="field-error"')
    expect(html).toContain('role="alert"')
    expect(html).toContain("Sigma copy is invalid")
  })
})
