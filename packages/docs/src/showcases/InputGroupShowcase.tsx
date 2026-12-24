import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "@registry/ui/input-group"
import { IconCheck, IconInfoCircle, IconSearch } from "@tabler/icons-react"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    search: "搜索...",
    results: "12 条结果",
    website: "example.com",
    prompt: "输入你的问题...",
    send: "发送",
    characters: "0 / 280",
  },
  en: {
    search: "Search...",
    results: "12 results",
    website: "example.com",
    prompt: "Ask, Search or Chat...",
    send: "Send",
    characters: "0 / 280",
  },
} as const

export function InputGroupOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]

  return (
    <div className="grid w-full max-w-sm gap-8">
      <InputGroup data-demo="input-group-prefix">
        <InputGroupInput placeholder={demoLabels.search} />
        <InputGroupAddon>
          <IconSearch aria-hidden />
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">{demoLabels.results}</InputGroupAddon>
      </InputGroup>

      <InputGroup data-demo="input-group-suffix">
        <InputGroupInput placeholder={demoLabels.website} />
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <IconInfoCircle aria-hidden />
        </InputGroupAddon>
      </InputGroup>

      <InputGroup data-demo="input-group-invalid">
        <InputGroupInput aria-invalid placeholder="sk-..." />
        <InputGroupAddon align="inline-end">
          <IconCheck aria-hidden />
        </InputGroupAddon>
      </InputGroup>

      <InputGroup data-demo="input-group-textarea">
        <InputGroupTextarea placeholder={demoLabels.prompt} />
        <InputGroupAddon align="block-end">
          <InputGroupText>{demoLabels.characters}</InputGroupText>
          <InputGroupButton className="ms-auto" size="xs" variant="default">
            {demoLabels.send}
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}
