import { Button } from "@registry/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@registry/ui/tooltip"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    basicSection: "基础提示",
    sidesSection: "四个方向",
    hover: "悬停查看",
    addToLibrary: "添加到收藏",
    top: "上方",
    right: "右侧",
    bottom: "下方",
    left: "左侧",
  },
  en: {
    basicSection: "Basic tooltip",
    sidesSection: "Sides",
    hover: "Hover",
    addToLibrary: "Add to library",
    top: "Top",
    right: "Right",
    bottom: "Bottom",
    left: "Left",
  },
} as const

export function TooltipOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  const sides = [
    { side: "top" as const, label: demoLabels.top },
    { side: "right" as const, label: demoLabels.right },
    { side: "bottom" as const, label: demoLabels.bottom },
    { side: "left" as const, label: demoLabels.left },
  ]

  return (
    <TooltipProvider>
      <div className="flex flex-col gap-8">
        <section className="flex flex-col items-start gap-3" data-demo="tooltip-actions">
          <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
            {demoLabels.basicSection}
          </h4>
          <Tooltip>
            <TooltipTrigger render={<Button variant="outline">{demoLabels.hover}</Button>} />
            <TooltipContent>
              <p>{demoLabels.addToLibrary}</p>
            </TooltipContent>
          </Tooltip>
        </section>

        <section className="flex flex-col items-start gap-3" data-demo="tooltip-placement">
          <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
            {demoLabels.sidesSection}
          </h4>
          <div className="flex flex-wrap gap-2">
            {sides.map(({ side, label }) => (
              <Tooltip key={side}>
                <TooltipTrigger render={<Button variant="outline">{label}</Button>} />
                <TooltipContent side={side}>
                  <p>{demoLabels.addToLibrary}</p>
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        </section>
      </div>
    </TooltipProvider>
  )
}
