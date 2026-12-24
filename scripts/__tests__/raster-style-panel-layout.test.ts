import { readFile } from "node:fs/promises"
import { expect, it } from "vitest"

it("gives raster fields and colormap options responsive columns", async () => {
  const panel = await readFile("registry/blocks/raster-style-panel/RasterStylePanel.tsx", "utf8")
  const picker = await readFile("registry/blocks/raster-style-panel/ColormapPicker.tsx", "utf8")

  expect(panel).toContain("grid-cols-1")
  expect(panel).toContain("sm:grid-cols-[72px_minmax(0,1fr)]")
  expect(picker).toContain("grid-cols-2")
  expect(picker).toContain("sm:grid-cols-[repeat(var(--colormap-columns),minmax(0,1fr))]")
  expect(picker).toContain("flex h-auto min-w-0 cursor-pointer flex-col gap-1")
  expect(picker).toContain("rounded-sm border border-transparent p-1")
})

it("keeps raster status in one polite atomic live region", async () => {
  const showcase = await readFile(
    "packages/docs/src/showcases/RasterStylePanelShowcase.tsx",
    "utf8",
  )

  expect(showcase).toContain('aria-live="polite"')
  expect(showcase).toContain("aria-atomic")
  expect(showcase.match(/aria-live=/g)).toHaveLength(1)
  expect(showcase).toContain("colormapStopValue")
  expect(showcase).toContain("stretchStandardDeviation")
})
