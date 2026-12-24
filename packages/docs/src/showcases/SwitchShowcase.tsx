import { Label } from "@registry/ui/label"
import { Switch } from "@registry/ui/switch"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    airplane: "飞行模式",
    variants: "变体 (default / square)",
    defaultOff: "默认关闭",
    defaultOn: "默认开启",
    squareOff: "方形关闭",
    squareOn: "方形开启",
  },
  en: {
    airplane: "Airplane Mode",
    variants: "Variants (default / square)",
    defaultOff: "Default off",
    defaultOn: "Default on",
    squareOff: "Square off",
    squareOn: "Square on",
  },
} as const

export function SwitchOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center gap-2">
        <Switch id="airplane-mode" />
        <Label htmlFor="airplane-mode">{demoLabels.airplane}</Label>
      </div>

      <section className="flex flex-col gap-3" data-demo="switch-variants">
        <h4 className="font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
          {demoLabels.variants}
        </h4>
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-2">
            <Switch id="switch-default-off" />
            <Label htmlFor="switch-default-off">{demoLabels.defaultOff}</Label>
          </div>
          <div className="flex items-center gap-2">
            <Switch id="switch-default-on" defaultChecked />
            <Label htmlFor="switch-default-on">{demoLabels.defaultOn}</Label>
          </div>
          <div className="flex items-center gap-2">
            <Switch id="switch-square-off" variant="square" />
            <Label htmlFor="switch-square-off">{demoLabels.squareOff}</Label>
          </div>
          <div className="flex items-center gap-2">
            <Switch id="switch-square-on" variant="square" defaultChecked />
            <Label htmlFor="switch-square-on">{demoLabels.squareOn}</Label>
          </div>
        </div>
      </section>
    </div>
  )
}
