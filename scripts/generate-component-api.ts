import { existsSync } from "node:fs"
import { mkdir, readFile, writeFile } from "node:fs/promises"
import { dirname, join, resolve } from "node:path"
import ts from "typescript"
import { COMMON_PROP_DESCRIPTIONS, SCOPED_PROP_DESCRIPTIONS } from "./api-descriptions"

type RegistryFileEntry = {
  readonly path: string
  readonly type?: string
}

type RegistryManifestItem = {
  readonly name: string
  readonly type: string
  readonly files?: readonly RegistryFileEntry[]
}

type RegistryManifest = {
  readonly items: readonly RegistryManifestItem[]
}

type ApiPropRecord = {
  readonly name: string
  readonly type: string
  readonly enumValues?: readonly string[]
  readonly required: boolean
  readonly defaultValue?: string
  readonly descriptionZh: string
  readonly descriptionEn: string
}

type ComponentApiRecord = {
  readonly name: string
  readonly props: readonly ApiPropRecord[]
}

const repoRoot = resolve(import.meta.dirname, "..")
const outputPath = join(
  repoRoot,
  "packages/docs/src/components/ComponentApi/api-catalog.generated.ts",
)

const TAIL_PROPS = new Set(["render", "className", "style"])
const VARIANT_PROPS = new Set(["variant", "size", "controlSize", "color", "tone", "density"])
const IGNORED_BASE_PROPS = new Set(["ref", "key"])
const IGNORED_DOM_PROPS = new Set([
  "dangerouslySetInnerHTML",
  "suppressContentEditableWarning",
  "suppressHydrationWarning",
])
const NATIVE_DOM_EVENT_PROPS = new Set([
  "onAbort",
  "onAnimationEnd",
  "onAnimationIteration",
  "onAnimationStart",
  "onAuxClick",
  "onBeforeInput",
  "onBlur",
  "onCanPlay",
  "onCanPlayThrough",
  "onChange",
  "onClick",
  "onCompositionEnd",
  "onCompositionStart",
  "onCompositionUpdate",
  "onContextMenu",
  "onCopy",
  "onCut",
  "onDoubleClick",
  "onDrag",
  "onDragEnd",
  "onDragEnter",
  "onDragExit",
  "onDragLeave",
  "onDragOver",
  "onDragStart",
  "onDrop",
  "onDurationChange",
  "onEmptied",
  "onEncrypted",
  "onEnded",
  "onError",
  "onFocus",
  "onGotPointerCapture",
  "onInput",
  "onInvalid",
  "onKeyDown",
  "onKeyPress",
  "onKeyUp",
  "onLoad",
  "onLoadedData",
  "onLoadedMetadata",
  "onLoadStart",
  "onLostPointerCapture",
  "onMouseDown",
  "onMouseEnter",
  "onMouseLeave",
  "onMouseMove",
  "onMouseOut",
  "onMouseOver",
  "onMouseUp",
  "onPaste",
  "onPause",
  "onPlay",
  "onPlaying",
  "onPointerCancel",
  "onPointerDown",
  "onPointerEnter",
  "onPointerLeave",
  "onPointerMove",
  "onPointerOut",
  "onPointerOver",
  "onPointerUp",
  "onProgress",
  "onRateChange",
  "onReset",
  "onScroll",
  "onSeeked",
  "onSeeking",
  "onSelect",
  "onStalled",
  "onSubmit",
  "onSuspend",
  "onTimeUpdate",
  "onTouchCancel",
  "onTouchEnd",
  "onTouchMove",
  "onTouchStart",
  "onTransitionEnd",
  "onVolumeChange",
  "onWaiting",
  "onWheel",
])

function simplifyTypeString(raw: string): string {
  let text = raw.trim().replace(/\s+/gu, " ")
  text = text.replace(/\s*\|\s*undefined\b/gu, "")
  text = text.replace(/\s*\|\s*null\b/gu, "")
  if (text.includes("ReactElement<") && text.includes("ComponentRenderFn<")) {
    return "ReactElement | RenderFn"
  }
  text = text.replace(
    /string\s*\|\s*\(\(state:[^)]+\)\s*=>\s*string(?:\s*\|\s*undefined)?\)/gu,
    "string | ((state) => string)",
  )
  text = text.replace(
    /CSSProperties\s*\|\s*\(\(state:[^)]+\)\s*=>\s*CSSProperties(?:\s*\|\s*undefined)?\)/gu,
    "CSSProperties | ((state) => CSSProperties)",
  )
  text = text.replace(/ReactNode/gu, "ReactNode")
  if (text.length > 96) {
    return `${text.slice(0, 93)}...`
  }
  return text
}

function extractEnumValues(type: ts.Type, checker: ts.TypeChecker): string[] | undefined {
  if (!type.isUnion()) return undefined
  const nonNullish = type.types.filter(
    (member) => (member.flags & (ts.TypeFlags.Undefined | ts.TypeFlags.Null)) === 0,
  )
  if (nonNullish.length < 2 || nonNullish.length > 28) return undefined
  const values: string[] = []
  for (const member of nonNullish) {
    if (member.isStringLiteral()) {
      values.push(`"${member.value}"`)
    } else if (member.isNumberLiteral()) {
      values.push(String(member.value))
    } else if ((member.flags & ts.TypeFlags.BooleanLiteral) !== 0) {
      values.push(checker.typeToString(member))
    } else {
      return undefined
    }
  }
  return values
}

function buildDescription(
  itemName: string,
  componentName: string,
  propName: string,
  jsDoc: string,
): readonly [string, string] {
  const scoped =
    SCOPED_PROP_DESCRIPTIONS[`${itemName}.${componentName}.${propName}`] ??
    SCOPED_PROP_DESCRIPTIONS[`${itemName}.${propName}`]
  if (scoped) {
    return scoped
  }

  const common = COMMON_PROP_DESCRIPTIONS[propName]
  if (common) {
    return common
  }

  const cleanedEn = jsDoc
    .split(/\r?\n\r?\n/u)[0]
    ?.replace(/\s+/gu, " ")
    .replace(/`([^`]+)`/gu, "$1")
    .trim()
  throw new Error(
    `Missing bilingual API description for ${itemName}.${componentName}.${propName} (JSDoc: ${cleanedEn || "none"})`,
  )
}

function extractCvaDefaults(sourceFile: ts.SourceFile): Map<string, string> {
  const defaults = new Map<string, string>()
  const visit = (node: ts.Node) => {
    if (
      ts.isPropertyAssignment(node) &&
      ts.isIdentifier(node.name) &&
      node.name.text === "defaultVariants" &&
      ts.isObjectLiteralExpression(node.initializer)
    ) {
      for (const prop of node.initializer.properties) {
        if (ts.isPropertyAssignment(prop) && ts.isIdentifier(prop.name)) {
          defaults.set(prop.name.text, prop.initializer.getText(sourceFile).trim())
        }
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(sourceFile)
  return defaults
}

function extractDestructuredDefaults(
  symbol: ts.Symbol,
  checker: ts.TypeChecker,
): Map<string, string> {
  const defaults = new Map<string, string>()
  const decl = symbol.getDeclarations()?.[0]
  if (!decl) return defaults
  let fn: ts.FunctionLikeDeclaration | undefined
  if (ts.isFunctionDeclaration(decl) || ts.isFunctionExpression(decl) || ts.isArrowFunction(decl)) {
    fn = decl
  } else if (
    ts.isVariableDeclaration(decl) &&
    decl.initializer &&
    (ts.isArrowFunction(decl.initializer) || ts.isFunctionExpression(decl.initializer))
  ) {
    fn = decl.initializer
  }
  if (!fn && ts.isExportSpecifier(decl)) {
    const aliased = checker.getAliasedSymbol(symbol)
    if (aliased && aliased !== symbol) return extractDestructuredDefaults(aliased, checker)
  }
  const firstParam = fn?.parameters[0]
  if (!firstParam || !ts.isObjectBindingPattern(firstParam.name)) return defaults
  const sf = firstParam.getSourceFile()
  for (const element of firstParam.name.elements) {
    if (!element.initializer) continue
    const propName =
      element.propertyName && ts.isIdentifier(element.propertyName)
        ? element.propertyName.text
        : ts.isIdentifier(element.name)
          ? element.name.text
          : undefined
    if (propName) {
      const valueText = element.initializer.getText(sf).trim()
      if (valueText.length <= 32) defaults.set(propName, valueText)
    }
  }
  return defaults
}

function pickEntryFile(baseDir: string, item: RegistryManifestItem): string | undefined {
  const tsxFiles = (item.files ?? [])
    .map((f) => f.path)
    .filter((p) => p.endsWith(".tsx") || p.endsWith(".ts"))
    .filter((p) => !p.includes(".test."))
  if (tsxFiles.length === 0) return undefined

  const resolveFile = (rel: string) => join(repoRoot, baseDir, rel)

  const indexFile = tsxFiles.find((p) => /(?:^|\/)index\.tsx?$/u.test(p))
  if (indexFile && existsSync(resolveFile(indexFile))) return resolveFile(indexFile)

  const normalized = item.name.replace(/-/gu, "").toLowerCase()
  const exact = tsxFiles.find((p) => {
    const base =
      p
        .split("/")
        .pop()
        ?.replace(/\.tsx?$/u, "")
        .replace(/-/gu, "")
        .toLowerCase() ?? ""
    return base === normalized
  })
  if (exact && existsSync(resolveFile(exact))) return resolveFile(exact)

  const first = tsxFiles.find((p) => p.endsWith(".tsx") && existsSync(resolveFile(p)))
  return first ? resolveFile(first) : undefined
}

function propSortRank(prop: ApiPropRecord): number {
  if (TAIL_PROPS.has(prop.name)) return 5
  if (prop.required) return 0
  if (VARIANT_PROPS.has(prop.name)) return 1
  if (/^on[A-Z]/u.test(prop.name)) return 3
  return 2
}

async function main() {
  const manifestSources = [
    ["registry/ui", "registry/ui/registry.json"],
    ["registry/ai-elements", "registry/ai-elements/registry.json"],
    ["registry/blocks", "registry/blocks/registry.json"],
  ] as const

  const items: { readonly baseDir: string; readonly item: RegistryManifestItem }[] = []
  for (const [baseDir, rel] of manifestSources) {
    const manifest = JSON.parse(await readFile(join(repoRoot, rel), "utf8")) as RegistryManifest
    for (const item of manifest.items) {
      if (item.type !== "registry:theme") items.push({ baseDir, item })
    }
  }

  const configPath = ts.findConfigFile(repoRoot, ts.sys.fileExists, "tsconfig.json")
  if (!configPath) throw new Error("Missing tsconfig.json")
  const configFile = ts.readConfigFile(configPath, ts.sys.readFile)
  const parsed = ts.parseJsonConfigFileContent(configFile.config, ts.sys, repoRoot)
  const program = ts.createProgram(parsed.fileNames, parsed.options)
  const checker = program.getTypeChecker()

  const catalog: Record<string, ComponentApiRecord[]> = {}
  let totalComponents = 0
  let totalProps = 0

  for (const { baseDir, item } of items) {
    const entryPath = pickEntryFile(baseDir, item)
    if (!entryPath) continue
    const sf = program.getSourceFile(entryPath)
    if (!sf) continue
    const moduleSymbol = checker.getSymbolAtLocation(sf)
    if (!moduleSymbol) continue

    const cvaDefaults = extractCvaDefaults(sf)
    const exportedComponents: ComponentApiRecord[] = []

    for (const exp of checker.getExportsOfModule(moduleSymbol)) {
      const exportName = exp.getName()
      if (!/^[A-Z]/u.test(exportName)) continue
      const targetSymbol =
        (exp.flags & ts.SymbolFlags.Alias) !== 0 ? checker.getAliasedSymbol(exp) : exp
      const expType = checker.getTypeOfSymbolAtLocation(targetSymbol, sf)
      const sigs = expType.getCallSignatures()
      if (sigs.length === 0) continue

      const retType = checker.getReturnTypeOfSignature(sigs[0])
      const retStr = checker.typeToString(retType)
      if (!/(?:Element|ReactNode|JSX|null)/u.test(retStr)) continue

      const param = sigs[0].getParameters()[0]
      const paramDefaults = extractDestructuredDefaults(targetSymbol, checker)
      const props: ApiPropRecord[] = []

      if (param) {
        const paramType = checker.getTypeOfSymbolAtLocation(param, sf)
        const baseCandidates = paramType.isIntersection() ? paramType.types : [paramType]
        const seen = new Set<string>()
        for (const prop of paramType.getProperties()) {
          const propName = prop.getName()
          if (
            IGNORED_BASE_PROPS.has(propName) ||
            IGNORED_DOM_PROPS.has(propName) ||
            /^on[A-Z].*Capture$/u.test(propName) ||
            seen.has(propName)
          ) {
            continue
          }
          const decls = prop.getDeclarations() ?? []
          const isNativeReactProp = decls.some((d) => {
            const fn = d.getSourceFile().fileName
            return (
              fn.includes("node_modules/@types/react") || fn.includes("node_modules/typescript/lib")
            )
          })
          if (isNativeReactProp) continue

          const isExternalDomEvent =
            NATIVE_DOM_EVENT_PROPS.has(propName) &&
            decls.length > 0 &&
            decls.every((d) => d.getSourceFile().fileName.includes("node_modules/"))
          if (isExternalDomEvent) continue

          seen.add(propName)
          const propType = checker.getTypeOfSymbolAtLocation(prop, sf)
          const optional = (prop.flags & ts.SymbolFlags.Optional) !== 0
          const jsDoc = ts.displayPartsToString(prop.getDocumentationComment(checker)).trim()
          const enumValues = extractEnumValues(propType, checker)
          const rawType = checker.typeToString(propType, undefined, ts.TypeFormatFlags.NoTruncation)
          const defaultValue =
            paramDefaults.get(propName) ??
            (exportedComponents.length === 0 && baseCandidates.length > 0
              ? cvaDefaults.get(propName)
              : undefined)
          const [descriptionZh, descriptionEn] = buildDescription(
            item.name,
            exportName,
            propName,
            jsDoc,
          )

          props.push({
            name: propName,
            type: simplifyTypeString(rawType),
            ...(enumValues ? { enumValues } : {}),
            required: !optional,
            ...(defaultValue ? { defaultValue } : {}),
            descriptionZh,
            descriptionEn,
          })
        }
      }

      props.sort((a, b) => {
        const rankDiff = propSortRank(a) - propSortRank(b)
        return rankDiff !== 0 ? rankDiff : a.name.localeCompare(b.name, "en")
      })

      exportedComponents.push({ name: exportName, props })
      totalComponents += 1
      totalProps += props.length
    }

    if (exportedComponents.length > 0) {
      catalog[item.name] = exportedComponents
    }
  }

  const orderedEntries = Object.entries(catalog).sort(([a], [b]) => a.localeCompare(b, "en"))
  const source = `/* biome-ignore-all format: generated component API catalog */
// Generated by scripts/generate-component-api.ts — do not edit.

export type ApiPropEntry = {
  readonly name: string
  readonly type: string
  readonly enumValues?: readonly string[]
  readonly required: boolean
  readonly defaultValue?: string
  readonly descriptionZh: string
  readonly descriptionEn: string
}

export type ComponentApiEntry = {
  readonly name: string
  readonly props: readonly ApiPropEntry[]
}

export const componentApiCatalog: Readonly<Record<string, readonly ComponentApiEntry[]>> = ${JSON.stringify(Object.fromEntries(orderedEntries), null, 2)}
`

  await mkdir(dirname(outputPath), { recursive: true })
  await writeFile(outputPath, source, "utf8")
  console.log(
    `Wrote API catalog for ${orderedEntries.length}/${items.length} items (${totalComponents} components, ${totalProps} props) -> ${outputPath}`,
  )
}

await main()
