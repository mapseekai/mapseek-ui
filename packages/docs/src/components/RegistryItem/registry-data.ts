import aiRegistry from "@registry/ai-elements/registry.json"
import blockRegistry from "@registry/blocks/registry.json"
import uiRegistry from "@registry/ui/registry.json"

export type RegistryGroupId =
  | "actions-forms"
  | "overlays-nav"
  | "display-data"
  | "feedback"
  | "ai-chat"
  | "map-spatial"
  | "layers-style"
  | "data-forms"
  | "resources-ops"
  | "shell-layout"

export type RegistryDocItem = {
  readonly name: string
  readonly type: string
  readonly category: "block" | "primitive"
  readonly group: RegistryGroupId
  readonly title: string
  readonly description: string
  readonly dependencies: readonly string[]
  readonly registryDependencies: readonly string[]
}

export type RegistryGroupMeta = {
  readonly id: RegistryGroupId
  readonly labelZh: string
  readonly labelEn: string
}

export const REGISTRY_GROUP_ORDER: Readonly<
  Record<RegistryDocItem["category"], readonly RegistryGroupMeta[]>
> = {
  primitive: [
    { id: "actions-forms", labelZh: "表单与动作", labelEn: "Actions & Forms" },
    { id: "overlays-nav", labelZh: "浮层与导航", labelEn: "Overlays & Nav" },
    { id: "display-data", labelZh: "展示与布局", labelEn: "Display & Layout" },
    { id: "feedback", labelZh: "反馈与状态", labelEn: "Feedback & Status" },
    { id: "ai-chat", labelZh: "对话与 AI", labelEn: "Chat & AI" },
  ],
  block: [
    { id: "map-spatial", labelZh: "地图与空间", labelEn: "Map & Spatial" },
    { id: "layers-style", labelZh: "图层与样式", labelEn: "Layers & Style" },
    { id: "data-forms", labelZh: "属性与数据", labelEn: "Attributes & Data" },
    { id: "resources-ops", labelZh: "资源与运维", labelEn: "Resources & Ops" },
    { id: "shell-layout", labelZh: "应用壳与布局", labelEn: "Shell & Layout" },
  ],
}

export const REGISTRY_GROUP_META: Readonly<Record<RegistryGroupId, RegistryGroupMeta>> = {
  "actions-forms": { id: "actions-forms", labelZh: "表单与动作", labelEn: "Actions & Forms" },
  "overlays-nav": { id: "overlays-nav", labelZh: "浮层与导航", labelEn: "Overlays & Nav" },
  "display-data": { id: "display-data", labelZh: "展示与布局", labelEn: "Display & Layout" },
  feedback: { id: "feedback", labelZh: "反馈与状态", labelEn: "Feedback & Status" },
  "ai-chat": { id: "ai-chat", labelZh: "对话与 AI", labelEn: "Chat & AI" },
  "map-spatial": { id: "map-spatial", labelZh: "地图与空间", labelEn: "Map & Spatial" },
  "layers-style": { id: "layers-style", labelZh: "图层与样式", labelEn: "Layers & Style" },
  "data-forms": { id: "data-forms", labelZh: "属性与数据", labelEn: "Attributes & Data" },
  "resources-ops": { id: "resources-ops", labelZh: "资源与运维", labelEn: "Resources & Ops" },
  "shell-layout": { id: "shell-layout", labelZh: "应用壳与布局", labelEn: "Shell & Layout" },
}

const BLOCK_GROUP_BY_NAME: Readonly<Record<string, RegistryGroupId>> = {
  "map-controls": "map-spatial",
  "map-search": "map-spatial",
  "map-coordinate-status": "map-spatial",
  "map-switcher": "map-spatial",
  "crs-picker": "map-spatial",
  "coordinate-system-combobox": "map-spatial",
  "pixel-probe": "map-spatial",
  "band-stat": "map-spatial",
  "geojson-view": "map-spatial",
  toolbox: "map-spatial",
  toolbar: "map-spatial",
  "split-tool-picker": "map-spatial",
  "layer-panel": "layers-style",
  "layer-editor-group": "layers-style",
  "layer-style-editor": "layers-style",
  "style-filter-editor": "layers-style",
  "style-function-editor": "layers-style",
  "style-color-input": "layers-style",
  "raster-style-panel": "layers-style",
  "custom-colormap": "layers-style",
  "toggle-config-popover": "layers-style",
  "attr-inspector": "data-forms",
  "attr-table": "data-forms",
  "add-field-form": "data-forms",
  "schema-form": "data-forms",
  "json-editor": "data-forms",
  "number-range-input": "data-forms",
  "filter-panel": "data-forms",
  "resource-grid": "resources-ops",
  "resource-detail-drawer": "resources-ops",
  "resource-status": "resources-ops",
  "service-endpoint-row": "resources-ops",
  "processing-timeline": "resources-ops",
  "storage-meter": "resources-ops",
  "stat-strip": "resources-ops",
  "notification-center": "resources-ops",
  "app-top-bar": "shell-layout",
  "loading-screen": "shell-layout",
  "placeholder-glyph": "shell-layout",
}

type ManifestItem = {
  readonly name: string
  readonly type: string
  readonly categories?: readonly string[]
  readonly title?: string
  readonly description?: string
  readonly dependencies?: readonly string[]
  readonly registryDependencies?: readonly string[]
}

function titleFromName(name: string) {
  return name
    .split("-")
    .map((part) => `${part.charAt(0).toUpperCase()}${part.slice(1)}`)
    .join(" ")
}

function hasManifestName(item: Partial<ManifestItem>): item is ManifestItem {
  return typeof item.name === "string" && item.name.length > 0 && typeof item.type === "string"
}

function resolveGroup(item: ManifestItem): RegistryGroupId {
  if (item.type === "registry:block") {
    return BLOCK_GROUP_BY_NAME[item.name] ?? "shell-layout"
  }
  const firstCategory = item.categories?.[0]
  if (firstCategory === "ai" || firstCategory === "chat" || item.name.startsWith("ai-")) {
    return "ai-chat"
  }
  if (firstCategory === "input") return "actions-forms"
  if (firstCategory === "overlay" || firstCategory === "navigation") return "overlays-nav"
  if (firstCategory === "feedback") return "feedback"
  return "display-data"
}

const manifestItems = [...uiRegistry.items, ...aiRegistry.items, ...blockRegistry.items]
  .map((item) => item as Partial<ManifestItem>)
  .filter(hasManifestName)

const items = new Map<string, ManifestItem>(manifestItems.map((item) => [item.name, item]))

function toRegistryDocItem(item: ManifestItem): RegistryDocItem {
  return {
    name: item.name,
    type: item.type,
    category: item.type === "registry:block" ? "block" : "primitive",
    group: resolveGroup(item),
    title: item.title ?? titleFromName(item.name),
    description: item.description ?? "",
    dependencies: item.dependencies ?? [],
    registryDependencies: item.registryDependencies ?? [],
  }
}

export function getRegistryDocItem(name: string): RegistryDocItem {
  const item = items.get(name)

  if (!item) {
    throw new Error(`Unknown registry item: ${name}`)
  }

  return toRegistryDocItem(item)
}

export function getRegistryDocItems(
  category: RegistryDocItem["category"],
): readonly RegistryDocItem[] {
  return Array.from(items.values())
    .map(toRegistryDocItem)
    .filter((item) => item.category === category)
    .sort((left, right) => left.title.localeCompare(right.title, "en"))
}
