import { Button } from "@registry/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@registry/ui/collapsible"
import { IconSelector } from "@tabler/icons-react"
import { useState } from "react"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    order: "订单 #4189",
    toggle: "切换详情",
    status: "状态",
    shipped: "已发货",
    addressTitle: "收货地址",
    addressValue: "旧金山市场街 100 号",
    itemsTitle: "商品清单",
    itemsValue: "2× 录音室耳机",
    open: "已展开",
    closed: "已收起",
  },
  en: {
    order: "Order #4189",
    toggle: "Toggle details",
    status: "Status",
    shipped: "Shipped",
    addressTitle: "Shipping address",
    addressValue: "100 Market St, San Francisco",
    itemsTitle: "Items",
    itemsValue: "2x Studio Headphones",
    open: "Open",
    closed: "Closed",
  },
} as const

export function CollapsibleOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen} className="w-full max-w-sm">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-4 px-4">
          <h4 className="text-sm font-semibold">{demoLabels.order}</h4>
          <CollapsibleTrigger
            render={
              <Button
                data-demo="collapsible-trigger"
                variant="ghost"
                size="icon-sm"
                aria-label={demoLabels.toggle}
              />
            }
          >
            <IconSelector aria-hidden />
            <span className="sr-only">{demoLabels.toggle}</span>
          </CollapsibleTrigger>
        </div>
        <div className="flex items-center justify-between rounded-md border px-4 py-2 text-sm">
          <span className="text-muted-foreground">{demoLabels.status}</span>
          <span className="font-medium">{demoLabels.shipped}</span>
        </div>
        <CollapsibleContent data-demo="collapsible-content">
          <div className="flex flex-col gap-2">
            <div className="rounded-md border px-4 py-2 text-sm">
              <p className="font-medium">{demoLabels.addressTitle}</p>
              <p className="text-muted-foreground">{demoLabels.addressValue}</p>
            </div>
            <div className="rounded-md border px-4 py-2 text-sm">
              <p className="font-medium">{demoLabels.itemsTitle}</p>
              <p className="text-muted-foreground">{demoLabels.itemsValue}</p>
            </div>
          </div>
        </CollapsibleContent>
        <span className="sr-only" data-demo="collapsible-state">
          {isOpen ? demoLabels.open : demoLabels.closed}
        </span>
      </div>
    </Collapsible>
  )
}
