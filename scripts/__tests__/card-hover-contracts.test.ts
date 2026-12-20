import { readFile } from "node:fs/promises"
import { resolve } from "node:path"
import { describe, expect, it } from "vitest"

const repoRoot = resolve(import.meta.dirname, "../..")

describe("card hover contract", () => {
  it("uses a primary border and primary surface fill on hover", async () => {
    const resourceGrid = await readFile(
      resolve(repoRoot, "registry/blocks/resource-grid/ResourceGrid.tsx"),
      "utf8",
    )

    expect(resourceGrid).toContain('variant="card"')
    const button = await readFile(resolve(repoRoot, "registry/ui/button.tsx"), "utf8")
    expect(button).toContain("hover:border-primary hover:bg-primary/5")
  })
})
