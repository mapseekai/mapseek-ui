import { AspectRatio } from "@registry/ui/aspect-ratio"
import type { LocalizedDemoProps } from "./types"

const labels = {
  "zh-CN": {
    alt: "16:9 占位示例图",
    ratioLabel: "16 / 9",
  },
  en: {
    alt: "16:9 aspect ratio preview",
    ratioLabel: "16 / 9",
  },
} as const

export function AspectRatioOverviewDemo({ locale = "zh-CN" }: LocalizedDemoProps) {
  const demoLabels = labels[locale]
  return (
    <AspectRatio ratio={16 / 9} className="w-full max-w-sm">
      <div
        role="img"
        aria-label={demoLabels.alt}
        className="flex size-full items-center justify-center rounded-lg border border-border bg-linear-to-br from-muted to-accent text-sm font-medium text-muted-foreground"
      >
        {demoLabels.ratioLabel}
      </div>
    </AspectRatio>
  )
}
