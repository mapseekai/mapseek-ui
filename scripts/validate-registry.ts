import { fileURLToPath, pathToFileURL } from "node:url"
import {
  AI_ELEMENTS,
  assertValidCatalog,
  BASE_COMPONENTS,
  BLOCKS,
  type RegistryItem,
} from "./registry-model"

const SUPPLEMENTAL_ITEMS: Record<string, true> = {
  theme: true,
  utils: true,
  labels: true,
  basemaps: true,
  "svg-data-uri": true,
  "use-mobile": true,
}

export function assertCompleteInventory(items: readonly RegistryItem[]): void {
  const expectedTypeByName = new Map<string, RegistryItem["type"]>([
    ...BASE_COMPONENTS.map((name) => [name, "registry:ui"] as const),
    ...AI_ELEMENTS.map((name) => [name, "registry:component"] as const),
    ...BLOCKS.map((name) => [name, "registry:block"] as const),
  ])
  const actualByName = new Map(items.map((item) => [item.name, item]))
  const missing = [...expectedTypeByName]
    .filter(([name]) => !actualByName.has(name))
    .map(([name]) => name)
  const unexpected = [...actualByName]
    .filter(([name]) => !expectedTypeByName.has(name) && !Object.hasOwn(SUPPLEMENTAL_ITEMS, name))
    .map(([name]) => name)
  const wrongType = [...expectedTypeByName]
    .filter(([name, type]) => actualByName.get(name)?.type !== type)
    .map(([name]) => name)
  if (missing.length || unexpected.length || wrongType.length)
    throw new Error(
      `inventory mismatch: missing ${missing.join(", ")}; unexpected ${unexpected.join(", ")}; wrong type ${wrongType.join(", ")}`,
    )
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const repoRoot = fileURLToPath(new URL("..", import.meta.url))
  const items = await assertValidCatalog(repoRoot)
  if (process.argv.includes("--complete")) assertCompleteInventory(items)
}
