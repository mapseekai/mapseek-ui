import { readFile, writeFile } from "node:fs/promises"
import { dirname, join, resolve } from "node:path"
import ts from "typescript"
import { loadCatalog } from "./registry-model"

const repoRoot = resolve(import.meta.dirname, "..")
const showcaseDir = join(repoRoot, "packages/docs/src/showcases")
const outputPath = join(
  repoRoot,
  "packages/docs/src/components/ShowcaseDemo/source-catalog.generated.ts",
)

async function catalogSources(): Promise<readonly [string, string][]> {
  const pairs: [string, string][] = []
  for (const catalogFile of ["primitive-catalog.ts", "block-catalog.ts"]) {
    const text = await readFile(join(showcaseDir, catalogFile), "utf8")
    const pattern = /"([a-z0-9-]+)"(?:\s*,\s*"[^"]*")*\s*,\s*\(\)\s*=>\s*import\("\.\/([^"]+)"\)/g
    for (const match of text.matchAll(pattern)) pairs.push([match[1], match[2]])
  }
  return pairs
}

// Copyable examples use the standard shadcn installation aliases. Local
// Showcase helpers are included so consumers do not need our demo directory.
async function exampleSource(entryPath: string): Promise<string> {
  const visited = new Set<string>()
  const imports = new Set<string>()
  const declarations: string[] = []

  async function visit(filePath: string): Promise<void> {
    if (visited.has(filePath)) return
    visited.add(filePath)
    const source = await readFile(filePath, "utf8")
    const file = ts.createSourceFile(filePath, source, ts.ScriptTarget.Latest, true)

    // These are the two public locale types used by examples. Other exports
    // in types.ts belong to the Showcase catalog, not a consumer's component.
    if (filePath === join(showcaseDir, "types.ts")) {
      for (const statement of file.statements) {
        if (
          ts.isTypeAliasDeclaration(statement) &&
          ["DemoLocale", "LocalizedDemoProps"].includes(statement.name.text)
        ) {
          declarations.push(statement.getText(file))
        }
      }
      return
    }

    const body: string[] = []
    for (const statement of file.statements) {
      if (!ts.isImportDeclaration(statement) || !ts.isStringLiteral(statement.moduleSpecifier)) {
        body.push(statement.getFullText(file).trim())
        continue
      }

      const moduleName = statement.moduleSpecifier.text
      if (moduleName.startsWith(".")) {
        const dependency = resolve(dirname(filePath), moduleName)
        await visit(
          ts.sys.fileExists(`${dependency}.ts`) ? `${dependency}.ts` : `${dependency}.tsx`,
        )
        continue
      }

      const installedName = moduleName
        .replace(/^@(?:registry|\/registry)\/ai-elements\//, "@/components/ai-elements/")
        .replace(/^@(?:registry|\/registry)\/ui\//, "@/components/ui/")
        .replace(/^@(?:registry|\/registry)\/blocks\//, "@/components/blocks/")
        .replace(/^@(?:registry|\/registry)\/lib\//, "@/lib/")
      imports.add(statement.getText(file).replace(moduleName, installedName))
    }
    declarations.push(body.join("\n\n"))
  }

  await visit(entryPath)
  return `"use client"\n\n${[...imports].join("\n")}\n\n${declarations.join("\n\n")}\n`
}

const catalog = await loadCatalog(repoRoot)
const items = new Map(catalog.map((item) => [`@mapseek/${item.name}`, item]))
const owners = new Map<string, string>()
for (const [name, item] of items) {
  for (const { target } of item.files) {
    if (!target) continue
    const path = target
      .replace(/^@ui\//, "@/components/ui/")
      .replace(/^@components\//, "@/components/")
      .replace(/^@lib\//, "@/lib/")
      .replace(/(?:\/index)?\.tsx?$/, "")
    owners.set(path, name)
  }
}

function installedDependencies(names: string[]) {
  const installed = new Set(["react", "react-dom", ...names])
  for (const dependency of installed) {
    const item = items.get(dependency)
    for (const dep of item?.registryDependencies ?? []) installed.add(dep)
    for (const dep of item?.dependencies ?? []) installed.add(dep)
  }
  return installed
}

function exampleDependencies(name: string, source: string) {
  const installed = installedDependencies([`@mapseek/${name}`])
  const extra = new Set<string>()
  for (const { fileName } of ts.preProcessFile(source).importedFiles) {
    const dep = fileName.startsWith("@/")
      ? owners.get(fileName)
      : fileName
          .split("/")
          .slice(0, fileName.startsWith("@") ? 2 : 1)
          .join("/")
    if (!dep) throw new Error(`Unknown example import in ${name}: ${fileName}`)
    if (!installed.has(dep)) extra.add(dep)
  }
  const included = installedDependencies([...extra].filter((dep) => items.has(dep)))
  return [...extra].filter((dep) => items.has(dep) || !included.has(dep)).sort()
}

const pairs = await catalogSources()
const entries: [string, string][] = []
const missing: string[] = []

for (const [name, moduleName] of pairs) {
  const file = `${moduleName}.tsx`
  let raw: string
  try {
    raw = await exampleSource(join(showcaseDir, file))
  } catch {
    missing.push(name)
    continue
  }
  entries.push([name, raw])
}

if (missing.length > 0) {
  throw new Error(`Missing showcase sources for registry items: ${missing.join(", ")}`)
}

entries.sort(([a], [b]) => a.localeCompare(b))

const body = entries
  .map(([name, raw]) => `  ${JSON.stringify(name)}: ${JSON.stringify(raw)},`)
  .join("\n")
const extras = Object.fromEntries(
  entries
    .map(([name, source]) => [name, exampleDependencies(name, source)] as const)
    .filter(([, deps]) => deps.length > 0),
)
const module = `/* biome-ignore-all format: generated showcase source catalog */
// Generated by scripts/generate-showcase-sources.ts — do not edit.
export const showcaseSources: Record<string, string> = {
${body}
}
export const showcaseExtras: Record<string, string[]> = ${JSON.stringify(extras)}
`

await writeFile(outputPath, module)
console.log(`Wrote ${entries.length} showcase sources -> ${outputPath}`)
