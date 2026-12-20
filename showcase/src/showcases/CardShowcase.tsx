import { Badge } from "@registry/ui/badge"
import { Button } from "@registry/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@registry/ui/card"
import { useState } from "react"
import type { LocalizedDemoProps } from "./types"

const EXPORT_SUMMARIES = {
  "zh-CN": {
    idle: "共 12 个图层 · 约 87 MB",
    canceled: "已取消导出。",
    preview: "TopoJSON 导出预览 · 12 个图层 · 约 87 MB",
  },
  en: {
    idle: "Includes 12 layers · about 87 MB",
    canceled: "Export canceled.",
    preview: "TopoJSON export preview · 12 layers · about 87 MB",
  },
}

export function CardOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const [exportState, setExportState] = useState<"idle" | "canceled" | "preview">("idle")

  return (
    <div className="grid max-w-3xl gap-6 md:grid-cols-2">
      <Card data-demo="card-basic">
        <CardHeader>
          <CardTitle>Dataset Details</CardTitle>
          <CardDescription>GeoJSON upload · 14.2 MB · EPSG:4326</CardDescription>
        </CardHeader>
      </Card>
      <Card data-demo="card-action">
        <CardHeader>
          <CardTitle>Road Network · v3</CardTitle>
          <CardDescription>Mapseek vector layer</CardDescription>
          <CardAction>
            <Badge variant="outline">EPSG:4326</Badge>
          </CardAction>
        </CardHeader>
        <CardContent>
          <p className="text-xs text-muted-foreground">
            Hover rows in the source app for focus cues.
          </p>
        </CardContent>
      </Card>
      <Card className="md:col-span-2" data-demo="card-footer">
        <CardHeader>
          <CardTitle>Project Export</CardTitle>
          <CardDescription>Preview a TopoJSON export of all layers.</CardDescription>
        </CardHeader>
        <CardContent>
          <output className="block text-xs text-muted-foreground">
            {EXPORT_SUMMARIES[locale][exportState]}
          </output>
        </CardContent>
        <CardFooter className="justify-end">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setExportState("canceled")
            }}
          >
            Cancel
          </Button>
          <Button
            size="sm"
            onClick={() => {
              setExportState("preview")
            }}
          >
            Export
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
