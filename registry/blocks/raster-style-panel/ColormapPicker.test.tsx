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
      <ColormapPicker
        ariaLabel="Colormap"
        value="viridis"
        customLabel="Custom"
        onChange={() => {}}
      />,
    )

    const labelClasses = html.match(/<span class="([^"]+)">inferno<\/span>/)?.[1]?.split(" ")

    expect(labelClasses).toEqual(expect.arrayContaining(["whitespace-normal", "wrap-anywhere"]))
  })

  it("keeps the selected colormap surface and text on hover", () => {
    const html = renderToStaticMarkup(
      <ColormapPicker
        ariaLabel="Scientific colormap"
        value="viridis"
        options={["viridis"]}
        customLabel="Custom"
        onChange={() => {}}
      />,
    )

    const selectedButton =
      html.match(/<[^>]+(?=[^>]*role="radio")(?=[^>]*data-selected="true")[^>]*>/)?.[0] ?? ""

    expect(selectedButton).toContain("data-checked:bg-selection-bg")
    expect(selectedButton).toContain("data-checked:text-primary")
    expect(selectedButton).toContain("data-checked:hover:bg-selection-bg")
    expect(selectedButton).toContain("data-checked:hover:text-primary")
  })

  it("exposes a labelled radio group with one checked colormap", () => {
    const html = renderToStaticMarkup(
      <ColormapPicker
        ariaLabel="Scientific colormap"
        value="viridis"
        options={["viridis", "magma"]}
        customLabel="Custom"
        onChange={() => {}}
      />,
    )

    expect(html).toContain('role="radiogroup"')
    expect(html).toContain('aria-label="Scientific colormap"')
    expect(html.match(/role="radio"/g)).toHaveLength(2)
    expect(html.match(/aria-checked="true"/g)).toHaveLength(1)
    expect(html).toContain("data-checked")
  })

  it("natively disables the colormap choices", () => {
    const html = renderToStaticMarkup(
      <ColormapPicker
        ariaLabel="Scientific colormap"
        value="viridis"
        options={["viridis", "magma"]}
        customLabel="Custom"
        disabled
        onChange={() => {}}
      />,
    )

    expect(html.match(/disabled/g)?.length).toBeGreaterThanOrEqual(2)
    expect(html).not.toContain("pointer-events-none opacity-50")
  })
})
