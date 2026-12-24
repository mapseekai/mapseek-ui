import { Label } from "@registry/ui/label"
import { RadioGroup, RadioGroupItem } from "@registry/ui/radio-group"
import { useState } from "react"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    default: "默认",
    comfortable: "舒适",
    compact: "紧凑",
    selected: (v: string) => `当前选择：${v}`,
  },
  en: {
    default: "Default",
    comfortable: "Comfortable",
    compact: "Compact",
    selected: (v: string) => `Selected: ${v}`,
  },
} as const

export function RadioGroupOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  const [value, setValue] = useState("comfortable")

  return (
    <div className="flex flex-col gap-3">
      <RadioGroup
        data-demo="radio-group-controlled"
        value={value}
        onValueChange={(next) => {
          if (typeof next === "string") setValue(next)
        }}
        className="w-fit"
      >
        <div className="flex items-center gap-3">
          <RadioGroupItem value="default" id="r1" />
          <Label htmlFor="r1">{demoLabels.default}</Label>
        </div>
        <div className="flex items-center gap-3">
          <RadioGroupItem value="comfortable" id="r2" />
          <Label htmlFor="r2">{demoLabels.comfortable}</Label>
        </div>
        <div className="flex items-center gap-3">
          <RadioGroupItem value="compact" id="r3" />
          <Label htmlFor="r3">{demoLabels.compact}</Label>
        </div>
      </RadioGroup>
      <p data-demo="radio-group-value" className="text-body-sm text-muted-foreground">
        {demoLabels.selected(value)}
      </p>
    </div>
  )
}
