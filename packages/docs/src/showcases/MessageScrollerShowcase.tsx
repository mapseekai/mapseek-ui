import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/registry/ui/message-scroller"
import type { LocalizedDemoProps } from "./types"

const ENTRIES = [
  { id: "queued", zh: "已将导出任务加入队列", en: "Export queued" },
  { id: "schema", zh: "已检查图层字段", en: "Layer schema checked" },
  { id: "selected", zh: "已选中 128 个地块", en: "Selected 128 parcels" },
  { id: "projection", zh: "已转换到 EPSG:4326", en: "Reprojected to EPSG:4326" },
  { id: "validated", zh: "已验证几何", en: "Geometry validated" },
  { id: "written", zh: "已写入 parcels.geojson", en: "Wrote parcels.geojson" },
  { id: "ready", zh: "文件已就绪", en: "File ready" },
]

export function MessageScrollerOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const isChinese = locale === "zh-CN"

  return (
    <section className="mx-auto h-56 w-full max-w-md overflow-hidden rounded-lg border bg-card">
      <MessageScrollerProvider defaultScrollPosition="start">
        <MessageScroller>
          <MessageScrollerViewport aria-label={isChinese ? "导出记录" : "Export history"}>
            <MessageScrollerContent>
              {ENTRIES.map((entry) => (
                <MessageScrollerItem key={entry.id} messageId={entry.id} className="mx-3">
                  <p className="rounded-md bg-muted px-3 py-2 text-body-md">
                    {isChinese ? entry.zh : entry.en}
                  </p>
                </MessageScrollerItem>
              ))}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton scrollLabel={isChinese ? "跳到最新记录" : "Jump to latest"} />
        </MessageScroller>
      </MessageScrollerProvider>
    </section>
  )
}
