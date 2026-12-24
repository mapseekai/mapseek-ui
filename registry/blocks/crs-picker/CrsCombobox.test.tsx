import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"

import { buildExtendedCrsList, EXTENDED_CRS_ITEMS } from "./built-in-crs"
import { CrsCombobox } from "./CrsCombobox"

describe("CrsCombobox", () => {
  it("shows only the selected EPSG code in its accessible Combobox input", () => {
    const html = renderToStaticMarkup(<CrsCombobox value="EPSG:4490" />)

    expect(html).toContain('role="combobox"')
    expect(html).toContain('aria-label="选择坐标系"')
    expect(html).toMatch(/role="combobox"[^>]*value="EPSG:4490"/)
    expect(html).not.toMatch(/role="combobox"[^>]*value="CGCS2000"/)
  })

  it("uses the standard default Combobox width", () => {
    const html = renderToStaticMarkup(<CrsCombobox />)

    expect(html).toContain("w-[calc(100%-4px)]")
    expect(html).toContain("max-w-xs")
  })

  it("uses an extra item when it overrides the selected default EPSG", () => {
    const html = renderToStaticMarkup(
      <CrsCombobox
        value="EPSG:4491"
        extraItems={[
          {
            epsg: "EPSG:4491",
            name: "CGCS2000 / Gauss-Kruger zone 13 (project override)",
            kind: "projected",
          },
        ]}
      />,
    )

    expect(html).toMatch(/role="combobox"[^>]*value="EPSG:4491"/)
  })
})

describe("extended CRS defaults", () => {
  it("includes the four common geographic coordinate systems", () => {
    expect(
      EXTENDED_CRS_ITEMS.filter((item) => item.kind === "geographic").map((item) => item.epsg),
    ).toEqual(["EPSG:4326", "EPSG:4490", "EPSG:4214", "EPSG:4610"])
  })

  it("includes Web Mercator plus CGCS2000 Gauss-Kruger zone ranges", () => {
    const projected = EXTENDED_CRS_ITEMS.filter((item) => item.kind === "projected").map(
      (item) => item.epsg,
    )
    expect(projected[0]).toBe("EPSG:3857")
    expect(projected).toContain("EPSG:4491")
    expect(projected).toContain("EPSG:4501")
    expect(projected).toContain("EPSG:4513")
    expect(projected).toContain("EPSG:4533")
    expect(projected).toHaveLength(33)
  })

  it("does not include central-meridian or historical-datum Gauss-Kruger projections", () => {
    const epsgs = new Set(EXTENDED_CRS_ITEMS.map((item) => item.epsg))

    expect(epsgs).not.toContain("EPSG:4502")
    expect(epsgs).not.toContain("EPSG:4534")
    expect(epsgs).not.toContain("EPSG:2327")
    expect(epsgs).not.toContain("EPSG:2401")
  })

  it("uses the last extra item to override an EPSG and appends new coordinate systems", () => {
    const systems = buildExtendedCrsList([
      { epsg: "EPSG:4491", name: "First override", kind: "projected" },
      { epsg: "EPSG:32650", name: "WGS 84 / UTM zone 50N", kind: "projected" },
      { epsg: "EPSG:4491", name: "Final override", kind: "projected" },
    ])

    expect(systems.find((item) => item.epsg === "EPSG:4491")).toEqual({
      epsg: "EPSG:4491",
      name: "Final override",
      kind: "projected",
    })
    expect(systems.at(-1)).toEqual({
      epsg: "EPSG:32650",
      name: "WGS 84 / UTM zone 50N",
      kind: "projected",
    })
  })
})
