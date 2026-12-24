import { Message, MessageContent } from "@/registry/ai-elements/message"
import type { LocalizedDemoProps } from "./types"

export function AiMessageOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const isChinese = locale === "zh-CN"

  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-4">
      <Message from="user">
        <MessageContent>
          {isChinese ? "选中了多少个地块？" : "How many parcels are selected?"}
        </MessageContent>
      </Message>
      <Message from="assistant">
        <MessageContent>
          {isChinese ? "当前选择包含 128 个地块。" : "The current selection contains 128 parcels."}
        </MessageContent>
      </Message>
    </div>
  )
}
