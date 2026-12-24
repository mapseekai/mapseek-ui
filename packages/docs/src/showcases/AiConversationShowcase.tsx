import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/registry/ai-elements/conversation"
import type { LocalizedDemoProps } from "./types"

const TRANSCRIPT = [
  {
    id: "prepare",
    zh: "帮我准备一份地块图层的导出文件。",
    en: "Prepare an export of the parcel layer.",
  },
  {
    id: "ask",
    zh: "需要导出整个图层，还是只导出选择的地块？",
    en: "Should I export the entire layer or just the selected parcels?",
  },
  {
    id: "scope",
    zh: "只导出选中的地块，格式用 GeoJSON。",
    en: "Just the selected parcels, in GeoJSON.",
  },
  {
    id: "format",
    zh: "要保留全部属性字段吗？",
    en: "Should I keep all the attribute fields?",
  },
  {
    id: "fields",
    zh: "只保留地块编号和面积。",
    en: "Keep only the parcel ID and area.",
  },
  {
    id: "status",
    zh: "已验证 128 个地块，并转换为 EPSG:4326。",
    en: "I validated 128 parcels and reprojected them to EPSG:4326.",
  },
  {
    id: "filename",
    zh: "请把文件命名为 parcels.geojson。",
    en: "Please name the file parcels.geojson.",
  },
  { id: "done", zh: "parcels.geojson 已准备就绪。", en: "parcels.geojson is ready." },
]

export function AiConversationOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const isChinese = locale === "zh-CN"

  return (
    <Conversation
      aria-label={isChinese ? "地块导出对话" : "Parcel export conversation"}
      className="mx-auto h-56 w-full max-w-md rounded-lg border bg-card"
    >
      <ConversationContent className="gap-3 p-3">
        {TRANSCRIPT.map((entry) => (
          <p key={entry.id} className="rounded-md bg-muted px-3 py-2 text-body-md">
            {isChinese ? entry.zh : entry.en}
          </p>
        ))}
      </ConversationContent>
      <ConversationScrollButton
        aria-label={isChinese ? "返回最新消息" : "Back to latest message"}
      />
    </Conversation>
  )
}
