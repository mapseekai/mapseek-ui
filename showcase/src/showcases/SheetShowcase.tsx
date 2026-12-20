import { Button } from "@registry/ui/button"
import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@registry/ui/sheet"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    openRight: "打开资源详情",
    rightTitle: "行政区划边界",
    rightDesc: "查看数据集元数据与发布状态。",
    type: "类型：矢量数据集",
    crs: "坐标系：EPSG:4326",
    features: "要素数量：2,847",
    storage: "存储空间：2.4 MB",
    status: "状态：待发布",
    close: "关闭",
    openDataset: "打开数据集",
    openBottom: "打开发布队列",
    bottomTitle: "发布队列",
    bottomDesc: "底部抽屉适合展示紧凑的确认面板。",
    tiles: "瓦片：18 项排队中",
    sprites: "雪碧图：就绪",
    fonts: "字体：已同步",
    publish: "发布",
  },
  en: {
    openRight: "Open resource detail",
    rightTitle: "Administrative boundaries",
    rightDesc: "Review dataset metadata and publishing status.",
    type: "Type: vector dataset",
    crs: "CRS: EPSG:4326",
    features: "Features: 2,847",
    storage: "Storage: 2.4 MB",
    status: "Status: staged for publish",
    close: "Close",
    openDataset: "Open dataset",
    openBottom: "Open publish queue",
    bottomTitle: "Publish queue",
    bottomDesc: "Bottom sheets work for compact confirmation panels.",
    tiles: "Tiles: 18 queued",
    sprites: "Sprites: ready",
    fonts: "Fonts: synced",
    publish: "Publish",
  },
} as const

export function SheetOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  return (
    <div className="flex flex-wrap gap-3">
      <Sheet>
        <SheetTrigger
          render={
            <Button data-demo="sheet-right-trigger" variant="outline">
              {demoLabels.openRight}
            </Button>
          }
        />
        <SheetContent
          data-demo="sheet-right-content"
          side="right"
          className="w-[min(420px,calc(100vw-16px))]"
        >
          <SheetHeader>
            <SheetTitle>{demoLabels.rightTitle}</SheetTitle>
            <SheetDescription>{demoLabels.rightDesc}</SheetDescription>
          </SheetHeader>
          <SheetBody variant="padded">
            <div>{demoLabels.type}</div>
            <div>{demoLabels.crs}</div>
            <div>{demoLabels.features}</div>
            <div>{demoLabels.storage}</div>
            <div>{demoLabels.status}</div>
          </SheetBody>
          <SheetFooter>
            <SheetClose
              render={
                <Button data-demo="sheet-right-close" variant="outline">
                  {demoLabels.close}
                </Button>
              }
            />
            <Button>{demoLabels.openDataset}</Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>

      <Sheet>
        <SheetTrigger
          render={
            <Button data-demo="sheet-bottom-trigger" variant="outline">
              {demoLabels.openBottom}
            </Button>
          }
        />
        <SheetContent
          data-demo="sheet-bottom-content"
          side="bottom"
          className="max-h-[min(360px,calc(100vh-16px))]"
        >
          <SheetHeader>
            <SheetTitle>{demoLabels.bottomTitle}</SheetTitle>
            <SheetDescription>{demoLabels.bottomDesc}</SheetDescription>
          </SheetHeader>
          <SheetBody variant="padded" className="grid sm:grid-cols-3">
            <div className="rounded-md border border-border p-2">{demoLabels.tiles}</div>
            <div className="rounded-md border border-border p-2">{demoLabels.sprites}</div>
            <div className="rounded-md border border-border p-2">{demoLabels.fonts}</div>
          </SheetBody>
          <SheetFooter>
            <SheetClose
              render={
                <Button data-demo="sheet-bottom-close" variant="outline">
                  {demoLabels.close}
                </Button>
              }
            />
            <Button>{demoLabels.publish}</Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  )
}
