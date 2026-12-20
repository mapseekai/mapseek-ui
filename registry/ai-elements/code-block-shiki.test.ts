import { codeToTokens as fullCodeToTokens, bundledLanguages as fullLanguages } from "shiki"
import type { BundledLanguage } from "shiki/langs"
import { describe, expect, it, vi } from "vitest"

import { bundledLanguages, codeToTokens } from "./code-block-shiki"

vi.mock(import("shiki/engine/oniguruma"), async (importOriginal) => {
  const engine = await importOriginal()
  return { ...engine, createOnigurumaEngine: vi.fn(engine.createOnigurumaEngine) }
})

const samples = [
  { lang: "json", code: '{"type":"Point","coordinates":[1,2]}' },
  { lang: "ts", code: "const coordinates: [number, number] = [1, 2]" },
  { lang: "md", code: '```py\ndef greet():\n    return "hello"\n```' },
] satisfies { lang: BundledLanguage; code: string }[]

describe("AI Code Block highlighting", () => {
  it("supports every Shiki language and alias", () => {
    expect(Object.keys(bundledLanguages).sort()).toEqual(Object.keys(fullLanguages).sort())
  })

  it("retries after a failed engine initialization", async () => {
    vi.resetModules()
    const { createOnigurumaEngine } = await import("shiki/engine/oniguruma")
    const { codeToTokens } = await import("./code-block-shiki")
    const options = { lang: "json", theme: "github-light" } as const
    const error = new Error("Engine unavailable")

    vi.mocked(createOnigurumaEngine).mockRejectedValueOnce(error)
    await expect(codeToTokens("{}", options)).rejects.toBe(error)
    await expect(codeToTokens("{}", options)).resolves.toEqual(
      await fullCodeToTokens("{}", options),
    )
  })

  it("retries after a failed grammar load", async () => {
    const options = { lang: "rust", theme: "github-light" } as const
    const source = "fn main() {}"
    const error = new Error("Grammar unavailable")
    const loadGrammar = vi.spyOn(bundledLanguages, "rust").mockRejectedValueOnce(error)

    try {
      await expect(codeToTokens(source, options)).rejects.toBe(error)
      await expect(codeToTokens(source, options)).resolves.toEqual(
        await fullCodeToTokens(source, options),
      )
    } finally {
      loadGrammar.mockRestore()
    }
  })

  it.each(samples)(
    "matches the full bundle's dual-theme tokens for $lang",
    async ({ code, lang }) => {
      const options = {
        lang,
        themes: { light: "github-light", dark: "github-dark" },
        defaultColor: false,
      } as const

      const { tokens } = await codeToTokens(code, options)
      const { tokens: fullTokens } = await fullCodeToTokens(code, options)

      expect(tokens).toEqual(fullTokens)
    },
  )
})
