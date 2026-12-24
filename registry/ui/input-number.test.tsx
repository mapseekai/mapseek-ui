import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it, vi } from "vitest"

vi.mock("@/registry/lib/utils", () => ({
  cn: (...values: Array<string | undefined>) => values.filter(Boolean).join(" "),
}))

import { InputNumber, type InputNumberProps } from "./input-number"

describe("InputNumber", () => {
  it("adapts plus/minus controls by container width in auto mode", () => {
    const html = renderToStaticMarkup(
      <InputNumber aria-label="Distance" defaultValue={12} min={0} max={20} step={2} unit="km" />,
    )

    expect(html).toContain('data-slot="input-number"')
    expect(html).toContain('data-controls="auto"')
    expect(html).toContain("@container/input-number")
    expect(html).toContain('aria-label="Distance"')
    expect(html).toContain('data-slot="input-number-unit"')
    expect(html).toContain("group-focus-within/input-number:hidden")
    expect(html).toContain(">km</span>")
    expect(html).toContain('data-slot="input-number-controls"')
    expect(html).toContain("w-5 flex-col-reverse")
    expect(html).toContain("@[84px]/input-number:w-10 @[84px]/input-number:flex-row")
    expect(html).toContain("@[140px]/input-number:w-14")
    expect(html).toContain("group-focus-within/input-number:flex")
    expect(html).not.toContain("min-w-14 shrink-0")
    expect(html).not.toContain("pointer-events-none absolute")
    expect(html).not.toContain("absolute inset-y-0 end-0")
    expect(html).toContain('aria-label="Decrease value"')
    expect(html).toContain('aria-label="Increase value"')
    expect(html).toContain("tabler-icon-minus")
    expect(html).toContain("tabler-icon-plus")
  })

  it("supports explicit inline, compact, stacked, and none control modes", () => {
    const inlineHtml = renderToStaticMarkup(
      <InputNumber aria-label="Width" controls="inline" defaultValue={12} unit="px" />,
    )
    expect(inlineHtml).toContain('data-controls="inline"')
    expect(inlineHtml).toContain("w-14 flex-row")
    expect(inlineHtml).toContain("w-7")

    const compactHtml = renderToStaticMarkup(
      <InputNumber aria-label="Scale" controls="compact" defaultValue={12} unit="%" />,
    )
    expect(compactHtml).toContain('data-controls="compact"')
    expect(compactHtml).toContain("w-10 flex-row")
    expect(compactHtml).toContain("w-5")

    const stackedHtml = renderToStaticMarkup(
      <InputNumber aria-label="Offset" controls="stacked" defaultValue={12} unit="px" />,
    )
    expect(stackedHtml).toContain('data-controls="stacked"')
    expect(stackedHtml).toContain("w-5 flex-col-reverse")
    expect(stackedHtml).toContain("border-t border-input")

    const noneHtml = renderToStaticMarkup(
      <InputNumber aria-label="Zoom" controls="none" defaultValue={12} unit="x" />,
    )
    expect(noneHtml).toContain('data-controls="none"')
    expect(noneHtml).not.toContain('data-slot="input-number-controls"')
    expect(noneHtml).not.toContain("tabler-icon-minus")
  })

  it("defaults to a step of one and forwards numeric field state", () => {
    const html = renderToStaticMarkup(
      <InputNumber aria-label="Opacity" defaultValue={40} min={0} max={100} disabled />,
    )

    expect(html).toContain('data-step="1"')
    expect(html).toContain('data-disabled=""')
    expect(html).toContain('disabled=""')
  })

  it("reserves space for step controls according to the active control mode", () => {
    const props: InputNumberProps = {
      "aria-label": "Distance",
      reserveControls: true,
    }
    const autoHtml = renderToStaticMarkup(<InputNumber {...props} />)
    expect(autoHtml).toContain("pe-5 @[84px]/input-number:pe-10 @[140px]/input-number:pe-14")

    const inlineHtml = renderToStaticMarkup(<InputNumber {...props} controls="inline" />)
    expect(inlineHtml).toContain("pe-14")

    const compactHtml = renderToStaticMarkup(<InputNumber {...props} controls="compact" />)
    expect(compactHtml).toContain("pe-10")

    const stackedHtml = renderToStaticMarkup(<InputNumber {...props} controls="stacked" />)
    expect(stackedHtml).toContain("pe-5")

    const noneHtml = renderToStaticMarkup(<InputNumber {...props} controls="none" />)
    expect(noneHtml).not.toContain("pe-14")
    expect(noneHtml).not.toContain("pe-10")
    expect(noneHtml).not.toContain("pe-5")

    const withUnit = renderToStaticMarkup(<InputNumber {...props} unit="km" />)
    expect(withUnit).not.toContain("@[140px]/input-number:pe-14")
    expect(withUnit).toContain("group-focus-within/input-number:invisible")
  })

  it("gives both keyboard-focusable step controls the shared focus ring", () => {
    const html = renderToStaticMarkup(<InputNumber aria-label="Distance" defaultValue={12} />)

    expect(html.match(/focus-visible:ring-\(length:--focus-ring-width\)/g) ?? []).toHaveLength(2)
    expect(html.match(/focus-visible:ring-ring\/20/g) ?? []).toHaveLength(2)
  })
})
