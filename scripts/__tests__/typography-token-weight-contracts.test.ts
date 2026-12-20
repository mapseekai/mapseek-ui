import { readFile } from "node:fs/promises"
import { resolve } from "node:path"
import { describe, expect, it } from "vitest"

const repoRoot = resolve(import.meta.dirname, "../..")

describe("typography token weight contract", () => {
  it("does not override the listed typography tokens with font-normal", async () => {
    const resourceDetailDrawer = await readFile(
      resolve(repoRoot, "registry/blocks/resource-detail-drawer/ResourceDetailDrawer.tsx"),
      "utf8",
    )

    expect(resourceDetailDrawer).not.toContain("text-label-sm font-normal")
    expect(resourceDetailDrawer).not.toContain("text-headline-lg font-normal")
  })
})
