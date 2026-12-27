import { access, readFile } from "node:fs/promises"
import { expect, it } from "vitest"

const releaseArtifacts = [
  "packages/docs/out/index.html",
  "packages/docs/out/zh-CN/index.html",
  "packages/docs/out/components/button/index.html",
  "packages/docs/out/zh-CN/components/button/index.html",
  "packages/docs/out/r/registry.json",
  "packages/docs/out/r/button.json",
  "public/r/registry.json",
  "public/r/button.json",
  "public/r/layer-panel.json",
] as const

it("emits the static docs and installable registry release artifacts", async () => {
  for (const artifact of releaseArtifacts) {
    await expect
      .poll(
        async () => {
          try {
            await access(artifact)
            return true
          } catch {
            return false
          }
        },
        { timeout: 5_000 },
      )
      .toBe(true)
  }
})

it("publishes registry metadata with the public documentation homepage", async () => {
  const registry = JSON.parse(await readFile("public/r/registry.json", "utf8")) as {
    homepage?: string
  }

  expect(registry.homepage).toBe("https://mapseekai.github.io/mapseek-ui/")
})
