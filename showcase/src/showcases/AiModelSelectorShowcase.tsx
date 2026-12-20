import { IconBolt, IconMap2, IconPhoto } from "@tabler/icons-react"
import { useState } from "react"

import { ModelSelector, type ModelSelectorOption } from "@/registry/ai-elements/model-selector"
import type { LocalizedDemoProps } from "./types"

export function AiModelSelectorOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const isChinese = locale === "zh-CN"
  const [modelId, setModelId] = useState("atlas-fast")
  const models: readonly ModelSelectorOption[] = [
    {
      id: "atlas-fast",
      name: "Atlas Fast",
      provider: "Mapseek",
      description: isChinese ? "要素摘要" : "Feature summaries",
      logo: <IconBolt />,
    },
    {
      id: "atlas-pro",
      name: "Atlas Pro",
      provider: "Mapseek",
      description: isChinese ? "空间分析" : "Spatial analysis",
      logo: <IconMap2 />,
    },
    {
      id: "raster-vision",
      name: "Raster Vision",
      provider: isChinese ? "本地模型" : "Local models",
      description: isChinese ? "栅格影像解读" : "Raster image interpretation",
      logo: <IconPhoto />,
    },
  ]

  return (
    <div className="flex w-full justify-center">
      <ModelSelector
        className="w-48 justify-between"
        labels={{
          title: isChinese ? "选择模型" : "Choose a model",
          search: isChinese ? "搜索模型" : "Search models",
          empty: isChinese ? "未找到模型" : "No models found",
          selected: isChinese ? "已选中" : "Selected",
          close: isChinese ? "关闭" : "Close",
        }}
        models={models}
        onValueChange={setModelId}
        value={modelId}
      />
    </div>
  )
}
