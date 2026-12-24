import { useId, useState } from "react"
import { Suggestion, Suggestions } from "@/registry/ai-elements/suggestion"
import { Textarea } from "@/registry/ui/textarea"
import type { LocalizedDemoProps } from "./types"

export function AiSuggestionOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const isChinese = locale === "zh-CN"
  const promptId = useId()
  const [prompt, setPrompt] = useState("")
  const suggestions = isChinese
    ? [
        "按行政区统计道路长度",
        "查找距离学校最近的公交站",
        "把当前图层导出为 GeoJSON",
        "为慢行路线设置分级样式",
      ]
    : [
        "Summarize road lengths by district",
        "Find the bus stops closest to schools",
        "Export the current layer as GeoJSON",
        "Style pedestrian routes by category",
      ]

  return (
    <div className="mx-auto grid w-full min-w-0 max-w-md gap-2">
      <Suggestions aria-label={isChinese ? "建议提问" : "Suggested prompts"}>
        {suggestions.map((suggestion) => (
          <Suggestion key={suggestion} onClick={setPrompt} suggestion={suggestion} />
        ))}
      </Suggestions>
      <label className="text-body-md-medium" htmlFor={promptId}>
        {isChinese ? "输入地图问题" : "Map question"}
      </label>
      <Textarea
        id={promptId}
        onChange={(event) => {
          setPrompt(event.currentTarget.value)
        }}
        value={prompt}
      />
    </div>
  )
}
