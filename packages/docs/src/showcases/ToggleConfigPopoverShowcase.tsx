import { ToggleConfigPopover } from "@registry/blocks/toggle-config-popover"
import { cn } from "@registry/lib/utils"
import { Checkbox } from "@registry/ui/checkbox"
import { Slider } from "@registry/ui/slider"
import { IconLine, IconMagnet, IconPointFilled } from "@tabler/icons-react"
import { useState } from "react"
import type { LocalizedDemoProps } from "./types"

type ToggleTarget = "vertex" | "edge"

const labels = {
  "zh-CN": {
    label: "吸附设置",
    toggleLabel: "顶点和边吸附",
    triggerLabel: "打开吸附设置",
    switchLabel: "吸附开关",
    threshold: "阈值",
    targets: "对象",
    vertex: "顶点",
    edge: "边",
    enabled: "已启用",
    disabled: "已关闭",
    settingsSuffix: "设置",
  },
  en: {
    label: "Snapping settings",
    toggleLabel: "Vertex and edge snapping",
    triggerLabel: "Open snapping settings",
    switchLabel: "Snapping switch",
    threshold: "Threshold",
    targets: "Targets",
    vertex: "Vertex",
    edge: "Edge",
    enabled: "Enabled",
    disabled: "Disabled",
    settingsSuffix: " settings",
  },
}

const toggleTargets: Array<{
  readonly key: ToggleTarget
  readonly Icon: typeof IconPointFilled
}> = [
  { key: "vertex", Icon: IconPointFilled },
  { key: "edge", Icon: IconLine },
]

export function ToggleConfigPopoverDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  const [enabled, setEnabled] = useState(true)
  const [threshold, setThreshold] = useState(8)
  const [targets, setTargets] = useState({ vertex: true, edge: true })

  function toggleTarget(key: ToggleTarget) {
    setTargets((current) => ({ ...current, [key]: !current[key] }))
  }

  return (
    <section className="space-y-3">
      <div className="inline-flex h-10 items-center rounded-md border border-border bg-card px-1">
        <ToggleConfigPopover
          icon={IconMagnet}
          label={demoLabels.label}
          toggleLabel={demoLabels.toggleLabel}
          triggerLabel={demoLabels.triggerLabel}
          tooltip={`${demoLabels.toggleLabel}: ${threshold}px`}
          switchLabel={demoLabels.switchLabel}
          checked={enabled}
          onCheckedChange={setEnabled}
          labels={{ settingsSuffix: demoLabels.settingsSuffix }}
        >
          <div className="border-b border-border px-3 py-2.5">
            <div className="mb-2 flex items-center">
              <span className="flex-1 text-[11px] leading-[14px] font-medium tracking-[0.06em] text-muted-foreground uppercase">
                {demoLabels.threshold}
              </span>
              <span className="font-mono text-xs font-medium tabular-nums text-foreground">
                {threshold}
                <span className="ml-0.5 text-muted-foreground">px</span>
              </span>
            </div>
            <Slider
              min={2}
              max={32}
              value={[threshold]}
              disabled={!enabled}
              onValueChange={(value) => setThreshold(Array.isArray(value) ? value[0] : value)}
            />
            <div className="mt-1 flex justify-between font-mono text-[10px] text-muted-foreground">
              <span>2 px</span>
              <span>32 px</span>
            </div>
          </div>
          <div className="px-3 pb-3 pt-2.5">
            <div className="mb-1.5 text-[11px] leading-[14px] font-medium tracking-[0.06em] text-muted-foreground uppercase">
              {demoLabels.targets}
            </div>
            {toggleTargets.map(({ key, Icon }) => (
              <label
                key={key}
                htmlFor={`docs-toggle-target-${key}`}
                className={cn(
                  "flex h-6.5 items-center gap-2",
                  enabled ? "cursor-pointer" : "cursor-not-allowed",
                )}
              >
                <Checkbox
                  id={`docs-toggle-target-${key}`}
                  disabled={!enabled}
                  checked={targets[key]}
                  onCheckedChange={() => toggleTarget(key)}
                />
                <Icon
                  size={13}
                  className={targets[key] && enabled ? "text-primary" : "text-muted-foreground"}
                />
                <span className="text-xs leading-none font-medium text-foreground">
                  {key === "vertex" ? demoLabels.vertex : demoLabels.edge}
                </span>
              </label>
            ))}
          </div>
        </ToggleConfigPopover>
      </div>
      <p data-demo-status="toggle-config-popover" className="m-0 font-mono text-xs">
        {enabled ? demoLabels.enabled : demoLabels.disabled} / {threshold}px
      </p>
    </section>
  )
}
