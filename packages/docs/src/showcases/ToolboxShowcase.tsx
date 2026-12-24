import {
  isSchemaFormValid,
  SchemaForm,
  type SchemaFormField,
  seedSchemaFormValues,
} from "@registry/blocks/schema-form"
import {
  TOOLBOX_LABELS_EN,
  TOOLBOX_LABELS_ZH_CN,
  Toolbox,
  type ToolboxTab,
  type ToolboxTool,
} from "@registry/blocks/toolbox"
import { IconCircleCheck, IconCircles, IconCut, IconTopologyStar3 } from "@tabler/icons-react"
import { useMemo, useState } from "react"
import type { LocalizedDemoProps } from "./types"

function toolboxTools(locale: "zh-CN" | "en"): readonly ToolboxTool[] {
  const english = locale === "en"
  return [
    {
      id: "buffer",
      label: english ? "Buffer" : "缓冲区",
      description: english ? "Create a buffer at a specified distance" : "按指定距离生成要素缓冲区",
      group: english ? "Spatial analysis" : "空间分析",
      icon: IconCircles,
    },
    {
      id: "clip",
      label: english ? "Clip" : "裁剪",
      description: english ? "Clip the current layer with a mask" : "使用掩膜图层裁剪当前图层",
      group: english ? "Overlay" : "叠加分析",
      icon: IconCut,
    },
    {
      id: "simplify",
      label: english ? "Simplify geometry" : "简化几何",
      description: english ? "Reduce vertices while preserving topology" : "减少节点并保持几何拓扑",
      group: english ? "Geometry" : "几何处理",
      icon: IconTopologyStar3,
    },
    {
      id: "repair",
      label: english ? "Repair geometry" : "修复几何",
      description: english ? "Detect and repair invalid geometry" : "检测并修复无效几何对象",
      group: english ? "Geometry" : "几何处理",
      icon: IconCircleCheck,
    },
  ]
}

function toolSchemas(locale: "zh-CN" | "en"): Record<string, SchemaFormField[]> {
  const english = locale === "en"
  return {
    buffer: [
      {
        key: "inputLayer",
        type: "text",
        label: english ? "Input layer" : "输入图层",
        default: english ? "Land use" : "用地分类",
        required: true,
      },
      {
        key: "distance",
        type: "number",
        label: english ? "Buffer distance (meters)" : "缓冲距离（米）",
        default: 100,
        min: 1,
        required: true,
      },
    ],
    clip: [
      {
        key: "inputLayer",
        type: "text",
        label: english ? "Input layer" : "输入图层",
        default: english ? "Roads" : "路网",
        required: true,
      },
      {
        key: "maskLayer",
        type: "select",
        label: english ? "Mask layer" : "掩膜图层",
        default: "district",
        options: [
          { value: "district", label: english ? "District boundary" : "行政区边界" },
          { value: "park", label: english ? "Park zone" : "公园范围" },
        ],
        required: true,
      },
    ],
    simplify: [
      {
        key: "tolerance",
        type: "number",
        label: english ? "Tolerance (meters)" : "容差（米）",
        default: 5,
        min: 0.1,
        required: true,
      },
    ],
    repair: [],
  }
}

export function ToolboxDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const [open, setOpen] = useState(true)
  const [query, setQuery] = useState("")
  const [tab, setTab] = useState<ToolboxTab>("all")
  const [favorites, setFavorites] = useState<ReadonlySet<string>>(() => new Set(["buffer"]))
  const [recents, setRecents] = useState<readonly string[]>(["clip"])
  const [activeToolId, setActiveToolId] = useState<string | undefined>()
  const [completed, setCompleted] = useState(false)
  const schemas = useMemo(() => toolSchemas(locale), [locale])
  const [valuesByTool, setValuesByTool] = useState<Record<string, Record<string, unknown>>>(() =>
    Object.fromEntries(
      Object.entries(toolSchemas(locale)).map(([id, fields]) => [id, seedSchemaFormValues(fields)]),
    ),
  )
  const tools = toolboxTools(locale)
  const labels = locale === "en" ? TOOLBOX_LABELS_EN : TOOLBOX_LABELS_ZH_CN
  const activeFields = activeToolId ? (schemas[activeToolId] ?? []) : []
  const activeValues = activeToolId ? (valuesByTool[activeToolId] ?? {}) : {}
  const canRun =
    !activeToolId || activeFields.length === 0 || isSchemaFormValid(activeFields, activeValues)

  return (
    <div className="w-full max-w-90">
      <Toolbox
        tools={tools}
        favoriteIds={favorites}
        recentIds={recents}
        activeToolId={activeToolId}
        completed={completed}
        canRun={canRun}
        renderDetail={(tool) => {
          const fields = schemas[tool.id] ?? []
          if (fields.length === 0) return null
          return (
            <SchemaForm
              fields={fields}
              values={valuesByTool[tool.id] ?? {}}
              onChange={(key, value) => {
                setValuesByTool((current) => ({
                  ...current,
                  [tool.id]: { ...current[tool.id], [key]: value },
                }))
                setCompleted(false)
              }}
            />
          )
        }}
        open={open}
        tab={tab}
        query={query}
        labels={labels}
        onOpenChange={setOpen}
        onTabChange={setTab}
        onQueryChange={setQuery}
        onFavoriteChange={(id, favored) =>
          setFavorites((current) => {
            const next = new Set(current)
            if (favored) next.add(id)
            else next.delete(id)
            return next
          })
        }
        onOpenTool={(id) => {
          setActiveToolId(id)
          setCompleted(false)
          if (id)
            setRecents((current) => [id, ...current.filter((item) => item !== id)].slice(0, 4))
        }}
        onRun={() => setCompleted(true)}
      />
    </div>
  )
}
