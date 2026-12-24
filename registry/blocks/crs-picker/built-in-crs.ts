import type { CrsItem } from "./types"

function createDefaultCrsItems(): CrsItem[] {
  return [
    {
      epsg: "EPSG:4326",
      name: "WGS 84",
      kind: "geographic",
    },
    {
      epsg: "EPSG:4490",
      name: "CGCS2000",
      kind: "geographic",
    },
    {
      epsg: "EPSG:4214",
      name: "Beijing 1954",
      kind: "geographic",
    },
    {
      epsg: "EPSG:4610",
      name: "Xian 1980",
      kind: "geographic",
    },
    {
      epsg: "EPSG:3857",
      name: "Web Mercator",
      kind: "projected",
    },
  ]
}

export const DEFAULT_CRS_ITEMS = createDefaultCrsItems()

function createCgcs2000SixDegreeZones(): CrsItem[] {
  return Array.from({ length: 11 }, (_, index) => {
    const zone = index + 13

    return {
      epsg: `EPSG:${4491 + index}`,
      name: `CGCS2000 / Gauss-Kruger zone ${zone}`,
      kind: "projected",
    }
  })
}

function createCgcs2000ThreeDegreeZones(): CrsItem[] {
  return Array.from({ length: 21 }, (_, index) => {
    const zone = index + 25

    return {
      epsg: `EPSG:${4513 + index}`,
      name: `CGCS2000 / 3-degree Gauss-Kruger zone ${zone}`,
      kind: "projected",
    }
  })
}

export const EXTENDED_CRS_ITEMS: CrsItem[] = [
  ...createDefaultCrsItems(),
  ...createCgcs2000SixDegreeZones(),
  ...createCgcs2000ThreeDegreeZones(),
]

/**
 * Merge built-in list with caller options.
 * allowedEpsgs filters built-in (but never filters extraItems).
 * extraItems overrides built-in entries with the same epsg.
 */
export function buildCrsList(allowedEpsgs?: string[], extraItems?: CrsItem[]): CrsItem[] {
  const defaultItems = createDefaultCrsItems()
  const base = allowedEpsgs
    ? defaultItems.filter((i) => allowedEpsgs.includes(i.epsg))
    : defaultItems

  const map = new Map(base.map((i) => [i.epsg, i]))
  extraItems?.forEach((i) => {
    map.set(i.epsg, i)
  })

  return Array.from(map.values())
}

/**
 * Merge the extended CRS list (including CGCS2000 6-degree and 3-degree zones)
 * with caller-provided extraItems.
 */
export function buildExtendedCrsList(extraItems: CrsItem[] = []): CrsItem[] {
  const itemsByEpsg = new Map(EXTENDED_CRS_ITEMS.map((item) => [item.epsg, item]))

  for (const item of extraItems) itemsByEpsg.set(item.epsg, item)

  return Array.from(itemsByEpsg.values())
}
