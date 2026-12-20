import { spawn } from "node:child_process"
import { access, appendFile, cp, mkdtemp, readFile, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { basename, join } from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"
import {
  showcaseExtras,
  showcaseSources,
} from "../packages/docs/src/components/ShowcaseDemo/source-catalog.generated"
import { SHADCN_PACKAGE } from "../shared/shadcn"
import { dlxCommand, pnpmCommand } from "./pnpm-command"
import { AI_ELEMENTS, BASE_COMPONENTS, BLOCKS, loadCatalog } from "./registry-model"
import { withRegistryServer } from "./registry-server"

const repoRoot = fileURLToPath(new URL("..", import.meta.url))

async function run(cwd: string, command: string[]): Promise<void> {
  const [executable, ...args] = command
  if (!executable) throw new Error("Missing command executable")
  const child = spawn(executable, args, {
    cwd,
    stdio: "inherit",
    shell: process.platform === "win32",
  })
  const exitCode = await new Promise<number | null>((resolve, reject) => {
    child.once("error", reject)
    child.once("exit", resolve)
  })
  if (exitCode !== 0) throw new Error(`${command.join(" ")} failed`)
}

async function exists(path: string): Promise<boolean> {
  try {
    await access(path)
    return true
  } catch {
    return false
  }
}

async function requiresUtils(name: string): Promise<boolean> {
  const items = await loadCatalog(repoRoot)
  const byName = new Map(items.map((item) => [item.name, item]))
  const visit = (itemName: string, seen = new Set<string>()): boolean => {
    if (seen.has(itemName)) return false
    seen.add(itemName)
    const dependencies = byName.get(itemName)?.registryDependencies ?? []
    return (
      dependencies.includes("@mapseek/utils") ||
      dependencies.some((dependency) => visit(dependency.slice("@mapseek/".length), seen))
    )
  }
  return visit(name)
}

export async function assertInstalledItemDestination(fixture: string, name: string): Promise<void> {
  if (await exists(join(fixture, "@"))) throw new Error(`top-level @ directory created for ${name}`)

  const item = (await loadCatalog(repoRoot)).find((candidate) => candidate.name === name)
  const hasDirectoryIndex = item?.files.some((file) => file.target === `@ui/${name}/index.ts`)
  const expectedSources =
    item?.type === "registry:component"
      ? item.files.map((file) =>
          join(fixture, "src", "components", "ai-elements", basename(file.path)),
        )
      : item?.type === "registry:block"
        ? [join(fixture, "src", "components", "blocks", name, "index.ts")]
        : [
            hasDirectoryIndex
              ? join(fixture, "src", "components", "ui", name, "index.ts")
              : join(fixture, "src", "components", "ui", `${name}.tsx`),
          ]
  if (await requiresUtils(name)) {
    expectedSources.push(
      join(fixture, "src", "lib", "utils.ts"),
      join(fixture, "src", "lib", "mapseek-ui-notices.md"),
    )
  }
  for (const source of expectedSources) {
    if (!(await exists(source))) throw new Error(`installed ${name} source outside src: ${source}`)
  }
}

async function mountExample(fixture: string, name: string) {
  const source = showcaseSources[name]
  const demos = [...source.matchAll(/export (?:function|const) (\w+Demo)\b/g)].map(
    (match) => match[1],
  )
  if (!demos.length) throw new Error(`No exported demo for ${name}`)
  await writeFile(join(fixture, "src/demo.tsx"), source)
  await writeFile(
    join(fixture, "src/main.tsx"),
    `import { createRoot } from "react-dom/client"
import { ${demos.join(", ")} } from "./demo"
import "./app.css"
createRoot(document.getElementById("root")!).render(<>${demos.map((demo) => `<${demo} />`).join("")}</>)
`,
  )
  if (name === "ai-markdown") {
    const css = await readFile(join(repoRoot, "examples/vite-ai/app.css"), "utf8")
    const sources = css.match(/^@source .+$/gm)
    if (!sources) throw new Error("Missing Markdown Tailwind sources")
    await appendFile(join(fixture, "src/app.css"), `\n${sources.join("\n")}\n`)
  }
}

export async function copyConsumerTemplate(template: string, fixture: string) {
  for (const path of [
    "components.json",
    "index.html",
    "package.json",
    "src/app.css",
    "src/main.tsx",
    "tsconfig.app.json",
    "tsconfig.json",
    "vite.config.ts",
  ]) {
    await cp(join(template, path), join(fixture, path))
  }
}

export async function verifyItems(names: readonly string[], examples = false): Promise<void> {
  const targets =
    examples && names.length === 0 ? [...BASE_COMPONENTS, ...AI_ELEMENTS, ...BLOCKS] : names
  await withRegistryServer(async () => {
    for (const name of targets) {
      if (examples && !Object.hasOwn(showcaseSources, name))
        throw new Error(`Unknown example: ${name}`)
      const extras = examples ? (showcaseExtras[name] ?? []) : []
      const packages = extras.filter((dep) => !dep.startsWith("@mapseek/"))
      const registry = extras.filter((dep) => dep.startsWith("@mapseek/"))
      const fixture = await mkdtemp(join(tmpdir(), "mapseek-verify-item-"))
      try {
        await copyConsumerTemplate(join(repoRoot, "fixtures/vite-react-template"), fixture)
        const componentsPath = join(fixture, "components.json")
        await writeFile(
          componentsPath,
          (await readFile(componentsPath, "utf8")).replace(
            "__REGISTRY_ENDPOINT__",
            "http://127.0.0.1:4174/r/{name}.json",
          ),
        )
        console.log(`Verifying ${name} in ${fixture}`)
        await run(
          fixture,
          packages.length ? pnpmCommand("add", ...packages) : pnpmCommand("install"),
        )
        await run(
          fixture,
          dlxCommand(SHADCN_PACKAGE, "add", `@mapseek/${name}`, ...registry, "--yes"),
        )
        await assertInstalledItemDestination(fixture, name)
        if (examples) await mountExample(fixture, name)
        await run(fixture, pnpmCommand("run", "typecheck"))
        await run(fixture, pnpmCommand("run", "build"))
      } finally {
        await rm(fixture, { recursive: true, force: true })
      }
    }
  })
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const examples = process.argv[2] === "--examples"
  await verifyItems(process.argv.slice(examples ? 3 : 2), examples)
}
