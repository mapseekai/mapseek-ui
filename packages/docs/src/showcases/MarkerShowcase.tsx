import { Marker, MarkerContent, MarkerIcon } from "@/registry/ui/marker"
import type { LocalizedDemoProps } from "./types"

export function MarkerOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const isChinese = locale === "zh-CN"

  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-5">
      <Marker>
        <MarkerIcon>✓</MarkerIcon>
        <MarkerContent>{isChinese ? "地块图层已更新" : "Parcel layer updated"}</MarkerContent>
      </Marker>
      <Marker variant="separator">
        <MarkerContent>{isChinese ? "今天" : "Today"}</MarkerContent>
      </Marker>
      <Marker variant="border">
        <MarkerContent>{isChinese ? "导出记录" : "Export history"}</MarkerContent>
      </Marker>
    </div>
  )
}
