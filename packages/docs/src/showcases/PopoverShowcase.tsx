import { Button } from "@registry/ui/button"
import { Input } from "@registry/ui/input"
import { Label } from "@registry/ui/label"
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
    basicSection: "基础弹出框",
    controlledSection: "受控弹出框",
    openPopover: "打开弹出框",
    dimensions: "尺寸",
    dimensionsDesc: "设置图层的显示尺寸。",
    width: "宽度",
    maxWidth: "最大宽度",
    height: "高度",
    maxHeight: "最大高度",
    openControlled: "受控打开",
    controlledTitle: "受控状态",
    controlledDesc: "由外部状态控制开关。",
    close: "关闭",
  },
  en: {
    basicSection: "Basic popover",
    controlledSection: "Controlled popover",
    openPopover: "Open popover",
    dimensions: "Dimensions",
    dimensionsDesc: "Set the dimensions for the layer.",
    width: "Width",
    maxWidth: "Max. width",
    height: "Height",
    maxHeight: "Max. height",
    openControlled: "Open controlled",
    controlledTitle: "Controlled popover",
    controlledDesc: "Visibility is controlled by external state.",
    close: "Close",
  },
} as const

export function PopoverOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  const [open, setOpen] = useState(false)

  return (
    <div className="flex flex-col gap-8">
      <section className="flex flex-col items-start gap-3" data-demo="popover-basic">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.basicSection}
        </h4>
        <Popover>
          <PopoverTrigger
            render={
              <Button data-demo="popover-basic-trigger" variant="outline">
                {demoLabels.openPopover}
              </Button>
            }
          />
          <PopoverContent data-demo="popover-basic-content" className="w-80">
            <div className="grid gap-4">
              <PopoverHeader>
                <PopoverTitle>{demoLabels.dimensions}</PopoverTitle>
                <PopoverDescription>{demoLabels.dimensionsDesc}</PopoverDescription>
              </PopoverHeader>
              <div className="grid gap-2">
                <div className="grid grid-cols-3 items-center gap-4">
                  <Label htmlFor="popover-width">{demoLabels.width}</Label>
                  <Input id="popover-width" defaultValue="100%" className="col-span-2" />
                </div>
                <div className="grid grid-cols-3 items-center gap-4">
                  <Label htmlFor="popover-max-width">{demoLabels.maxWidth}</Label>
                  <Input id="popover-max-width" defaultValue="300px" className="col-span-2" />
                </div>
                <div className="grid grid-cols-3 items-center gap-4">
                  <Label htmlFor="popover-height">{demoLabels.height}</Label>
                  <Input id="popover-height" defaultValue="25px" className="col-span-2" />
                </div>
                <div className="grid grid-cols-3 items-center gap-4">
                  <Label htmlFor="popover-max-height">{demoLabels.maxHeight}</Label>
                  <Input id="popover-max-height" defaultValue="none" className="col-span-2" />
                </div>
              </div>
            </div>
          </PopoverContent>
        </Popover>
      </section>

      <section className="flex flex-col items-start gap-3" data-demo="popover-controlled">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.controlledSection}
        </h4>
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger
            render={
              <Button data-demo="popover-controlled-trigger" variant="outline">
                {demoLabels.openControlled}
              </Button>
            }
          />
          <PopoverContent data-demo="popover-controlled-content" className="w-60">
            <div className="flex flex-col gap-3">
              <PopoverHeader>
                <PopoverTitle>{demoLabels.controlledTitle}</PopoverTitle>
                <PopoverDescription>{demoLabels.controlledDesc}</PopoverDescription>
              </PopoverHeader>
              <Button
                data-demo="popover-controlled-close"
                size="sm"
                variant="outline"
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
