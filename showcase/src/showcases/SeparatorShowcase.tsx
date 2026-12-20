import { Separator } from "@registry/ui/separator"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    horizontal: "水平分割线",
    above: "上方内容",
    below: "下方内容",
    vertical: "垂直分割线",
    left: "左侧",
    right: "右侧",
  },
  en: {
    horizontal: "Horizontal",
    above: "Above",
    below: "Below",
    vertical: "Vertical",
    left: "Left",
    right: "Right",
  },
} as const

export function SeparatorOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  return (
    <div className="mx-auto w-full max-w-md space-y-8">
      <section className="space-y-3" data-demo="separator-horizontal">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.horizontal}
        </h4>
        <div className="grid gap-3">
          <p className="m-0 text-sm">{demoLabels.above}</p>
          <Separator />
          <p className="m-0 text-sm">{demoLabels.below}</p>
        </div>
      </section>

      <section className="space-y-3" data-demo="separator-vertical">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.vertical}
        </h4>
        <div className="flex h-12 items-center justify-center gap-3">
          <span className="text-sm">{demoLabels.left}</span>
          <Separator orientation="vertical" />
          <span className="text-sm">{demoLabels.right}</span>
        </div>
      </section>
    </div>
  )
}
