import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it, vi } from "vitest"

vi.mock("@/registry/ui/button", () => ({ Button: "button" }))
vi.mock("@/registry/ui/input", () => ({ Input: "input" }))
vi.mock("@/registry/ui/select", () => ({ Select: "select" }))
vi.mock("@/registry/lib/utils", () => ({
  cn: (...classes: Array<string | undefined>) => classes.filter(Boolean).join(" "),
}))

import { ColorPicker, ColorPickerSelection } from "./ColorPicker"

describe("ColorPickerSelection", () => {
  it("positions the selection indicator from the controlled color", () => {
    const html = renderToStaticMarkup(
      <ColorPicker value="#2563eb">
        <ColorPickerSelection />
      </ColorPicker>,
    )

    expect(html).toContain("left:83.19327731092436%")
    expect(html).toContain("top:8.681055155875306%")
    expect(html).toContain("border border-primary")
    expect(html).not.toContain("bg-white")
    expect(html).toContain("outline-2 -outline-offset-3 outline-white")
    expect(html).not.toContain("box-shadow")
    expect(html).toContain('role="slider"')
  })

  it("preserves black (#000000) lightness instead of falling back to red", () => {
    const html = renderToStaticMarkup(
      <ColorPicker defaultValue="#000000">
        <ColorPickerSelection />
      </ColorPicker>,
    )

    expect(html).toContain("left:0%")
    expect(html).toContain("top:100%")
  })
})
