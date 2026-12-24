import { Reasoning, ReasoningContent, ReasoningTrigger } from "@/registry/ai-elements/reasoning"
import type { LocalizedDemoProps } from "./types"

export function AiReasoningOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const isChinese = locale === "zh-CN"

  return (
    <Reasoning className="mx-auto w-full max-w-md flex-col items-start">
      <ReasoningTrigger getThinkingMessage={() => (isChinese ? "分析过程" : "Analysis")} />
      <ReasoningContent>
        {isChinese
          ? "检查图层坐标系，验证选中地块的几何，再将它们转换为 EPSG:4326。"
          : "Check the layer CRS, validate the selected parcels, and reproject them to EPSG:4326."}
      </ReasoningContent>
    </Reasoning>
  )
}
