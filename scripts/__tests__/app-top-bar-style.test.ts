import { readFile } from "node:fs/promises"
import { expect, it } from "vitest"

it("keeps the AppTopBar save action on the semantic body control scale", async () => {
  const source = await readFile("registry/blocks/app-top-bar/AppTopBar.tsx", "utf8")

  expect(source).toContain("size={sizeConfig.saveButtonSize}")
  expect(source).toContain('variant="default"')
  const button = await readFile("registry/ui/button.tsx", "utf8")
  expect(button).toContain("text-body-md-medium")
})
