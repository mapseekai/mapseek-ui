import { useState } from "react"
import {
  Plan,
  PlanAction,
  PlanContent,
  PlanDescription,
  PlanFooter,
  PlanHeader,
  PlanTitle,
  PlanTrigger,
} from "@/registry/ai-elements/plan"
import { Button } from "@/registry/ui/button"
import type { LocalizedDemoProps } from "./types"

export function AiPlanOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const [isStreaming, setIsStreaming] = useState(false)
  const copy =
    locale === "zh-CN"
      ? {
          title: "导出道路普查数据",
          description: "把通过校验的道路图层导出为 GeoJSON。",
          draftingTitle: "正在生成导出计划",
          draftingDescription: "正在核对图层字段和导出要求。",
          toggle: "展开或收起导出计划",
          regenerate: "重新生成计划",
          finish: "完成生成",
          steps: ["检查道路编号和几何", "转换到 WGS 84 坐标系", "导出 GeoJSON 文件"],
        }
      : {
          title: "Export road survey data",
          description: "Export the validated road layer as GeoJSON.",
          draftingTitle: "Drafting the export plan",
          draftingDescription: "Checking the layer fields and export requirements.",
          toggle: "Toggle export plan",
          regenerate: "Regenerate plan",
          finish: "Finish drafting",
          steps: ["Check road IDs and geometry", "Transform to WGS 84", "Export the GeoJSON file"],
        }
  const steps = isStreaming ? copy.steps.slice(0, 1) : copy.steps

  return (
    <Plan className="mx-auto w-full max-w-md" defaultOpen isStreaming={isStreaming}>
      <PlanHeader>
        <PlanTitle>{isStreaming ? copy.draftingTitle : copy.title}</PlanTitle>
        <PlanDescription>
          {isStreaming ? copy.draftingDescription : copy.description}
        </PlanDescription>
        <PlanAction>
          <PlanTrigger aria-label={copy.toggle} />
        </PlanAction>
      </PlanHeader>
      <PlanContent>
        <ol className="flex list-decimal flex-col gap-1 ps-5">
          {steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </PlanContent>
      <PlanFooter>
        <Button
          onClick={() => setIsStreaming((streaming) => !streaming)}
          size="sm"
          variant="outline"
        >
          {isStreaming ? copy.finish : copy.regenerate}
        </Button>
      </PlanFooter>
    </Plan>
  )
}
