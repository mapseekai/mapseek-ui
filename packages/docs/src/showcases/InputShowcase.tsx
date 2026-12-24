import { Field, FieldDescription, FieldLabel } from "@registry/ui/field"
import { Input } from "@registry/ui/input"
import { useState } from "react"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    apiKey: "API 密钥",
    apiKeyDesc: "你的 API 密钥会加密并安全存储。",
    email: "邮箱",
    emailPlaceholder: "m@example.com",
    emailValue: (v: string) => `当前值：${v || "空"}`,
    disabled: "禁用",
    invalid: "无效状态",
  },
  en: {
    apiKey: "API Key",
    apiKeyDesc: "Your API key is encrypted and stored securely.",
    email: "Email",
    emailPlaceholder: "m@example.com",
    emailValue: (v: string) => `Value: ${v || "empty"}`,
    disabled: "Disabled",
    invalid: "Invalid",
  },
} as const

export function InputOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  const [email, setEmail] = useState("")

  return (
    <div className="grid w-full max-w-sm gap-6">
      <Field>
        <FieldLabel htmlFor="input-demo-api-key">{demoLabels.apiKey}</FieldLabel>
        <Input
          id="input-demo-api-key"
          data-demo="input-default"
          type="password"
          placeholder="sk-..."
        />
        <FieldDescription>{demoLabels.apiKeyDesc}</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="input-demo-email">{demoLabels.email}</FieldLabel>
        <Input
          id="input-demo-email"
          data-demo="input-controlled"
          type="email"
          placeholder={demoLabels.emailPlaceholder}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <FieldDescription data-demo="input-value">{demoLabels.emailValue(email)}</FieldDescription>
      </Field>
      <div className="grid gap-3" data-demo="input-disabled-invalid">
        <Input aria-label={demoLabels.disabled} disabled placeholder={demoLabels.disabled} />
        <Input aria-label={demoLabels.invalid} aria-invalid defaultValue="bad-input" />
      </div>
    </div>
  )
}
