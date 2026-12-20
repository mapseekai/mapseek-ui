import { Button } from "@registry/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@registry/ui/collapsible"
import { useState } from "react"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    title: "数据集详情",
    meta: "EPSG:4326 · 2,847 个要素",
    expand: "展开",
    collapse: "收起",
    detail: "最后更新：2026-07-31 · 数据格式：GeoJSON",
  },
  en: {
    title: "Dataset details",
    meta: "EPSG:4326 · 2,847 features",
    expand: "Expand",
    collapse: "Collapse",
    detail: "Last updated: 2026-07-31 · Data format: GeoJSON",
  },
} as const

export function CollapsibleOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const [open, setOpen] = useState(false)
  const demoLabels = labels[locale]
  return (
    <div className="max-w-xl overflow-hidden rounded-lg border border-border bg-card shadow-2xs">
      <Collapsible open={open} onOpenChange={setOpen}>
        <div className="flex items-center justify-between gap-4 p-3">
          <div>
            <div className="text-sm font-medium">{demoLabels.title}</div>
            <div className="text-xs text-muted-foreground">{demoLabels.meta}</div>
          </div>
          <CollapsibleTrigger
            render={<Button data-demo="collapsible-trigger" variant="outline" size="sm" />}
          >
            {open ? demoLabels.collapse : demoLabels.expand}
          </CollapsibleTrigger>
        </div>
        <CollapsibleContent data-demo="collapsible-content">
          <div className="border-t border-border bg-muted p-3 text-xs">{demoLabels.detail}</div>
        </CollapsibleContent>
        <span className="sr-only" data-demo="collapsible-state">
          {open ? "open" : "closed"}
        </span>
      </Collapsible>
    </div>
  )
}
