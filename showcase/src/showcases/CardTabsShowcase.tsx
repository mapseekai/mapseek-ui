import { CardTabs, CardTabsContent, CardTabsList, CardTabsTrigger } from "@registry/ui/card-tabs"
import { useState } from "react"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    controlledTitle: "受控水平标签页",
    style: "样式",
    schema: "字段结构",
    export: "导出",
    appearanceTitle: "地图外观",
    appearanceDesc: "配置图层颜色、不透明度与标注可见性。",
    geometry: "几何类型",
    polygon: "多边形",
    fields: "字段数量",
    columns: "18 列",
    exportDesc: "支持选择 GeoJSON、GeoPackage 或瓦片归档包进行交付。",
    selected: (value: string) => `当前选中：${value}`,
    verticalTitle: "垂直方向",
    details: "详情",
    history: "历史记录",
    access: "访问权限",
    owner: "负责人",
    team: "空间数据团队",
    detailsDesc: "数据集元数据、版权归属与发布设置。",
    history1: "已发布版本 12 · 2 小时前",
    history2: "已更新字段别名 · 昨天",
  },
  en: {
    controlledTitle: "Controlled line",
    style: "Style",
    schema: "Schema",
    export: "Export",
    appearanceTitle: "Map appearance",
    appearanceDesc: "Configure layer colors, opacity, and label visibility.",
    geometry: "Geometry",
    polygon: "Polygon",
    fields: "Fields",
    columns: "18 columns",
    exportDesc: "Choose GeoJSON, GeoPackage, or a tiled archive for delivery.",
    selected: (value: string) => `Selected: ${value}`,
    verticalTitle: "Vertical",
    details: "Details",
    history: "History",
    access: "Access",
    owner: "Owner",
    team: "Spatial Data Team",
    detailsDesc: "Dataset metadata, attribution, and publishing settings.",
    history1: "Published version 12 · 2 hours ago",
    history2: "Updated field aliases · Yesterday",
  },
} as const

export function CardTabsOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  const [controlledValue, setControlledValue] = useState("schema")

  return (
    <div className="grid gap-8">
      <section className="space-y-3" data-demo="card-tabs-controlled">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.controlledTitle}
        </h4>
        <div className="max-w-lg">
          <CardTabs value={controlledValue} onValueChange={setControlledValue}>
            <CardTabsList>
              <CardTabsTrigger value="style">{demoLabels.style}</CardTabsTrigger>
              <CardTabsTrigger value="schema">{demoLabels.schema}</CardTabsTrigger>
              <CardTabsTrigger value="export">{demoLabels.export}</CardTabsTrigger>
            </CardTabsList>
            <CardTabsContent value="style">
              <div className="space-y-2">
                <p className="text-sm font-medium text-foreground">{demoLabels.appearanceTitle}</p>
                <p className="text-sm text-muted-foreground">{demoLabels.appearanceDesc}</p>
              </div>
            </CardTabsContent>
            <CardTabsContent value="schema">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-xs text-muted-foreground">{demoLabels.geometry}</p>
                  <p className="mt-1 text-sm font-medium text-foreground">{demoLabels.polygon}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{demoLabels.fields}</p>
                  <p className="mt-1 text-sm font-medium text-foreground">{demoLabels.columns}</p>
                </div>
              </div>
            </CardTabsContent>
            <CardTabsContent value="export">
              <p className="text-sm text-muted-foreground">{demoLabels.exportDesc}</p>
            </CardTabsContent>
          </CardTabs>
        </div>
        <p className="text-xs text-muted-foreground">{demoLabels.selected(controlledValue)}</p>
      </section>

      <section className="space-y-3" data-demo="card-tabs-vertical">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.verticalTitle}
        </h4>
        <div className="max-w-lg">
          <CardTabs defaultValue="details" orientation="vertical">
            <CardTabsList>
              <CardTabsTrigger value="details">{demoLabels.details}</CardTabsTrigger>
              <CardTabsTrigger value="history">{demoLabels.history}</CardTabsTrigger>
              <CardTabsTrigger value="access" disabled>
                {demoLabels.access}
              </CardTabsTrigger>
            </CardTabsList>
            <CardTabsContent value="details">
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-muted-foreground">{demoLabels.owner}</p>
                  <p className="mt-1 text-sm font-medium text-foreground">{demoLabels.team}</p>
                </div>
                <p className="text-sm text-muted-foreground">{demoLabels.detailsDesc}</p>
              </div>
            </CardTabsContent>
            <CardTabsContent value="history">
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>{demoLabels.history1}</p>
                <p>{demoLabels.history2}</p>
              </div>
            </CardTabsContent>
          </CardTabs>
        </div>
      </section>
    </div>
  )
}
