import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it, vi } from "vitest"

vi.mock("@/components/ui/button", async () => import("../../ui/button"))

vi.mock("@/lib/utils", () => ({
  cn: (...classes: Array<string | false | undefined>) => classes.filter(Boolean).join(" "),
}))

import { ColormapPicker } from "./ColormapPicker"

describe("ColormapPicker", () => {
  it("allows swatch names to wrap in narrow columns", () => {
    const html = renderToStaticMarkup(
      <ColormapPicker value="viridis" customLabel="Custom" onChange={() => {}} />,
    )

    const labelClasses = html.match(/<span class="([^"]+)">inferno<\/span>/)?.[1]?.split(" ")

    expect(labelClasses).toEqual(expect.arrayContaining(["whitespace-normal", "wrap-anywhere"]))
  })

  it("keeps the selected colormap surface and text on hover", () => {
    const html = renderToStaticMarkup(
      <ColormapPicker
        value="viridis"
        options={["viridis"]}
        customLabel="Custom"
        onChange={() => {}}
      />,
    )

    const selectedButton = html.match(/<button(?=[^>]*data-selected="true")[^>]*>/)?.[0] ?? ""

    expect(selectedButton).toContain("bg-selection-bg")
    expect(selectedButton).toContain("text-primary")
    expect(selectedButton).toContain("hover:bg-selection-bg")
    expect(selectedButton).toContain("hover:text-primary")
  })
})
