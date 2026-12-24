import { useState } from "react"
import {
  PromptInput,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
} from "@/registry/ai-elements/prompt-input"
import type { LocalizedDemoProps } from "./types"

export function AiPromptInputOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const isChinese = locale === "zh-CN"
  const [lastPrompt, setLastPrompt] = useState("")
  const label = isChinese ? "输入地图问题" : "Enter a map question"

  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-3">
      <PromptInput
        onSubmit={({ text }) => {
          setLastPrompt(text)
        }}
      >
        <PromptInputTextarea aria-label={label} placeholder={label} />
        <PromptInputFooter className="justify-end">
          <PromptInputSubmit aria-label={isChinese ? "发送" : "Send"} />
        </PromptInputFooter>
      </PromptInput>
      <p className="break-words text-body-md text-muted-foreground" role="status">
        {lastPrompt && (isChinese ? `已提交：${lastPrompt}` : `Submitted: ${lastPrompt}`)}
      </p>
    </div>
  )
}
