import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@registry/ui/context-menu"
import { useState } from "react"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    initialAction: "尚未选择操作",
    triggerText: "在此地图图层区域右键或长按打开菜单",
    groupLabel: "图层操作",
    duplicate: "复制图层",
    duplicated: "已复制图层",
    zoom: "缩放到图层",
    zoomed: "已缩放到图层",
    publish: "发布服务",
    snapping: "启用捕捉",
    unit: "测量单位",
    meters: "米",
    kilometers: "千米",
    delete: "删除图层",
    deleteRequested: "已请求删除",
    status: (action: string, snap: boolean, unit: string) =>
      `${action} · 捕捉 ${snap ? "开启" : "关闭"} · 单位 ${unit === "meters" ? "米" : "千米"}`,
  },
  en: {
    initialAction: "No action selected",
    triggerText: "Right-click or press and hold this map layer area",
    groupLabel: "Layer actions",
    duplicate: "Duplicate layer",
    duplicated: "Duplicated layer",
    zoom: "Zoom to layer",
    zoomed: "Zoomed to layer",
    publish: "Publish service",
    snapping: "Enable snapping",
    unit: "Measurement unit",
    meters: "Meters",
    kilometers: "Kilometers",
    delete: "Delete layer",
    deleteRequested: "Delete requested",
    status: (action: string, snap: boolean, unit: string) =>
      `${action} · snapping ${snap ? "on" : "off"} · unit ${unit}`,
  },
} as const

export function ContextMenuOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  const [snapEnabled, setSnapEnabled] = useState(true)
  const [unit, setUnit] = useState("meters")
  const [lastAction, setLastAction] = useState<string>(demoLabels.initialAction)

  return (
    <div className="grid gap-4">
      <ContextMenu>
        <ContextMenuTrigger
          render={
            <div className="grid h-52 w-full max-w-2xl place-items-center rounded-lg border border-dashed border-border-strong bg-muted px-4 text-center text-sm text-muted-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring" />
          }
          data-demo="context-menu-trigger"
          role="button"
          tabIndex={0}
        >
          {demoLabels.triggerText}
        </ContextMenuTrigger>
        <ContextMenuContent data-demo="context-menu-content">
          <ContextMenuGroup>
            <ContextMenuLabel>{demoLabels.groupLabel}</ContextMenuLabel>
            <ContextMenuItem
              data-demo="context-menu-duplicate"
              onClick={() => setLastAction(demoLabels.duplicated)}
            >
              {demoLabels.duplicate} <ContextMenuShortcut>⌘D</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem onClick={() => setLastAction(demoLabels.zoomed)}>
              {demoLabels.zoom}
            </ContextMenuItem>
            <ContextMenuItem disabled>{demoLabels.publish}</ContextMenuItem>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuGroup>
            <ContextMenuCheckboxItem
              checked={snapEnabled}
              data-demo="context-menu-snapping"
              onCheckedChange={setSnapEnabled}
            >
              {demoLabels.snapping}
            </ContextMenuCheckboxItem>
            <ContextMenuSub>
              <ContextMenuSubTrigger data-demo="context-menu-unit-trigger">
                {demoLabels.unit}
              </ContextMenuSubTrigger>
              <ContextMenuSubContent data-demo="context-menu-sub-content">
                <ContextMenuRadioGroup value={unit} onValueChange={setUnit}>
                  <ContextMenuRadioItem value="meters">{demoLabels.meters}</ContextMenuRadioItem>
                  <ContextMenuRadioItem data-demo="context-menu-unit-kilometers" value="kilometers">
                    {demoLabels.kilometers}
                  </ContextMenuRadioItem>
                </ContextMenuRadioGroup>
              </ContextMenuSubContent>
            </ContextMenuSub>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuItem
            variant="destructive"
            onClick={() => setLastAction(demoLabels.deleteRequested)}
          >
            {demoLabels.delete}
          </ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
      <p className="text-xs text-muted-foreground" data-demo="context-menu-status">
        {demoLabels.status(lastAction, snapEnabled, unit)}
      </p>
    </div>
  )
}
