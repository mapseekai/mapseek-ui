import { MessageResponse } from "@/registry/ai-elements/markdown"
import type { LocalizedDemoProps } from "./types"

const RESPONSE = {
  "zh-CN": [
    "### 地块检查",
    "",
    "- **通过验证**：128 个地块",
    "- **坐标系**：EPSG:4326",
    "- **导出文件**：`parcels.geojson`",
  ].join("\n"),
  en: [
    "### Parcel check",
    "",
    "- **Validated**: 128 parcels",
    "- **Coordinate system**: EPSG:4326",
    "- **Export file**: `parcels.geojson`",
  ].join("\n"),
}

export function AiMarkdownOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  return (
    <div className="mx-auto w-full max-w-md">
      <MessageResponse>{RESPONSE[locale]}</MessageResponse>
    </div>
  )
}
