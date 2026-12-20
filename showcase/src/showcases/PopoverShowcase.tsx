import { Button } from "@registry/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@registry/ui/popover"
import { useState } from "react"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    basicTitle: "基础气泡卡片",
    openPopover: "打开气泡卡片",
    metaTitle: "图层元数据",
    metaDesc: "行政区划边界 · EPSG:4326",
    metaBody: "2,847 个要素 · 更新于 2026-07-31",
    placementTitle: "弹出方向与对齐",
    placementHint: (side: string) => `弹出方位：${side}`,
    controlledTitle: "受控气泡卡片",
    layerInfo: "图层信息",
    boundaries: "行政区划边界",
    crs: "坐标系：EPSG:4326",
    features: "要素数量：2,847",
    close: "关闭",
  },
  en: {
    basicTitle: "Basic popover",
    openPopover: "Open popover",
    metaTitle: "Layer metadata",
    metaDesc: "Administrative boundaries · EPSG:4326",
    metaBody: "2,847 features · updated 2026-07-31",
    placementTitle: "Side and alignment",
    placementHint: (side: string) => `Placement side: ${side}`,
    controlledTitle: "Controlled popover",
    layerInfo: "Layer info",
    boundaries: "Administrative Boundaries",
    crs: "CRS: EPSG:4326",
    features: "Features: 2,847",
    close: "Close",
  },
} as const

export function PopoverOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  const [open, setOpen] = useState(false)

  return (
    <div className="grid gap-8">
      <section className="space-y-3" data-demo="popover-basic">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.basicTitle}
        </h4>
        <Popover>
          <PopoverTrigger
            render={
              <Button data-demo="popover-basic-trigger" variant="outline">
                {demoLabels.openPopover}
              </Button>
            }
          />
          <PopoverContent data-demo="popover-basic-content">
            <PopoverHeader>
              <PopoverTitle>{demoLabels.metaTitle}</PopoverTitle>
              <PopoverDescription>{demoLabels.metaDesc}</PopoverDescription>
            </PopoverHeader>
            <p className="text-xs text-foreground">{demoLabels.metaBody}</p>
          </PopoverContent>
        </Popover>
      </section>

      <section className="space-y-3" data-demo="popover-placement">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.placementTitle}
        </h4>
        <div className="flex flex-wrap gap-3">
          {(["top", "bottom", "left", "right"] as const).map((side) => (
            <Popover key={side}>
              <PopoverTrigger
                render={
                  <Button variant="outline" size="sm">
                    {side}
                  </Button>
                }
              />
              <PopoverContent side={side}>
                <p className="text-xs">{demoLabels.placementHint(side)}</p>
              </PopoverContent>
            </Popover>
          ))}
        </div>
      </section>

      <section className="space-y-3" data-demo="popover-controlled">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.controlledTitle}
        </h4>
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger
            render={
              <Button data-demo="popover-controlled-trigger" variant="outline">
                {demoLabels.layerInfo}
              </Button>
            }
          />
          <PopoverContent data-demo="popover-controlled-content" className="w-52">
            <div className="space-y-1">
              <p className="text-xs font-semibold">{demoLabels.boundaries}</p>
              <p className="text-xs text-muted-foreground">{demoLabels.crs}</p>
              <p className="text-xs text-muted-foreground">{demoLabels.features}</p>
            </div>
            <div className="flex justify-end">
              <Button
                data-demo="popover-controlled-close"
                variant="ghost"
                size="sm"
                onClick={() => setOpen(false)}
              >
                {demoLabels.close}
              </Button>
            </div>
          </PopoverContent>
        </Popover>
      </section>
    </div>
  )
}
