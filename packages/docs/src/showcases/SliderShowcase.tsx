import { Slider } from "@registry/ui/slider"
import { useState } from "react"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    single: "单滑块",
    range: "范围滑块",
    value: (v: number) => `当前值：${v}`,
    rangeValue: (a: number, b: number) => `范围：${a} - ${b}`,
  },
  en: {
    single: "Single value",
    range: "Range",
    value: (v: number) => `Value: ${v}`,
    rangeValue: (a: number, b: number) => `Range: ${a} - ${b}`,
  },
} as const

export function SliderOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  const [single, setSingle] = useState<number>(75)
  const [range, setRange] = useState<[number, number]>([25, 75])

  return (
    <div className="flex w-full max-w-xs flex-col gap-6">
      <div className="flex flex-col gap-2" data-demo="slider-single">
        <div className="flex items-center justify-between text-body-sm">
          <span className="text-foreground">{demoLabels.single}</span>
          <span className="font-mono tabular-nums text-muted-foreground">
            {demoLabels.value(single)}
          </span>
        </div>
        <Slider
          value={[single]}
          onValueChange={(next) => {
            if (Array.isArray(next) && typeof next[0] === "number") setSingle(next[0])
            else if (typeof next === "number") setSingle(next)
          }}
          max={100}
          step={1}
        />
      </div>
      <div className="flex flex-col gap-2" data-demo="slider-range">
        <div className="flex items-center justify-between text-body-sm">
          <span className="text-foreground">{demoLabels.range}</span>
          <span className="font-mono tabular-nums text-muted-foreground">
            {demoLabels.rangeValue(range[0], range[1])}
          </span>
        </div>
        <Slider
          value={range}
          onValueChange={(next) => {
            if (Array.isArray(next) && typeof next[0] === "number" && typeof next[1] === "number") {
              setRange([next[0], next[1]])
            }
          }}
          max={100}
          step={1}
        />
      </div>
    </div>
  )
}
