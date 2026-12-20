import { Button } from "@registry/ui/button"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@registry/ui/hover-card"
import { useState } from "react"
import { Section } from "./ShowcaseSection"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    sectionTitle: "点击、悬停或聚焦预览",
    trigger: "图层负责人",
    team: "Mapseek 测绘团队",
    summary: "本月已发布 12 个矢量图层。",
  },
  en: {
    sectionTitle: "Tap, hover or focus to preview",
    trigger: "Layer owner",
    team: "Mapseek Survey Team",
    summary: "Published 12 vector layers this month.",
  },
} as const

export function HoverCardOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const [open, setOpen] = useState(false)
  const demoLabels = labels[locale]
  return (
    <Section title={demoLabels.sectionTitle}>
      <HoverCard open={open} onOpenChange={setOpen}>
        <HoverCardTrigger
          onClick={(event) => {
            if ("pointerType" in event.nativeEvent && event.nativeEvent.pointerType === "touch") {
              setOpen(!open)
            }
          }}
          render={<Button variant="outline">{demoLabels.trigger}</Button>}
        />
        <HoverCardContent data-demo="hover-card-content">
          <div className="flex flex-col gap-1">
            <p className="font-medium">{demoLabels.team}</p>
            <p className="text-muted-foreground">{demoLabels.summary}</p>
          </div>
        </HoverCardContent>
      </HoverCard>
    </Section>
  )
}
