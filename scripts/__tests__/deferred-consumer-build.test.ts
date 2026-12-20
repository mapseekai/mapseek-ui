import { resolve } from "node:path"
import { build } from "vite"
import { expect, it } from "vitest"
import {
  showcaseExtras,
  showcaseSources,
} from "../../packages/docs/src/components/ShowcaseDemo/source-catalog.generated"

async function buildExample(name: string) {
  const entry = resolve("fixtures/vite-react-template/src/demo.tsx")
  const result = await build({
    configFile: false,
    logLevel: "error",
    plugins: [
      {
        name: "copied-example",
        resolveId: (id) => (id === entry ? entry : null),
        load: (id) => {
          if (id !== entry) return null
          const source = showcaseSources[name]
          const demo = source.match(/export function (\w+Demo)\b/)?.[1]
          if (!demo) throw new Error(`Missing demo for ${name}`)
          return `${source}\nimport {createRoot} from "react-dom/client"\ncreateRoot(document.getElementById("root")!).render(<${demo} />)`
        },
      },
    ],
    resolve: {
      alias: {
        "@/components": resolve("registry"),
        "@/lib/mapseek-labels": resolve("registry/lib/labels.ts"),
        "@/lib": resolve("registry/lib"),
        "@": resolve("."),
      },
    },
    build: {
      write: false,
      rolldownOptions: { input: entry },
    },
  })
  if (Array.isArray(result) || !("output" in result)) throw new Error("Expected a client build")
  return result.output.filter((file) => file.type === "chunk")
}

it.each([
  ["add-field-form", "/react-day-picker/", ""],
  ["attr-inspector", "/react-day-picker/", ""],
  ["layer-style-editor", "/@codemirror/view/", "@mapseek/json-editor"],
  ["raster-style-panel", "/raster-style-panel/CustomColormapEditor", "@mapseek/custom-colormap"],
])(
  "defers unused controls in the copied %s demo",
  async (name, deferred, extra) => {
    if (extra) expect(showcaseExtras[name]).toContain(extra)
    const files = await buildExample(name)
    const initial = new Set(files.filter((file) => file.isEntry).map((file) => file.fileName))
    expect(initial.size).toBe(1)
    for (const fileName of initial) {
      const file = files.find((candidate) => candidate.fileName === fileName)
      if (!file) throw new Error(`Missing static import ${fileName}`)
      for (const dependency of file.imports) initial.add(dependency)
    }
    const owners = files.filter((file) => file.moduleIds.some((id) => id.includes(deferred)))
    expect(owners.length).toBeGreaterThan(0)
    for (const file of owners) expect(initial.has(file.fileName), deferred).toBe(false)
  },
  30000,
)
