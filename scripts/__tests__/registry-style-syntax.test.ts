import { readdir, readFile } from "node:fs/promises"
import { extname, join, relative } from "node:path"
import { describe, expect, it } from "vitest"

const registryRoot = "registry"

async function sourceFiles(directory = registryRoot): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true })
  const nested = await Promise.all(
    entries.map(async (entry) => {
      const path = join(directory, entry.name)
      if (entry.isDirectory()) return sourceFiles(path)
      return [".ts", ".tsx", ".css"].includes(extname(entry.name)) ? [path] : []
    }),
  )
  return nested.flat()
}

async function violations(pattern: RegExp, files?: readonly string[]): Promise<string[]> {
  const results: string[] = []
  for (const file of files ?? (await sourceFiles())) {
    const source = await readFile(file, "utf8")
    source.split("\n").forEach((line, index) => {
      pattern.lastIndex = 0
      if (pattern.test(line)) results.push(`${relative(registryRoot, file)}:${index + 1}`)
    })
  }
  return results
}

describe("registry style syntax", () => {
  it("uses theme-controlled shadows and limits overlay elevation to floating surfaces", async () => {
    expect(
      await violations(
        /(?:^|[\s"'`])!?shadow-(?!(?:none!?|2xs|xs|\(--elevation-(?:popup|modal),0_0_transparent\))(?=[\s"\x27`]))[^\s"'`]+/g,
      ),
    ).toEqual([])
    expect(await violations(/\bboxShadow\s*:\s*(?:["'](?!none["'])|[^\s"'])/g)).toEqual([])
    expect(
      await violations(
        /["']--shadow["']\s*:\s*["'](?!none["']|var\(--elevation-(?:popup|modal), 0 0 transparent\)["'])/g,
      ),
    ).toEqual([])

    const files = await sourceFiles()
    for (const [level, components] of Object.entries({
      popup: [
        "combobox",
        "context-menu",
        "dropdown-menu",
        "hover-card",
        "navigation-menu",
        "popover",
        "select",
        "toast",
      ],
      modal: ["alert-dialog", "dialog", "sheet"],
    })) {
      const uses = await violations(
        new RegExp(`shadow-\\(--elevation-${level},0_0_transparent\\)`, "g"),
        files,
      )
      expect(uses.map((location) => location.split(":")[0]).sort()).toEqual(
        components.map((name) => join("ui", `${name}.tsx`)),
      )
    }
    const themeRegistry = JSON.parse(await readFile("registry/theme/registry.json", "utf8")) as {
      items: Array<{
        name: string
        cssVars: Record<"theme" | "light" | "dark", Record<string, string>>
      }>
    }
    const theme = themeRegistry.items.find((item) => item.name === "theme")
    for (const token of ["--elevation-modal", "--elevation-popup"]) {
      expect(theme?.cssVars.light[token]).toMatch(/^0 \d+px /)
      expect(theme?.cssVars.dark[token]).toMatch(/^0 \d+px /)
      expect(theme?.cssVars.dark[token]).not.toEqual(theme?.cssVars.light[token])
    }
    const shadowValues = Object.entries(theme?.cssVars.theme ?? {})
      .filter(([name]) => name.startsWith("--shadow-"))
      .map(([, value]) => value)

    expect(shadowValues.length).toBeGreaterThan(0)
    for (const value of shadowValues) expect(value).toContain("var(--shadow-color)")
    expect(theme?.cssVars.theme["--shadow-map-float"]).toContain("var(--shadow-color)")
    expect(theme?.cssVars.light["--shadow-color"]).toBeTruthy()
    expect(theme?.cssVars.dark["--shadow-color"]).toBeTruthy()
  })

  it("uses the accent surface at 50% opacity for ordinary pointer highlights", async () => {
    expect(
      await violations(
        /(?:hover:!?bg|focus:bg|data-(?:highlighted|selected):bg)-(?:muted(?:-foreground)?|card|background|input|secondary)(?:\/\d+)?|hover:bg-\[color-mix\(in_oklch,var\(--secondary\)/g,
      ),
    ).toEqual([])
    expect(
      await violations(
        /(?:hover:!?bg|focus:bg|data-(?:highlighted|selected):bg)-selection-bg\/\d+/g,
      ),
    ).toEqual([])
    expect(
      await violations(
        /(?:hover:!?bg|focus:bg|data-(?:highlighted|selected):bg)-accent(?!\\?\/50)/g,
      ),
    ).toEqual([])
  })

  it("uses Tailwind v4 CSS-variable shorthand utilities", async () => {
    expect(await violations(/\b[\w!:-]+-\[(?:length:)?var\(--[\w-]+\)\]/g)).toEqual([])
  })

  it("uses flex gaps instead of positive space-y utilities", async () => {
    expect(await violations(/(?:^|[\s"'`])space-y-[^\s"'`]+/g)).toEqual([])
  })

  it("uses semantic palette tokens instead of raw Tailwind colors", async () => {
    expect(
      await violations(
        /\b(?:bg|border|fill|ring|stroke|text)-(?:amber|blue|emerald|gray|green|orange|purple|red|slate|stone|yellow|zinc)-\d+/g,
      ),
    ).toEqual([])
  })

  it("does not add manual dark-mode styling in composed blocks", async () => {
    const blockFiles = (await sourceFiles("registry/blocks")).filter((file) =>
      [".ts", ".tsx"].includes(extname(file)),
    )
    expect(await violations(/(?:^|[\s"'`])dark:[^\s"'`]+/g, blockFiles)).toEqual([])
  })
})
