import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from "@/registry/ui/message"
import type { LocalizedDemoProps } from "./types"

export function MessageOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const isChinese = locale === "zh-CN"

  return (
    <MessageGroup className="mx-auto w-full max-w-md">
      <Message align="end">
        <MessageAvatar className="size-8" aria-hidden>
          {isChinese ? "我" : "Y"}
        </MessageAvatar>
        <MessageContent>
          <MessageHeader>{isChinese ? "你" : "You"}</MessageHeader>
          <p className="max-w-full self-end rounded-md bg-secondary px-3 py-2 text-secondary-foreground">
            {isChinese ? "可以导出地块图层吗？" : "Can I export the parcel layer?"}
          </p>
          <MessageFooter>09:41</MessageFooter>
        </MessageContent>
      </Message>
      <Message>
        <MessageAvatar className="size-8" aria-hidden>
          M
        </MessageAvatar>
        <MessageContent>
          <MessageHeader>{isChinese ? "地图助手" : "Map assistant"}</MessageHeader>
          <p className="w-fit rounded-md bg-muted px-3 py-2">
            {isChinese
              ? "可以。在图层菜单中选择导出为 GeoJSON。"
              : "Yes. Choose Export as GeoJSON in the layer menu."}
          </p>
          <MessageFooter>09:42</MessageFooter>
        </MessageContent>
      </Message>
    </MessageGroup>
  )
}
