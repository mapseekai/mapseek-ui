import { InputNumber } from "@registry/ui/input-number"
import { useState } from "react"

import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    distance: "距离",
    opacity: "透明度",
    disabled: "禁用",
    hint: "聚焦输入框后，右侧单位会切换为减号和加号按钮。",
    narrowTitle: "短输入框宽度自适应（auto）",
    narrowHint:
      "≥ 140px 为标准并排 − / +，84px–139px 自动收紧为紧凑并排 − / +，< 84px 自动切换为上下叠放 + / −（仅占 20px）。",
    wideWidth: "标准宽度 (180px)",
    compactWidth: "紧凑宽度 (108px)",
    tinyWidth: "极窄宽度 (72px)",
    value: (distance: number | null, opacity: number | null) =>
      `距离：${distance ?? "空"} km · 透明度：${opacity ?? "空"}%`,
  },
  en: {
    distance: "Distance",
    opacity: "Opacity",
    disabled: "Disabled",
    hint: "Focus an input to replace its unit with decrement and increment controls.",
    narrowTitle: "Narrow width adaptation (auto)",
    narrowHint:
      "Standard horizontal − / + at >= 140px, compact horizontal − / + at 84px–139px, and vertical stacked + / − (20px wide) below 84px.",
    wideWidth: "Standard (180px)",
    compactWidth: "Compact (108px)",
    tinyWidth: "Very narrow (72px)",
    value: (distance: number | null, opacity: number | null) =>
      `Distance: ${distance ?? "empty"} km · Opacity: ${opacity ?? "empty"}%`,
  },
}

export function InputNumberOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  const [distance, setDistance] = useState<number | null>(12)
  const [opacity, setOpacity] = useState<number | null>(40)
  const [wide, setWide] = useState<number | null>(120)
  const [compact, setCompact] = useState<number | null>(40)
  const [tiny, setTiny] = useState<number | null>(128)

  return (
    <div className="flex w-full max-w-md flex-col gap-5">
      <p className="m-0 text-xs text-muted-foreground">{demoLabels.hint}</p>
      <div className="flex flex-col gap-2">
        <span id="distance-label" className="font-mono text-xs text-muted-foreground">
          {demoLabels.distance}
        </span>
        <InputNumber
          id="distance-input"
          aria-labelledby="distance-label"
          value={distance}
          min={0}
          max={100}
          step={0.5}
          unit="km"
          onValueChange={setDistance}
        />
      </div>
      <div className="flex flex-col gap-2">
        <span id="opacity-label" className="font-mono text-xs text-muted-foreground">
          {demoLabels.opacity}
        </span>
        <InputNumber
          id="opacity-input"
          aria-labelledby="opacity-label"
          value={opacity}
          min={0}
          max={100}
          unit="%"
          onValueChange={setOpacity}
        />
      </div>
      <div className="flex flex-col gap-2">
        <span className="font-mono text-xs text-muted-foreground">{demoLabels.disabled}</span>
        <InputNumber aria-label={demoLabels.disabled} defaultValue={8} unit="m" disabled />
      </div>
      <div className="flex flex-col gap-3 rounded-md border border-border bg-muted/20 p-3">
        <div className="flex flex-col gap-1">
          <span className="text-xs font-medium text-foreground">{demoLabels.narrowTitle}</span>
          <p className="m-0 text-xs text-muted-foreground">{demoLabels.narrowHint}</p>
        </div>
        <div className="flex flex-wrap items-end gap-4">
          <div className="flex flex-col gap-1.5" data-demo="input-number-wide">
            <span className="font-mono text-xs text-muted-foreground">{demoLabels.wideWidth}</span>
            <InputNumber
              aria-label={demoLabels.wideWidth}
              className="w-[180px]"
              value={wide}
              min={0}
              max={999}
              unit="px"
              onValueChange={setWide}
            />
          </div>
          <div className="flex flex-col gap-1.5" data-demo="input-number-compact">
            <span className="font-mono text-xs text-muted-foreground">
              {demoLabels.compactWidth}
            </span>
            <InputNumber
              aria-label={demoLabels.compactWidth}
              className="w-[108px]"
              value={compact}
              min={0}
              max={100}
              unit="%"
              onValueChange={setCompact}
            />
          </div>
          <div className="flex flex-col gap-1.5" data-demo="input-number-tiny">
            <span className="font-mono text-xs text-muted-foreground">{demoLabels.tinyWidth}</span>
            <InputNumber
              aria-label={demoLabels.tinyWidth}
              className="w-[72px]"
              value={tiny}
              min={0}
              max={999}
              unit="px"
              onValueChange={setTiny}
            />
          </div>
        </div>
      </div>
      <output className="rounded-md border border-border bg-muted/30 p-2 font-mono text-xs">
        {demoLabels.value(distance, opacity)}
      </output>
    </div>
  )
}
