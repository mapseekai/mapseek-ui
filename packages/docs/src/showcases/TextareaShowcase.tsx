import { Field, FieldDescription, FieldLabel } from "@registry/ui/field"
import { Textarea } from "@registry/ui/textarea"
import { useState } from "react"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    placeholder: "在此输入你的消息。",
    messageLabel: "你的消息",
    messageDesc: "你的消息将发送给支持团队。",
    count: (n: number) => `${n} / 280 字符`,
    disabled: "禁用",
    invalid: "无效输入",
  },
  en: {
    placeholder: "Type your message here.",
    messageLabel: "Your message",
    messageDesc: "Your message will be copied to the support team.",
    count: (n: number) => `${n} / 280 characters`,
    disabled: "Disabled",
    invalid: "Invalid",
  },
} as const

export function TextareaOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  const [value, setValue] = useState("")

  return (
    <div className="grid w-full max-w-md gap-6">
      <Field>
        <FieldLabel htmlFor="textarea-message">{demoLabels.messageLabel}</FieldLabel>
        <Textarea
          id="textarea-message"
          data-demo="textarea-controlled"
          placeholder={demoLabels.placeholder}
          value={value}
          maxLength={280}
          onChange={(event) => setValue(event.target.value)}
        />
        <FieldDescription data-demo="textarea-count">
          {demoLabels.count(value.length)}
        </FieldDescription>
      </Field>
      <div className="grid gap-3" data-demo="textarea-disabled-invalid">
        <Textarea aria-label={demoLabels.disabled} disabled placeholder={demoLabels.disabled} />
        <Textarea aria-label={demoLabels.invalid} aria-invalid defaultValue="Invalid text" />
      </div>
    </div>
  )
}
