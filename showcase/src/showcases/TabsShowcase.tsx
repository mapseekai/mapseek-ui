import { Tabs, TabsContent, TabsList, TabsTrigger } from "@registry/ui/tabs"
import { useState } from "react"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    controlled: "受控标签页",
    basic: "基础样式 (default)",
    line: "下划线样式 (line)",
    primary: "主色填充 (primary)",
    panel: "面板容器 (panel)",
    overview: "概览",
    schema: "字段结构",
    preview: "预览",
    export: "导出",
    selected: (value: string) => `当前选中：${value}`,
    overviewText: "数据集概览信息。",
    schemaText: "字段结构定义。",
    previewText: "地图预览内容。",
    exportText: "导出格式设置。",
  },
  en: {
    controlled: "Controlled tabs",
    basic: "Basic tabs (default)",
    line: "Line tabs (line)",
    primary: "Primary tabs (primary)",
    panel: "Panel tabs (panel)",
    overview: "Overview",
    schema: "Schema",
    preview: "Preview",
    export: "Export",
    selected: (value: string) => `Selected: ${value}`,
    overviewText: "Dataset overview content.",
    schemaText: "Field structure content.",
    previewText: "Map preview content.",
    exportText: "Export format content.",
  },
}

export function TabsOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const [controlledValue, setControlledValue] = useState("schema")
  const demoLabels = labels[locale]

  return (
    <div className="grid gap-8">
      <section className="space-y-3" data-demo="tabs-controlled">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.controlled}
        </h4>
        <div className="max-w-md rounded-md border border-border p-3">
          <Tabs value={controlledValue} onValueChange={setControlledValue}>
            <TabsList>
              <TabsTrigger data-demo="tabs-trigger-schema" value="schema">
                {demoLabels.schema}
              </TabsTrigger>
              <TabsTrigger data-demo="tabs-trigger-export" value="export">
                {demoLabels.export}
              </TabsTrigger>
            </TabsList>
            <TabsContent value="schema">
              <p className="pt-3 text-sm text-muted-foreground">{demoLabels.schemaText}</p>
            </TabsContent>
            <TabsContent value="export">
              <p className="pt-3 text-sm text-muted-foreground">{demoLabels.exportText}</p>
            </TabsContent>
          </Tabs>
        </div>
        <p className="font-mono text-xs text-muted-foreground" data-demo="tabs-controlled-value">
          {demoLabels.selected(controlledValue)}
        </p>
      </section>

      <section className="space-y-3" data-demo="tabs-basic">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.basic}
        </h4>
        <div className="max-w-md rounded-md border border-border p-3">
          <Tabs defaultValue="overview">
            <TabsList>
              <TabsTrigger value="overview">{demoLabels.overview}</TabsTrigger>
              <TabsTrigger value="schema">{demoLabels.schema}</TabsTrigger>
              <TabsTrigger value="preview">{demoLabels.preview}</TabsTrigger>
            </TabsList>
            <TabsContent value="overview">
              <p className="pt-3 text-sm text-muted-foreground">{demoLabels.overviewText}</p>
            </TabsContent>
            <TabsContent value="schema">
              <p className="pt-3 text-sm text-muted-foreground">{demoLabels.schemaText}</p>
            </TabsContent>
            <TabsContent value="preview">
              <p className="pt-3 text-sm text-muted-foreground">{demoLabels.previewText}</p>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <section className="space-y-3" data-demo="tabs-line">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.line}
        </h4>
        <div className="max-w-md rounded-md border border-border p-3">
          <Tabs defaultValue="schema">
            <TabsList variant="line">
              <TabsTrigger value="overview">{demoLabels.overview}</TabsTrigger>
              <TabsTrigger value="schema">{demoLabels.schema}</TabsTrigger>
              <TabsTrigger value="preview">{demoLabels.preview}</TabsTrigger>
            </TabsList>
            <TabsContent value="overview">
              <p className="pt-3 text-sm text-muted-foreground">{demoLabels.overviewText}</p>
            </TabsContent>
            <TabsContent value="schema">
              <p className="pt-3 text-sm text-muted-foreground">{demoLabels.schemaText}</p>
            </TabsContent>
            <TabsContent value="preview">
              <p className="pt-3 text-sm text-muted-foreground">{demoLabels.previewText}</p>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <section className="space-y-3" data-demo="tabs-primary">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.primary}
        </h4>
        <div className="max-w-md rounded-md border border-border p-3">
          <Tabs defaultValue="schema">
            <TabsList variant="primary">
              <TabsTrigger value="overview">{demoLabels.overview}</TabsTrigger>
              <TabsTrigger value="schema">{demoLabels.schema}</TabsTrigger>
              <TabsTrigger value="preview">{demoLabels.preview}</TabsTrigger>
            </TabsList>
            <TabsContent value="overview">
              <p className="pt-3 text-sm text-muted-foreground">{demoLabels.overviewText}</p>
            </TabsContent>
            <TabsContent value="schema">
              <p className="pt-3 text-sm text-muted-foreground">{demoLabels.schemaText}</p>
            </TabsContent>
            <TabsContent value="preview">
              <p className="pt-3 text-sm text-muted-foreground">{demoLabels.previewText}</p>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <section className="space-y-3" data-demo="tabs-panel">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.panel}
        </h4>
        <div className="max-w-md">
          <Tabs defaultValue="schema" variant="panel">
            <TabsList>
              <TabsTrigger value="overview">{demoLabels.overview}</TabsTrigger>
              <TabsTrigger value="schema">{demoLabels.schema}</TabsTrigger>
              <TabsTrigger value="preview">{demoLabels.preview}</TabsTrigger>
            </TabsList>
            <TabsContent density="compact" value="overview">
              <p className="text-sm text-muted-foreground">{demoLabels.overviewText}</p>
            </TabsContent>
            <TabsContent density="compact" value="schema">
              <p className="text-sm text-muted-foreground">{demoLabels.schemaText}</p>
            </TabsContent>
            <TabsContent density="compact" value="preview">
              <p className="text-sm text-muted-foreground">{demoLabels.previewText}</p>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  )
}
