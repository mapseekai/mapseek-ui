import { Tool, ToolContent, ToolHeader, ToolOutput } from "@/registry/ai-elements/tool"
import type { LocalizedDemoProps } from "./types"

export function AiToolOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const isChinese = locale === "zh-CN"

  return (
    <Tool className="mx-auto w-full max-w-md flex-col">
      <ToolHeader
        type="tool-search"
        state="output-available"
        statusLabel={isChinese ? "已完成" : "Completed"}
        title={isChinese ? "查询地块" : "Search parcels"}
      />
      <ToolContent>
        <ToolOutput
          output={isChinese ? "找到 128 个地块。" : "Found 128 parcels."}
          label={isChinese ? "结果" : "Result"}
        />
      </ToolContent>
    </Tool>
  )
}
