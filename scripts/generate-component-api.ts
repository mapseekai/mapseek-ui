import { existsSync } from "node:fs"
import { mkdir, readFile, writeFile } from "node:fs/promises"
import { dirname, join, resolve } from "node:path"
import ts from "typescript"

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

const COMMON_DESCRIPTIONS: Readonly<Record<string, readonly [string, string]>> = {
  variant: ["视觉样式变体", "Visual style variant"],
  size: ["组件尺寸", "Component size"],
  controlSize: ["控件高度尺寸", "Control height size"],
  color: ["语义颜色", "Semantic color"],
  tone: ["语义色调或语调", "Semantic tone"],
  selected: ["是否为选中态", "Whether the element is selected"],
  reveal: ["仅在悬停或聚焦时显示", "Reveal only on hover or focus"],
  motion: ["动效模式开关", "Motion behavior mode"],
  disabled: ["是否禁用交互", "Whether interaction is disabled"],
  loading: ["是否处于加载状态", "Whether the component is in a loading state"],
  readOnly: ["是否为只读状态", "Whether the control is read-only"],
  checked: ["受控选中状态", "Controlled checked state"],
  defaultChecked: ["默认选中状态（非受控）", "Default checked state (uncontrolled)"],
  onCheckedChange: ["选中状态变化时回调", "Callback fired when checked state changes"],
  value: ["受控当前值", "Controlled value"],
  defaultValue: ["默认值（非受控）", "Default value (uncontrolled)"],
  onValueChange: ["值变化时回调", "Callback fired when the value changes"],
  open: ["受控展开/打开状态", "Controlled open state"],
  defaultOpen: ["默认展开/打开状态（非受控）", "Default open state (uncontrolled)"],
  onOpenChange: ["展开/打开状态变化时回调", "Callback fired when open state changes"],
  orientation: ["排列方向（水平或垂直）", "Layout orientation"],
  density: ["内容密度", "Content density"],
  side: ["浮层弹出方位", "Preferred placement side"],
  align: ["浮层对齐方式", "Alignment relative to anchor"],
  sideOffset: ["浮层与锚点的间距（px）", "Distance from the anchor (px)"],
  alignOffset: ["对齐方向偏移量（px）", "Offset along the alignment axis (px)"],
  placeholder: ["占位提示文本", "Placeholder text"],
  label: ["可访问名称或标签文本", "Accessible label text"],
  labels: ["可注入的界面文案映射", "Injectable localized UI labels"],
  title: ["标题内容", "Title content"],
  description: ["描述说明文本", "Description text"],
  icon: ["图标节点", "Icon element"],
  leadingIcon: ["是否包含前置图标（预留左内边距）", "Whether a leading icon is rendered"],
  numeric: ["启用等宽数字排版（tabular-nums）", "Use tabular monospace numerals"],
  truncate: ["单行省略截断", "Truncate overflowing text with ellipsis"],
  asChild: ["将行为合并到子元素", "Merge behavior onto child element"],
  render: ["自定义渲染宿主元素或组件", "Custom element or render function override"],
  className: ["附加 CSS 类名", "Additional CSS class name"],
  style: ["内联样式对象", "Inline style object"],
  min: ["最小值", "Minimum value"],
  max: ["最大值", "Maximum value"],
  step: ["步进值", "Increment step"],
  spacing: ["子项间距档位", "Spacing between items"],
  width: ["宽度模式", "Width sizing mode"],
  height: ["高度设置", "Height value"],
  content: ["待展示或复制的内容", "Content to display or copy"],
  copiedLabel: ["复制完成提示文案", "Label shown after copying"],
  duration: ["状态持续时间（ms）", "Duration in milliseconds"],
  textSize: ["文字按钮尺寸", "Text button size"],
  iconSize: ["图标按钮尺寸", "Icon button size"],
  layers: ["图层数据列表", "List of layer items"],
  selectedId: ["当前选中项 ID", "Currently selected item ID"],
  query: ["受控搜索关键词", "Controlled search query"],
  visibleOnly: ["仅显示可见项开关", "Show visible items only"],
  collapsed: ["是否折叠面板", "Whether the panel is collapsed"],
  collapsedGroups: ["处于折叠状态的分组集合", "Set of collapsed group IDs"],
  onSelect: ["选中项时回调", "Callback fired when an item is selected"],
  onChange: ["值变更时回调", "Callback fired when value changes"],
  onClose: ["关闭时回调", "Callback fired on close"],
  onClick: ["点击时回调", "Callback fired on click"],
  onQueryChange: ["搜索关键词变化时回调", "Callback fired when search query changes"],
  onVisibleOnlyChange: ["仅看可见筛选变化时回调", "Callback fired when visibility filter changes"],
  onToggleGroup: ["切换分组折叠态时回调", "Callback fired when toggling a group"],
  onToggleVisibility: ["切换图层可见性时回调", "Callback fired when toggling visibility"],
  keepMounted: ["隐藏时保持 DOM 挂载", "Keep DOM mounted while hidden"],
  loopFocus: ["方向键焦点循环", "Loop keyboard focus at boundaries"],
  activateOnFocus: ["方向键聚焦时自动激活", "Activate item automatically on focus"],
  nativeButton: ["是否渲染为原生 button 语义", "Whether rendered as a native button"],
  focusableWhenDisabled: ["禁用态是否保留焦点能力", "Keep focusable when disabled"],
  showLineNumbers: ["是否显示代码行号", "Whether to show line numbers"],
  language: ["代码语言标识", "Code language identifier"],
  code: ["代码文本内容", "Source code string"],
  tooltip: ["是否自动包裹文字提示", "Wrap trigger in a tooltip"],
  inset: ["左侧缩进对齐图标列", "Indent content to align with icon column"],
  containerClassName: ["外层容器附加类名", "Additional class name for outer container"],
  trackClassName: ["轨道附加类名", "Additional class name for track"],
  indicatorClassName: ["指示器附加类名", "Additional class name for indicator"],
}

const TAIL_PROPS = new Set(["render", "className", "style"])
const VARIANT_PROPS = new Set(["variant", "size", "controlSize", "color", "tone", "density"])
const IGNORED_BASE_PROPS = new Set(["ref", "key"])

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

function humanizePropName(name: string): string {
  return name
    .replace(/([A-Z])/gu, " $1")
    .trim()
    .toLowerCase()
}

function buildDescription(name: string, jsDoc: string): readonly [string, string] {
  const known = COMMON_DESCRIPTIONS[name]
  const firstSentence = jsDoc
    .split(/\r?\n\r?\n/u)[0]
    ?.replace(/\s+/gu, " ")
    .replace(/`([^`]+)`/gu, "$1")
    .trim()
  const clippedEn =
    firstSentence && firstSentence.length > 120
      ? `${firstSentence.slice(0, 117)}...`
      : firstSentence

  if (known) {
    return [known[0], clippedEn || known[1]]
  }
  if (/^on[A-Z]/u.test(name)) {
    const target = humanizePropName(name.slice(2))
    return [`${target} 相关事件回调`, clippedEn || `Callback fired for ${target}`]
  }
  if (/^(is|has|show|hide|enable|disable|allow|can)[A-Z]/u.test(name)) {
    const target = humanizePropName(name)
    return [`控制 ${target}`, clippedEn || `Controls ${target}`]
  }
  return [
    clippedEn || `组件属性 ${name}`,
    clippedEn || `Component property ${humanizePropName(name)}`,
  ]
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
          if (IGNORED_BASE_PROPS.has(propName) || seen.has(propName)) continue
          const decls = prop.getDeclarations() ?? []
          const isNativeReactProp = decls.some((d) => {
            const fn = d.getSourceFile().fileName
            return (
              fn.includes("node_modules/@types/react") || fn.includes("node_modules/typescript/lib")
            )
          })
          if (isNativeReactProp) continue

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
          const [descriptionZh, descriptionEn] = buildDescription(propName, jsDoc)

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
