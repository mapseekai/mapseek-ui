import { readFile } from "node:fs/promises"
import { expect, it } from "vitest"

it("keeps the toolbox back action free of hover backgrounds", async () => {
  const detail = await readFile("registry/blocks/toolbox/ToolDetail.tsx", "utf8")

  expect(detail).toContain('variant="plain"')
  expect(detail).toContain("onClick={onBack}")
  const button = await readFile("registry/ui/button.tsx", "utf8")
  expect(button).toContain("bg-transparent text-foreground hover:bg-transparent")
})
