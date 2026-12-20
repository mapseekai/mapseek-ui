import { mkdir, mkdtemp, readdir, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { afterEach, beforeEach, describe, expect, it } from "vitest"
import { assertInstalledItemDestination, copyConsumerTemplate } from "../verify-items"

let fixtureRoot: string

beforeEach(async () => {
  fixtureRoot = await mkdtemp(join(tmpdir(), "mapseek-verify-items-"))
})

afterEach(async () => rm(fixtureRoot, { recursive: true, force: true }))

async function writeFixture(path: string): Promise<void> {
  const target = join(fixtureRoot, path)
  await mkdir(join(target, ".."), { recursive: true })
  await writeFile(target, "export {}")
}

it("keeps local installs and build outputs out of independent consumers", async () => {
  const template = join(fixtureRoot, "template")
  const consumer = join(fixtureRoot, "consumer")
  await copyConsumerTemplate("fixtures/vite-react-template", template)
  for (const path of [
    "node_modules/extra/index.js",
    "dist/index.html",
    "pnpm-lock.yaml",
    "src/components/ui/preinstalled.tsx",
    "src/lib/utils.ts",
  ]) {
    await writeFixture(`template/${path}`)
  }
  await copyConsumerTemplate(template, consumer)
  expect((await readdir(consumer)).sort()).toEqual([
    "components.json",
    "index.html",
    "package.json",
    "src",
    "tsconfig.app.json",
    "tsconfig.json",
    "vite.config.ts",
  ])
  expect((await readdir(join(consumer, "src"))).sort()).toEqual(["app.css", "main.tsx"])
})

describe("assertInstalledItemDestination", () => {
  it("accepts an item and its utility inside src", async () => {
    await writeFixture("src/components/ui/button.tsx")
    await writeFixture("src/lib/utils.ts")
    await expect(assertInstalledItemDestination(fixtureRoot, "button")).rejects.toThrow(
      "mapseek-ui-notices.md",
    )
    await writeFixture("src/lib/mapseek-ui-notices.md")
    await expect(assertInstalledItemDestination(fixtureRoot, "button")).resolves.toBeUndefined()
  })

  it("keeps AI messages separate from the UI message primitive", async () => {
    await writeFixture("src/components/ui/message.tsx")
    await writeFixture("src/lib/utils.ts")
    await writeFixture("src/lib/mapseek-ui-notices.md")
    await expect(assertInstalledItemDestination(fixtureRoot, "ai-message")).rejects.toThrow(
      "outside src",
    )
    await writeFixture("src/components/ai-elements/message.tsx")
    await expect(assertInstalledItemDestination(fixtureRoot, "ai-message")).resolves.toBeUndefined()
  })

  it("requires the lazy Markdown entry alongside the synchronous component", async () => {
    await writeFixture("src/lib/utils.ts")
    await writeFixture("src/lib/mapseek-ui-notices.md")
    await writeFixture("src/components/ai-elements/markdown.tsx")
    await expect(assertInstalledItemDestination(fixtureRoot, "ai-markdown")).rejects.toThrow(
      "lazy-markdown.tsx",
    )
    await writeFixture("src/components/ai-elements/lazy-markdown.tsx")
    await expect(
      assertInstalledItemDestination(fixtureRoot, "ai-markdown"),
    ).resolves.toBeUndefined()
  })

  it("accepts a theme-only item without utilities", async () => {
    await writeFixture("src/components/ui/sonner.tsx")
    await expect(assertInstalledItemDestination(fixtureRoot, "sonner")).resolves.toBeUndefined()
  })

  it("accepts a multi-file UI item through its directory index", async () => {
    await writeFixture("src/components/ui/color-input/index.ts")
    await writeFixture("src/lib/utils.ts")
    await writeFixture("src/lib/mapseek-ui-notices.md")
    await expect(
      assertInstalledItemDestination(fixtureRoot, "color-input"),
    ).resolves.toBeUndefined()
  })

  it("rejects aliases written outside src", async () => {
    await writeFixture("components/ui/button.tsx")
    await writeFixture("lib/utils.ts")
    await expect(assertInstalledItemDestination(fixtureRoot, "button")).rejects.toThrow(
      "outside src",
    )
  })

  it("rejects a top-level alias directory even when sources are present", async () => {
    await writeFixture("src/components/ui/button.tsx")
    await writeFixture("src/lib/utils.ts")
    await writeFixture("src/lib/mapseek-ui-notices.md")
    await writeFixture("@/components/ui/other.tsx")
    await expect(assertInstalledItemDestination(fixtureRoot, "button")).rejects.toThrow(
      "top-level @ directory",
    )
  })
})
