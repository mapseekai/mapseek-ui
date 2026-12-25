import { readFile } from "node:fs/promises"
import { expect, it } from "vitest"
import { AI_ELEMENTS, loadCatalog } from "../registry-model"

it("keeps chat and AI targets distinct and declares every local import", async () => {
  const items = await loadCatalog(process.cwd())
  const chat = ["message", "message-scroller", "attachment", "marker", "bubble", "trace"]
  for (const name of [...chat, ...AI_ELEMENTS]) {
    const item = items.find((candidate) => candidate.name === name)
    if (!item) throw new Error(`Missing ${name}`)
    const ai = name.startsWith("ai-")
    const file = item.files[0]
    const filename = ai ? name.slice(3) : name
    expect(file.target).toBe(ai ? `@components/ai-elements/${filename}.tsx` : `@ui/${name}.tsx`)
    const source = await readFile(file.path, "utf8")
    const expected = ["@mapseek/theme"]
    for (const [, prefix, dependency] of source.matchAll(
      /from "(\.\/|@\/registry\/(?:ui|lib)\/)([\w-]+)"/g,
    )) {
      expected.push(`@mapseek/${prefix === "./" ? "ai-" : ""}${dependency}`)
    }
    expect(new Set(item.registryDependencies), name).toEqual(new Set(expected))
  }
})

it("keeps rich rendering and scrolling dependencies opt-in", async () => {
  const items = await loadCatalog(process.cwd())
  for (const [pkg, owner] of [
    ["streamdown", "ai-markdown"],
    ["@streamdown/cjk", "ai-markdown"],
    ["mdast-util-to-markdown@^2.2.6", "ai-markdown"],
    ["shiki", "ai-code-block"],
    ["@shadcn/react", "message-scroller"],
    ["use-stick-to-bottom", "ai-conversation"],
  ]) {
    expect(
      items.filter((item) => item.dependencies?.includes(pkg)).map((item) => item.name),
    ).toEqual([owner])
  }
  for (const item of items) {
    if (item.name.startsWith("ai-")) continue
    expect(
      item.registryDependencies?.some((dep) => dep.startsWith("@mapseek/ai-")),
      item.name,
    ).not.toBe(true)
  }
})

it("keeps standalone AI interactions independent of heavy renderers and SDKs", async () => {
  const catalog = new Map((await loadCatalog(process.cwd())).map((item) => [item.name, item]))
  for (const root of [
    "ai-suggestion",
    "ai-question",
    "ai-confirmation",
    "ai-model-selector",
    "ai-plan",
    "ai-task",
    "ai-queue",
    "ai-artifact",
    "ai-inline-citation",
  ]) {
    const visited = new Set<string>()
    function visit(name: string) {
      if (visited.has(name)) return
      visited.add(name)
      const item = catalog.get(name)
      if (!item) throw new Error(`Missing ${name} required by ${root}`)
      if (name.startsWith("ai-")) expect([root, "ai-shimmer"], root).toContain(name)
      for (const pkg of item.dependencies ?? []) {
        expect(pkg, `${root} via ${name}`).not.toMatch(
          /^(?:@(?:ai-sdk|xyflow|streamdown|codemirror|shikijs)\/|(?:ai|shiki|streamdown|motion|lucide-react|codemirror)(?:@|$))/,
        )
      }
      for (const dep of item.registryDependencies ?? []) {
        if (dep.startsWith("@mapseek/")) visit(dep.slice("@mapseek/".length))
      }
    }
    visit(root)
  }
})

it("keeps cmdk slots out of shadcn's Base UI asChild-to-render rewrite", async () => {
  const source = await readFile("registry/ai-elements/model-selector.tsx", "utf8")
  expect(source).not.toMatch(/<Command(?:Input|List)\b[^>]*\basChild\b/)
})
