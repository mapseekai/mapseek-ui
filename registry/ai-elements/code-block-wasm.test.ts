import { expect, it, vi } from "vitest"
import { codeToTokens } from "./code-block-shiki"

vi.mock(import("shiki/wasm"), async (importOriginal) => {
  const wasm = await importOriginal()
  return {
    ...wasm,
    default: vi.fn(wasm.default).mockRejectedValueOnce(new Error("Transient WASM failure")),
  }
})

it("shares recovery from a transient WASM failure across concurrent blocks", async () => {
  const sources = ['{"first":1}', '{"second":2}']
  const results = await Promise.all(
    sources.map((source) => codeToTokens(source, { lang: "json", theme: "github-light" })),
  )
  expect((await import("shiki/wasm")).default).toHaveBeenCalledTimes(2)
  expect(results.map(({ tokens }) => tokens[0].map((token) => token.content).join(""))).toEqual(
    sources,
  )
})
