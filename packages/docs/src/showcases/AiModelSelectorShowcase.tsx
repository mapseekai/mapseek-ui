import { IconArrowUp, IconChevronDown, IconPlus } from "@tabler/icons-react"
import { type FormEvent, useRef, useState } from "react"

import { ModelSelector, type ModelSelectorOption } from "@/registry/ai-elements/model-selector"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/registry/ui/dropdown-menu"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@/registry/ui/input-group"
import type { LocalizedDemoProps } from "./types"

export function AiModelSelectorOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const isChinese = locale === "zh-CN"
  const formRef = useRef<HTMLFormElement>(null)
  const [text, setText] = useState("")
  const [modelId, setModelId] = useState("gpt-5")
  const [effort, setEffort] = useState("medium")

  const models: readonly ModelSelectorOption[] = [
    { id: "gpt-5", name: "GPT-5", provider: "OpenAI" },
    { id: "gpt-5-mini", name: "GPT-5 mini", provider: "OpenAI" },
    { id: "claude-sonnet-4-5", name: "Claude Sonnet 4.5", provider: "Anthropic" },
    { id: "claude-haiku-4-5", name: "Claude Haiku 4.5", provider: "Anthropic" },
  ]

  const efforts = [
    { id: "low", name: isChinese ? "低" : "Low" },
    { id: "medium", name: isChinese ? "中" : "Medium" },
    { id: "high", name: isChinese ? "高" : "High" },
  ] as const

  const currentEffort = efforts.find((item) => item.id === effort) ?? efforts[1]
  const canSend = text.trim().length > 0

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!canSend) return
    setText("")
  }

  return (
    <div className="mx-auto w-full max-w-lg py-4">
      <form ref={formRef} onSubmit={handleSubmit}>
        <InputGroup>
          <InputGroupTextarea
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder={
              isChinese
                ? "让助手调整图层样式或分析空间数据…"
                : "Ask the agent to analyze spatial data..."
            }
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault()
                formRef.current?.requestSubmit()
              }
            }}
          />
          <InputGroupAddon align="block-end">
            <InputGroupButton
              type="button"
              size="icon-sm"
              variant="outline"
              aria-label={isChinese ? "添加附件" : "Attach"}
            >
              <IconPlus />
            </InputGroupButton>
            <ModelSelector
              className="ms-auto"
              labels={{ title: isChinese ? "模型" : "Model" }}
              models={models}
              onValueChange={setModelId}
              value={modelId}
            />
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <InputGroupButton
                    size="sm"
                    variant="outline"
                    aria-label={`${isChinese ? "思考强度" : "Effort"}: ${currentEffort.name}`}
                  />
                }
              >
                <span className="text-muted-foreground">{isChinese ? "思考强度" : "Effort"}</span>
                {currentEffort.name}
                <IconChevronDown />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-36">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>{isChinese ? "思考强度" : "Effort"}</DropdownMenuLabel>
                  <DropdownMenuRadioGroup value={effort} onValueChange={setEffort}>
                    {efforts.map((item) => (
                      <DropdownMenuRadioItem key={item.id} value={item.id} closeOnClick>
                        {item.name}
                      </DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
            <InputGroupButton
              type="submit"
              size="icon-sm"
              variant="default"
              disabled={!canSend}
              aria-label={isChinese ? "发送" : "Send"}
            >
              <IconArrowUp />
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </form>
    </div>
  )
}
