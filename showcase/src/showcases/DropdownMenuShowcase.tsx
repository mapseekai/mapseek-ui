import { Button } from "@registry/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@registry/ui/dropdown-menu"
import { useState } from "react"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    initialAction: "尚未选择菜单项",
    actionsTitle: "图层操作",
    rename: "重命名",
    renamed: "已重命名图层",
    duplicate: "复制图层",
    duplicated: "已复制图层",
    publish: "发布服务",
    gridOverlay: "显示网格叠加层",
    exportFormat: "导出格式",
    deleteLayer: "删除图层",
    deleteQueued: "已加入删除队列",
    groupsTitle: "分组与对齐方式",
    editing: "编辑",
    style: "样式",
    schema: "字段结构",
    deleteDataset: "删除数据集",
    status: (action: string, grid: boolean, format: string) =>
      `${action} · 网格 ${grid ? "显示" : "隐藏"} · 导出 ${format}`,
  },
  en: {
    initialAction: "No menu action selected",
    actionsTitle: "Layer actions",
    rename: "Rename",
    renamed: "Renamed layer",
    duplicate: "Duplicate layer",
    duplicated: "Duplicated layer",
    publish: "Publish service",
    gridOverlay: "Show grid overlay",
    exportFormat: "Export format",
    deleteLayer: "Delete layer",
    deleteQueued: "Delete queued",
    groupsTitle: "Labeled groups and alignment",
    editing: "Editing",
    style: "Style",
    schema: "Schema",
    deleteDataset: "Delete dataset",
    status: (action: string, grid: boolean, format: string) =>
      `${action} · grid ${grid ? "visible" : "hidden"} · export ${format}`,
  },
} as const

export function DropdownMenuOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  const [gridVisible, setGridVisible] = useState(true)
  const [format, setFormat] = useState("geojson")
  const [lastAction, setLastAction] = useState<string>(demoLabels.initialAction)

  return (
    <div className="grid gap-8">
      <section className="space-y-3" data-demo="dropdown-menu-basic">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.actionsTitle}
        </h4>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button data-demo="dropdown-menu-trigger" variant="outline" size="sm">
                {demoLabels.actionsTitle}
              </Button>
            }
          />
          <DropdownMenuContent data-demo="dropdown-menu-content">
            <DropdownMenuItem
              data-demo="dropdown-menu-rename"
              onClick={() => setLastAction(demoLabels.renamed)}
            >
              {demoLabels.rename}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setLastAction(demoLabels.duplicated)}>
              {demoLabels.duplicate} <DropdownMenuShortcut>⌘D</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem disabled>{demoLabels.publish}</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuCheckboxItem
              checked={gridVisible}
              data-demo="dropdown-menu-grid"
              onCheckedChange={setGridVisible}
            >
              {demoLabels.gridOverlay}
            </DropdownMenuCheckboxItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger data-demo="dropdown-menu-format-trigger">
                {demoLabels.exportFormat}
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent data-demo="dropdown-menu-sub-content">
                <DropdownMenuRadioGroup value={format} onValueChange={setFormat}>
                  <DropdownMenuRadioItem value="geojson">GeoJSON</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="shapefile">Shapefile</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem data-demo="dropdown-menu-format-topojson" value="topojson">
                    TopoJSON
                  </DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              variant="destructive"
              onClick={() => setLastAction(demoLabels.deleteQueued)}
            >
              {demoLabels.deleteLayer}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </section>

      <section className="space-y-3" data-demo="dropdown-menu-groups">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.groupsTitle}
        </h4>
        <div className="flex flex-wrap gap-3">
          {(["start", "center", "end"] as const).map((align) => (
            <DropdownMenu key={align}>
              <DropdownMenuTrigger
                render={
                  <Button variant="outline" size="sm">
                    {align}
                  </Button>
                }
              />
              <DropdownMenuContent align={align}>
                <DropdownMenuGroup>
                  <DropdownMenuLabel>{demoLabels.editing}</DropdownMenuLabel>
                  <DropdownMenuItem>{demoLabels.style}</DropdownMenuItem>
                  <DropdownMenuItem>{demoLabels.schema}</DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive">
                  {demoLabels.deleteDataset}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ))}
        </div>
      </section>

      <p className="text-xs text-muted-foreground" data-demo="dropdown-menu-status">
        {demoLabels.status(lastAction, gridVisible, format)}
      </p>
    </div>
  )
}
