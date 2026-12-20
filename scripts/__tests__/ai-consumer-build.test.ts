import { mkdtemp, rm } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join, resolve } from "node:path"
import { pathToFileURL } from "node:url"
import { bundledLanguages } from "shiki/langs"
import { build } from "vite"
import { expect, it } from "vitest"

it.each(["default", "parser-group"])(
  "keeps rich renderers lazy in the %s consumer build",
  async (mode) => {
    const group = { name: "markdown-parser", test: /node_modules[\\/]parse5[\\/]/ }
    const result = await build({
      configFile: false,
      logLevel: "error",
      resolve: { alias: { "@/components": resolve("registry"), "@": resolve(".") } },
      build: {
        write: false,
        rolldownOptions: {
          input: resolve("examples/vite-ai/main.tsx"),
          output: mode === "parser-group" ? { codeSplitting: { groups: [group] } } : {},
        },
      },
    })
    if (Array.isArray(result) || !("output" in result))
      throw new Error("Expected a single client build")
    const chunks = result.output.filter((file) => file.type === "chunk")
    const entry = chunks.find((chunk) => chunk.isEntry)
    if (!entry) throw new Error("Missing consumer entry")
    const initial = new Set([entry.fileName])
    for (const file of initial) {
      const chunk = chunks.find((candidate) => candidate.fileName === file)
      if (!chunk) throw new Error(`Missing static import ${file}`)
      for (const dependency of chunk.imports) initial.add(dependency)
      expect(chunk.moduleIds.join("\n")).not.toMatch(
        /\/(?:@shikijs|shiki|streamdown|@streamdown|parse5)\//,
      )
    }
    expect(chunks.some((chunk) => chunk.moduleIds.some((id) => id.includes("/streamdown/")))).toBe(
      true,
    )
    expect(
      chunks.some((chunk) => chunk.moduleIds.some((id) => id.includes("/@shikijs/langs/"))),
    ).toBe(true)
    if (mode === "parser-group")
      expect(chunks.some((chunk) => chunk.name === group.name)).toBe(true)
    const initialBytes = chunks
      .filter((chunk) => initial.has(chunk.fileName))
      .reduce((total, chunk) => total + Buffer.byteLength(chunk.code), 0)
    expect(initialBytes).toBeLessThanOrEqual(500_000)
    for (const chunk of chunks) {
      const ids = chunk.moduleIds.join("\n")
      expect(ids).not.toMatch(/\/fflate\//)
      if (/\/@shikijs\/langs\//.test(ids)) continue
      if (mode === "default" && /\/streamdown\//.test(ids)) continue
      expect(Buffer.byteLength(chunk.code), chunk.fileName).toBeLessThanOrEqual(500_000)
    }
  },
  30000,
)

it("preserves complete grammar data, including embedded languages, after the client build", async () => {
  const outDir = await mkdtemp(join(tmpdir(), "mapseek-grammars-"))
  try {
    await build({
      configFile: false,
      logLevel: "error",
      build: {
        outDir,
        lib: {
          entry: resolve("registry/ai-elements/code-block-shiki.ts"),
          formats: ["es"],
          fileName: () => "loader.mjs",
        },
      },
    })
    const built: typeof import("../../registry/ai-elements/code-block-shiki") = await import(
      pathToFileURL(join(outDir, "loader.mjs")).href
    )
    expect(Object.keys(built.bundledLanguages).sort()).toEqual(Object.keys(bundledLanguages).sort())
    for (const [lang, load] of Object.entries(bundledLanguages)) {
      const actual = await built.bundledLanguages[lang as keyof typeof bundledLanguages]()
      expect(actual.default, lang).toEqual((await load()).default)
    }
  } finally {
    await rm(outDir, { recursive: true, force: true })
  }
}, 30000)
