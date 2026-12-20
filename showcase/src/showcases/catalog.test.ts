import { expect, it } from "vitest"
import { showcaseEntries } from "./catalog"

it.each(showcaseEntries)("resolves the default demo for $id", async (entry) => {
  expect((await entry.load()).default).toBeTypeOf("function")
})
