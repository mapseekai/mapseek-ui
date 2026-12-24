import { Checkbox } from "@registry/ui/checkbox"
import { Input } from "@registry/ui/input"
import { Label } from "@registry/ui/label"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    acceptTerms: "接受条款和条件",
    email: "邮箱",
    emailPlaceholder: "m@example.com",
    disabledLabel: "禁用输入项",
  },
  en: {
    acceptTerms: "Accept terms and conditions",
    email: "Email",
    emailPlaceholder: "m@example.com",
    disabledLabel: "Disabled field",
  },
} as const

export function LabelOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]

  return (
    <div className="grid w-full max-w-sm gap-8">
      <div className="flex items-center gap-2" data-demo="label-basic">
        <Checkbox id="label-terms" />
        <Label htmlFor="label-terms">{demoLabels.acceptTerms}</Label>
      </div>
      <div className="grid gap-2" data-demo="label-required">
        <Label htmlFor="label-email">{demoLabels.email}</Label>
        <Input id="label-email" type="email" placeholder={demoLabels.emailPlaceholder} required />
      </div>
      <div className="grid gap-2" data-demo="label-disabled-peer">
        <Label htmlFor="label-disabled">{demoLabels.disabledLabel}</Label>
        <Input id="label-disabled" disabled placeholder={demoLabels.disabledLabel} />
      </div>
    </div>
  )
}
