import { Bubble, BubbleContent, BubbleGroup, BubbleReactions } from "@/registry/ui/bubble"
import type { LocalizedDemoProps } from "./types"

export function BubbleOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const isChinese = locale === "zh-CN"

  return (
    <BubbleGroup className="mx-auto mb-4 w-full max-w-md">
      <Bubble align="end">
        <BubbleContent>
          {isChinese ? "使用哪个坐标系？" : "Which coordinate system should we use?"}
        </BubbleContent>
      </Bubble>
      <Bubble variant="secondary">
        <BubbleContent>
          {isChinese ? "网页地图请使用 EPSG:3857。" : "Use EPSG:3857 for the web map."}
        </BubbleContent>
        <BubbleReactions>{isChinese ? "2 人赞同" : "2 likes"}</BubbleReactions>
      </Bubble>
    </BubbleGroup>
  )
}
