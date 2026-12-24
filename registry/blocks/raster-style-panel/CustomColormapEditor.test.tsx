import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it, vi } from "vitest"

vi.mock("@/components/ui/button", async () => await import("../../ui/button"))
vi.mock(
  "@/components/ui/button-radio-group",
  async () => await import("../../ui/button-radio-group"),
)
vi.mock("@/components/ui/color-input", async () => await import("../../ui/color-input"))
vi.mock("@/lib/utils", async () => await import("../../lib/utils"))
vi.mock("@/registry/lib/utils", async () => await import("../../lib/utils"))

import { CustomColormapEditor } from "./CustomColormapEditor"
import type { CustomColormapLabels } from "./types"

const labels: CustomColormapLabels = {
  stops: "Stops",
  stopsUnit: "stops",
  addStop: "Add stop",
  removeStop: "Remove stop",
  interpolation: "Interpolation",
  interpolationModes: {
    linear: "Linear",
    step: "Step",
    smooth: "Smooth",
  },
  colorSpace: "Color space",
  colorSpaceHint: "Preview space",
  colorSpaceModes: {
    oklch: "OKLCH",
    srgb: "sRGB",
    hsl: "HSL",
  },
  importPreset: "Import preset",
  importHint: "Replace all stops",
}

const value = {
  stops: ["#000000", "#777777", "#ffffff"],
  interpolation: "linear" as const,
  colorSpace: "oklch" as const,
}

describe("CustomColormapEditor", () => {
  it("renders 16px dismiss remove actions with a destructive hover border", () => {
    const html = renderToStaticMarkup(
      <CustomColormapEditor value={value} labels={labels} onChange={() => {}} />,
    )
    const remove = html.match(/<button(?=[^>]*aria-label="Remove stop")[^>]*>/)?.[0] ?? ""

    expect(remove).toContain('data-variant="dismiss"')
    expect(remove).toContain("size-4")
    expect(remove).toContain("bg-background")
    expect(remove).toContain("hover:border-destructive")
    expect(remove).not.toContain("size-3.5")
    expect(remove).not.toContain("opacity-0")
    expect(remove).not.toContain("z-10")
  })

  it("keeps minimum-stop removal actions present and disabled", () => {
    const html = renderToStaticMarkup(
      <CustomColormapEditor
        value={{ ...value, stops: ["#000000", "#ffffff"] }}
        labels={labels}
        minStops={2}
        onChange={() => {}}
      />,
    )

    const removeButtons = html.match(/<button(?=[^>]*aria-label="Remove stop")[^>]*>/g) ?? []
    expect(removeButtons).toHaveLength(2)
    for (const button of removeButtons) expect(button).toContain("disabled")
  })

  it("propagates disabled state to every editor interaction", () => {
    const html = renderToStaticMarkup(
      <CustomColormapEditor disabled value={value} labels={labels} onChange={() => {}} />,
    )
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
